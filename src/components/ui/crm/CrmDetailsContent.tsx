"use client";

import { useState, useEffect, useMemo } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AutomationTrigger } from "./automation-trigger";
import { FollowUpTable } from "./follow-up-table";
import { LeadScoringBarChart } from "./lead-scoring-bar-chart";
import { PersonaRadarChart } from "./persona-radar-chart";
import { LeadScoringDashboard } from "./lead-scoring-dashboard.tsx";

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface CrmDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

interface ApiState<T> {
  data: T;
  status: LoadingState;
  error: string | null;
}

interface AutomationData {
  conversationId: string;
  output: {
    triggeredActions: Array<{
      type: string;
      template: string;
      agent: string;
      note: string;
    }>;
    contactUpdated: boolean;
    automationsStarted: string[];
  };
  _id: string;
  id: string;
}

interface FollowUpData {
  _id: string;
  conversationId: string;
  output: {
    contactStatus: string;
    pipelineStage: string;
    reason: string;
    triggeredAutomation: string;
  };
}

const LoadingIndicator = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
    {message}
  </div>
);

export default function CrmDetailsContent({
  selectedSections = [],
  conversationId,
}: CrmDetailContentProps) {
  const [automationData, setAutomationData] = useState<
    ApiState<AutomationData | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });

  interface TagResponse {
    _id: string;
    conversationId: string;
    tags: string[];
    notes: string;
  }

  const [tagData, setTagData] = useState<
    ApiState<{ tags: string[]; notes: string }>
  >({
    data: { tags: [], notes: "" },
    status: "idle",
    error: null,
  });

  // Simulate other data loading
  useEffect(() => {
    if (!conversationId) return;

    setTagData((prev) => ({ ...prev, status: "loading" }));

    // Fetch tag data
    const fetchTagData = async () => {
      if (!conversationId || !selectedSections.includes("3.2")) return;

      setTagData((prev) => ({
        ...prev,
        status: "loading",
        error: null,
      }));

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/8f8cc816-74cc-40e5-8930-5c1d23d1d1de",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            `Server responded with status: ${response.status} - ${errorText || "No error details"}`
          );
        }

        // First get the response as text
        const responseText = await response.text();

        // Check if response is empty
        if (!responseText.trim()) {
          setTagData({
            data: { tags: [], notes: "" },
            status: "succeeded",
            error: null,
          });
          return;
        }

        // Try to parse JSON
        let responseData;
        try {
          responseData = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Failed to parse tag data:", parseError);
          throw new Error("Invalid data format received from server");
        }

        // Handle empty or invalid response data
        if (!responseData || !Array.isArray(responseData) || responseData.length === 0) {
          setTagData({
            data: { tags: [], notes: "" },
            status: "succeeded",
            error: null,
          });
          return;
        }

        const tagInfo = responseData[0]; // Get the first item from the array

        setTagData({
          data: {
            tags: Array.isArray(tagInfo?.tags) ? tagInfo.tags : [],
            notes: typeof tagInfo?.notes === 'string' ? tagInfo.notes : "",
          },
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        console.error("Error fetching tag data:", err);
        setTagData({
          data: { tags: [], notes: "" },
          status: "failed",
          error: err instanceof Error ? err.message : "Failed to load tag data",
        });
      }
    };

    // Initialize data fetching
    const timer = setTimeout(() => {
      fetchTagData();
    }, 1000);

    return () => clearTimeout(timer);
  }, [conversationId, selectedSections]);

  // Fetch automation data with improved error handling
  useEffect(() => {
    const fetchAutomationData = async () => {
      if (!conversationId || !selectedSections.includes("3.5")) return;

      setAutomationData({
        data: null,
        status: "loading",
        error: null,
      });

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/90dd98f3-463b-4117-87f7-bd0451ed45c5",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            `Server responded with status: ${response.status} - ${
              errorText || "No error details"
            }`
          );
        }

        // First get the response as text
        const responseText = await response.text();

        // Check if response is empty
        if (!responseText.trim()) {
          setAutomationData({
            data: null,
            status: "succeeded",
            error: "No automation data available for this conversation",
          });
          return;
        }

        // Try to parse JSON
        let responseData;
        try {
          responseData = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Failed to parse automation data:", parseError);
          throw new Error("Invalid data format received from server");
        }

        // Check if we have valid data
        if (!Array.isArray(responseData) || responseData.length === 0) {
          setAutomationData({
            data: null,
            status: "succeeded",
            error: "No automation data available for this conversation",
          });
          return;
        }

        const automationInfo = responseData[0];

        // Validate automation info structure
        if (!automationInfo || typeof automationInfo !== "object") {
          throw new Error("Received invalid automation data format");
        }

        setAutomationData({
          data: automationInfo,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? `Failed to load automation data: ${err.message}`
            : "An unknown error occurred while loading automation data";

        console.error(errorMessage, err);
        setAutomationData({
          data: null,
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchAutomationData();
  }, [conversationId, selectedSections]);

  return (
    <div className="min-h-screen text-white">
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
        {/* Lead Scoring Section */}
        {selectedSections.includes("3.1") && conversationId && (
          <div className="col-span-12">
            <div className="space-y-6">
              <LeadScoringDashboard conversationId={conversationId} />
            </div>
          </div>
        )}

        {/* Persona Mapping */}
        {selectedSections.includes("3.3") && (
          <div className="col-span-12 md:col-span-6 border border-white/20 rounded-2xl backdrop-blur-md bg-white/1 overflow-hidden">
            <div className="px-6 pb-4">
              {conversationId && (
                <PersonaRadarChart conversationId={conversationId} />
              )}
            </div>
            <div className="backdrop-blur-md bg-white/20">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700"></div>
                </div>
              </div>
              <div className="flex justify-center p-4">
                <h3 className="text-lg font-semibold text-white text-center">
                  Cautious Evaluator
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Follow-Up Automation Triggers */}
        {selectedSections.includes("3.4") && conversationId && (
          <div className="col-span-12 md:col-span-6 lg:col-span-6 border border-white/20 p-6 backdrop-blur-md bg-white/5 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.4 – Follow-Up Automation Triggers
            </h2>
            <FollowUpTable conversationId={conversationId} />
          </div>
        )}

        {/* CRM Tag Assignment */}
        {selectedSections.includes("3.2") && (
          <div className="col-span-12 md:col-span-4 border backdrop-blur-md bg-white/5 border-white/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.2 – CRM Tag Assignment
            </h2>
            <p className="text-gray-400 mb-6">
              Automatically generated tags based on lead behavior and
              interactions.
            </p>
            {tagData.status === "loading" && <LoadingIndicator />}
            {tagData.status === "failed" && (
              <ErrorMessage
                message={tagData.error || "Failed to load tag data"}
              />
            )}
            {tagData.status === "succeeded" && (
              <div className="space-y-4">
                {tagData.data.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {tagData.data.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="backdrop-blur-md bg-white/10 px-3 py-1 rounded-full text-sm border border-blue-400/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 italic">No tags available</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Automation Configuration */}
        {selectedSections.includes("3.5") && conversationId && (
          <div className="col-span-12 md:col-span-8 lg:col-span-8 backdrop-blur-md bg-white/5 border border-white/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.5 – Automation Configuration
            </h2>
            <AutomationTrigger conversationId={conversationId} />
          </div>
        )}
      </div>
    </div>
  );
}
