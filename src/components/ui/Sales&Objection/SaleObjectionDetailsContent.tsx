"use client";

import { useState, useEffect } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AutomationTrigger } from "../crm/automation-trigger";
import { FollowUpTable } from "../crm/follow-up-table";
import { LeadScoringDashboard } from "../crm/lead-scoring-dashboard.tsx";
import { PersonaRadarChart } from "../crm/persona-radar-chart";
import { ObjectionAnalysis, type ObjectionAnalysisData } from "./objection-analysis";
import { WaveformSection } from "./WaveformSection";
import { FollowUpFlows } from "./follow-up-flows";

export interface WaveformData {
  _id: string;
  conversationId: string;
  output: Array<{
    action: string;
    triggeredBy: string[];
    timestamp: string;
    contextNote: string;
  }>;
}

export interface WaveformItem {
  action: string;
  triggeredBy: string[];
  timestamp: string;
  contextNote: string;
}

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface SaleObjectionDetailContentProps {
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

export interface FollowUpData {
  _id: string;
  conversationId: string;
  output: {
    persona: string;
    emotions: string[];
    engagementLevel: string;
    action: {
      type: string;
      template: string;
      channel: string;
      note: string;
    };
  };
  // Additional properties for backward compatibility
  persona: string;
  emotions: string[];
  engagementLevel: string;
  action: {
    type: string;
    template: string;
    channel: string;
    note: string;
  };
  type: string;
  template: string;
  channel: string;
  note: string;
}

interface TagResponse {
  _id: string;
  conversationId: string;
  tags: string[];
  notes: string;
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

export default function SaleObjectionDetailsContent({
  selectedSections = [],
  conversationId,
}: SaleObjectionDetailContentProps) {
  // Define the lead scoring data type
  type LeadScoringData = {
    score: number;
    scoreLabel: string;
    components: {
      bodyLanguage: number;
      objectionPenalty: number;
      verbalIntent: number;
      emotionalScore: number;
    };
  };



  const [automationData, setAutomationData] = useState<
    ApiState<AutomationData | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });



  const [personaData, setPersonaData] = useState<ApiState<any>>({
    data: null,
    status: "idle",
    error: null,
  });

  const [followUpData, setFollowUpData] = useState<ApiState<FollowUpData | null>>({
    data: null,
    status: "idle",
    error: null,
  });

  const [tagData, setTagData] = useState<
    ApiState<{ tags: string[]; notes: string }>
  >({
    data: { tags: [], notes: "" },
    status: "idle",
    error: null,
  });

  const [objectionAnalysisData, setObjectionAnalysisData] = useState<ApiState<ObjectionAnalysisData[]>>({
    data: [],
    status: "idle",
    error: null,
  });

  const [waveformData, setWaveformData] = useState<ApiState<WaveformItem[]>>({
    data: [],
    status: "idle",
    error: null,
  });

  // Fetch waveform data with improved error handling
  useEffect(() => {
    const fetchWaveformData = async () => {
      if (!conversationId || !selectedSections.includes("4.1")) return;

      setWaveformData(prev => ({
        ...prev,
        status: "loading",
        error: null,
        data: []
      }));

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/4e9fbddb-f351-4587-a31c-538be044311f",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Server responded with status ${response.status}: ${errorText || 'No error details'}`);
        }

        // First get the response as text
        const responseText = await response.text();
        
        // Check if response is empty
        if (!responseText.trim()) {
          setWaveformData({
            data: [],
            status: "succeeded",
            error: null,
          });
          return;
        }

        // Try to parse JSON
        let data;
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error('Failed to parse waveform data:', parseError);
          throw new Error('Invalid data format received from server');
        }

        // Transform the data to match the expected format
        const transformedData: WaveformItem[] = [];
        
        if (Array.isArray(data) && data.length > 0) {
          data.forEach((item: any) => {
            if (item && typeof item === 'object' && Array.isArray(item.output)) {
              item.output.forEach((outputItem: any) => {
                if (outputItem && typeof outputItem === 'object') {
                  transformedData.push({
                    action: outputItem.action || '',
                    triggeredBy: Array.isArray(outputItem.triggeredBy) ? outputItem.triggeredBy : [],
                    timestamp: outputItem.timestamp || '',
                    contextNote: outputItem.contextNote || ''
                  });
                }
              });
            }
          });
        }
        
        setWaveformData({
          data: transformedData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error 
          ? `Failed to load waveform data: ${err.message}`
          : 'An unknown error occurred while loading waveform data';
        
        console.error(errorMessage, err);
        setWaveformData({
          data: [],
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchWaveformData();
  }, [conversationId, selectedSections]);

  // Fetch follow-up data with improved error handling
  useEffect(() => {
    const fetchFollowUpData = async () => {
      if (!conversationId || !selectedSections.includes("4.4")) return;

      setFollowUpData({
        data: null,
        status: "loading",
        error: null,
      });

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/dc4c07cb-1cbc-4cee-9d92-7d65b2830fe3",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Server responded with status ${response.status}: ${errorText || 'No error details'}`);
        }

        // First get the response as text
        const responseText = await response.text();
        
        // Check if response is empty
        if (!responseText.trim()) {
          setFollowUpData({
            data: null,
            status: "succeeded",
            error: "No follow-up data available for this conversation",
          });
          return;
        }

        // Try to parse JSON
        let data;
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error('Failed to parse follow-up data:', parseError);
          throw new Error('Invalid data format received from server');
        }

        // Handle both array and single object responses
        const responseData = Array.isArray(data) ? data[0] : data;
        
        if (!responseData) {
          setFollowUpData({
            data: null,
            status: "succeeded",
            error: "No follow-up data available",
          });
          return;
        }

        // Validate the response structure according to FollowUpData interface
        const validatedData: FollowUpData = {
          _id: responseData._id || "",
          conversationId: responseData.conversationId || conversationId,
          output: {
            persona: responseData.output?.persona || "",
            emotions: Array.isArray(responseData.output?.emotions) 
              ? responseData.output.emotions 
              : [],
            engagementLevel: responseData.output?.engagementLevel || "",
            action: {
              type: responseData.output?.action?.type || "",
              template: responseData.output?.action?.template || "",
              channel: responseData.output?.action?.channel || "",
              note: responseData.output?.action?.note || "",
            },
          },
          // Map output properties to top-level for backward compatibility
          persona: responseData.output?.persona || "",
          emotions: Array.isArray(responseData.output?.emotions) 
            ? responseData.output.emotions 
            : [],
          engagementLevel: responseData.output?.engagementLevel || "",
          action: responseData.output?.action || { 
            type: "", 
            template: "", 
            channel: "", 
            note: "" 
          },
          type: responseData.output?.action?.type || "",
          template: responseData.output?.action?.template || "",
          channel: responseData.output?.action?.channel || "",
          note: responseData.output?.action?.note || "",
        };

        setFollowUpData({
          data: validatedData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error
          ? `Failed to load follow-up data: ${err.message}`
          : 'An unknown error occurred while loading follow-up data';
        
        console.error(errorMessage, err);
        setFollowUpData({
          data: null,
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchFollowUpData();
  }, [conversationId, selectedSections]);

  // Fetch objection analysis data with improved error handling
  useEffect(() => {
    const fetchObjectionAnalysisData = async () => {
      if (!conversationId || !selectedSections.includes("4.3")) return;

      setObjectionAnalysisData({
        data: [],
        status: "loading",
        error: null,
      });

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/7cf96b29-de25-4e20-9fbf-204062138125",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Server responded with status ${response.status}: ${errorText || 'No error details'}`);
        }

        // Get and parse the response
        const responseData = await response.json();
        
        // Handle both array and single object responses
        const dataArray = Array.isArray(responseData) ? responseData : [responseData];
        
        // Filter out any null/undefined items
        const validData = dataArray.filter((item): item is ObjectionAnalysisData => Boolean(item));
        
        if (validData.length === 0) {
          setObjectionAnalysisData({
            data: [],
            status: "succeeded",
            error: "No valid objection analysis data available",
          });
          return;
        }

        setObjectionAnalysisData({
          data: validData,
          status: "succeeded",
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error
          ? `Failed to load objection analysis: ${err.message}`
          : 'An unknown error occurred while loading objection analysis';
        
        console.error(errorMessage, err);
        setObjectionAnalysisData({
          data: [],
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchObjectionAnalysisData();
  }, [conversationId, selectedSections]);

  useEffect(() => {
    const fetchAutomationData = async () => {
      if (!conversationId || !selectedSections.includes("3.5")) return;

      setAutomationData((prev) => ({
        ...prev,
        status: "loading",
        error: null,
      }));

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
            `HTTP error! status: ${response.status}, response: ${errorText}`
          );
        }

        // Check if response has content before parsing
        const responseText = await response.text();
        if (!responseText.trim()) {
          throw new Error("Empty response received from server");
        }

        let responseData;
        try {
          responseData = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Failed to parse JSON response:", parseError);
          throw new Error(
            `Invalid JSON response: ${responseText.substring(0, 100)}...`
          );
        }

        // Validate response structure
        if (!Array.isArray(responseData) || responseData.length === 0) {
          console.warn("Empty or invalid automation data array received");
          setAutomationData({
            data: null,
            status: "succeeded",
            error: null,
          });
          return;
        }

        const automationInfo = responseData[0];

        // Validate automation info structure
        if (!automationInfo || typeof automationInfo !== "object") {
          throw new Error("Invalid automation data format received");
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
    <div className="min-h-screen text-white p-0 md:p-0">
      <div className=" mx-auto space-y-6">
        {/* Waveform Section - 4.1 */}
        {selectedSections.includes("4.1") && (
          <div className="mb-8">
            {waveformData.status === "loading" && <LoadingIndicator />}
            {waveformData.status === "failed" && waveformData.error && (
              <ErrorMessage message={waveformData.error} />
            )}
            {waveformData.status === "succeeded" && (
              <WaveformSection data={waveformData.data} />
            )}
          </div>
        )}

        {/* Automation Configuration - 4.4 */}
        {selectedSections.includes("4.4") && (
          <div className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              {/* <h2 className="text-lg font-semibold">
                Automation Configuration
              </h2> */}
            
            </div>

            {automationData.status === "loading" && <LoadingIndicator />}
            {automationData.status === "failed" && (
              <ErrorMessage
                message={
                  automationData.error || "Failed to load automation data"
                }
              />
            )}

            {followUpData.status === "loading" ? (
              <LoadingIndicator />
            ) : followUpData.status === "failed" ? (
              <ErrorMessage message={followUpData.error || "Unknown error occurred"} />
            ) : (
              <FollowUpFlows 
                data={followUpData.data} 
                loading={false} 
                error={null} 
              />
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Objection Analysis - 4.3 - Takes 8 columns on desktop */}
          {selectedSections.includes("4.3") && (
            <div className="lg:col-span-12 w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6">
              <ObjectionAnalysis 
                data={objectionAnalysisData.data}
                loading={objectionAnalysisData.status === "loading"}
                error={objectionAnalysisData.error}
              />
            </div>
          )}

          {/* Empty space to maintain grid structure */}
          {selectedSections.includes("4.3") && (
            <div className="lg:col-span-4"></div>
          )}
        </div>
      </div>
    </div>
  );
}
