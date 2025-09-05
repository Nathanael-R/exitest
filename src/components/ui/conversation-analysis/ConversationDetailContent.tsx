import React, { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlayIcon, PauseIcon, Volume2Icon, MaximizeIcon } from "lucide-react";
import { ProtocolTable } from "./protocol-table";
import { EmotionalHighlightsChart } from "../chart/emotional-highlights-chart";

// --- EmotionalDataPoint type for the chart ---
export interface EmotionalDataPoint {
  timestamp: string;
  emotional_state: string | null;
  confidence: number;
  label?: string;
  emotion?: string; // For backward compatibility
}

interface ConversationDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface ApiState<T> {
  data: T;
  status: LoadingState;
  error: string | null;
}

interface ExtractionData {
  conversationId: string;
  needs: string[];
  objections: string[];
  ideas: string[];
}
interface NeedsObjectionsIdeas {
  needs: string[];
  objections: string[];
  ideas: string[];
}

interface EmotionalHighlightsData {
  _id: string;
  conversationId: string;
  output: EmotionalDataPoint[];
}

interface ProtocolItem {
  Timestamp: string;
  Transcript: string;
  Emotion: string;
  "Body Posture": string;
  Highlight: string;
  Recommendation: string;
}

interface ProtocolData {
  _id: string;
  conversationId: string;
  output: ProtocolItem[];
}

interface FollowUpData {
  _id: string;
  conversationId: string;
  action: string;
  recommendation: string;
  finalSentiment: string;
  bodyLanguageSummary: string;
}

export function ConversationDetailContent({
  selectedSections,
  conversationId,
}: ConversationDetailContentProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [extractionData, setExtractionData] = useState<
    ApiState<ExtractionData | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [needsData, setNeedsData] = useState<
    ApiState<NeedsObjectionsIdeas | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });

  const [emotionalData, setEmotionalData] = useState<
    ApiState<EmotionalHighlightsData | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });

  const [protocolData, setProtocolData] = useState<
    ApiState<ProtocolData | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });
  const [followUpData, setFollowUpData] = useState<
    ApiState<FollowUpData | null>
  >({
    data: null,
    status: "idle",
    error: null,
  });

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      if (!conversationId) return;

      try {
        setIsInitialLoad(true);

        // Set loading states
        setNeedsData((prev) => ({ ...prev, status: "loading", error: null }));
        setEmotionalData((prev) => ({
          ...prev,
          status: "loading",
          error: null,
        }));
        setProtocolData((prev) => ({
          ...prev,
          status: "loading",
          error: null,
        }));
        setFollowUpData((prev) => ({
          ...prev,
          status: "loading",
          error: null,
        }));

        // Make all API calls in parallel
        const [needsRes, emotionalRes, protocolRes, followUpRes] =
          await Promise.allSettled([
            // Needs, Objections, Ideas
            fetch(
              "https://n8n-nzgas-u27047.vm.elestio.app/webhook/42cd3c84-73c5-4116-915f-9548b24ca757",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversationId }),
              }
            ),
            // Emotional Data
            fetch(
              "https://n8n-nzgas-u27047.vm.elestio.app/webhook/28e71c6e-f812-424a-a5ee-9b353cdbc95c",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversationId }),
              }
            ),
            // Protocol Data
            fetch(
              "https://n8n-nzgas-u27047.vm.elestio.app/webhook/a02048e2-d8f6-40e5-b232-834ca9329c4f",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversationId }),
              }
            ),
            // Follow-up Data
            fetch(
              "https://n8n-nzgas-u27047.vm.elestio.app/webhook/bf4eba88-e7e0-4993-91ae-e6cfcf344d5b",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversationId }),
              }
            ),
          ]);

        // Process Needs Data
        if (needsRes.status === "fulfilled" && needsRes.value.ok) {
          try {
            const text = await needsRes.value.text();
            if (!text) {
              throw new Error("Empty response from server");
            }
            const data = JSON.parse(text);
            setNeedsData({
              data: data,
              status: "succeeded",
              error: null,
            });
          } catch (err) {
            console.error("Error parsing needs data:", err);
            setNeedsData({
              data: null,
              status: "failed",
              error: `Failed to parse needs data: ${
                err instanceof Error ? err.message : "Unknown error"
              }`,
            });
          }
        } else {
          const error =
            needsRes.status === "rejected"
              ? needsRes.reason.message
              : needsRes.value?.statusText || "Failed to load needs data";
          setNeedsData({
            data: null,
            status: "failed",
            error: `API Error: ${error}`,
          });
        }

        // Process Emotional Data
        if (emotionalRes.status === "fulfilled" && emotionalRes.value.ok) {
          try {
            const text = await emotionalRes.value.text();
            if (!text) {
              throw new Error("Empty response from server");
            }
            const data = JSON.parse(text);
            setEmotionalData({
              data: data,
              status: "succeeded",
              error: null,
            });
          } catch (err) {
            console.error("Error parsing emotional data:", err);
            setEmotionalData({
              data: null,
              status: "failed",
              error: `Failed to parse emotional data: ${
                err instanceof Error ? err.message : "Unknown error"
              }`,
            });
          }
        } else {
          const error =
            emotionalRes.status === "rejected"
              ? emotionalRes.reason.message
              : emotionalRes.value?.statusText ||
                "Failed to load emotional data";
          setEmotionalData({
            data: null,
            status: "failed",
            error: `API Error: ${error}`,
          });
        }

        // Process Protocol Data
        if (protocolRes.status === "fulfilled" && protocolRes.value.ok) {
          try {
            const text = await protocolRes.value.text();
            if (!text) {
              throw new Error("Empty response from server");
            }
            const data = JSON.parse(text);
            // Get the first item from the array as it's the protocol data
            const protocol =
              Array.isArray(data) && data.length > 0 ? data[0] : null;
            setProtocolData({
              data: protocol,
              status: "succeeded",
              error: null,
            });
          } catch (err) {
            console.error("Error parsing protocol data:", err);
            setProtocolData({
              data: null,
              status: "failed",
              error: `Failed to parse protocol data: ${
                err instanceof Error ? err.message : "Unknown error"
              }`,
            });
          }
        } else {
          const error =
            protocolRes.status === "rejected"
              ? protocolRes.reason.message
              : protocolRes.value?.statusText || "Failed to load protocol data";
          setProtocolData({
            data: null,
            status: "failed",
            error: `API Error: ${error}`,
          });
        }

        // Process Follow-up Data
        if (followUpRes.status === "fulfilled" && followUpRes.value.ok) {
          try {
            const text = await followUpRes.value.text();
            if (!text) {
              throw new Error("Empty response from server");
            }
            const data = JSON.parse(text);
            setFollowUpData({
              data: data,
              status: "succeeded",
              error: null,
            });
          } catch (err) {
            console.error("Error parsing follow-up data:", err);
            setFollowUpData({
              data: null,
              status: "failed",
              error: `Failed to parse follow-up data: ${
                err instanceof Error ? err.message : "Unknown error"
              }`,
            });
          }
        } else {
          const error =
            followUpRes.status === "rejected"
              ? followUpRes.reason.message
              : followUpRes.value?.statusText ||
                "Failed to load follow-up data";
          setFollowUpData({
            data: null,
            status: "failed",
            error: `API Error: ${error}`,
          });
        }
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setNeedsData((prev) => ({
          ...prev,
          status: "failed",
          error: err.message || "An error occurred while fetching data",
        }));
        setEmotionalData((prev) => ({
          ...prev,
          status: "failed",
          error:
            err.message || "An error occurred while fetching emotional data",
        }));
        setProtocolData((prev) => ({
          ...prev,
          status: "failed",
          error:
            err.message || "An error occurred while fetching protocol data",
        }));
        setFollowUpData((prev) => ({
          ...prev,
          status: "failed",
          error:
            err.message || "An error occurred while fetching follow-up data",
        }));
      } finally {
        setIsInitialLoad(false);
      }
    };

    fetchAllData();
  }, [conversationId]);

  return (
    <div className="space-y-4 md:space-y-6 w-full">
      <div className="flex-1 space-y-6 w-full max-w-full">
        {/* Section 2.2: Emotional highlights and shifts */}
        {selectedSections.includes("2.2") && (
          <div className="w-full border border-white/20 p-4 sm:p-5 md:p-6 rounded-2xl backdrop-blur-md bg-white/5">
            <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
              2.2 Emotional highlights and shifts
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-5 md:mb-6">
              Tracks emotion changes to pinpoint key engagement moments.
            </p>

            {emotionalData.status === "loading" && (
              <div className="flex items-center justify-center h-32 md:h-40">
                <div className="animate-spin rounded-full h-6 w-6 md:h-8 md:w-8 border-b-2 border-green-400"></div>
              </div>
            )}

            {emotionalData.status === "failed" && (
              <div className="text-sm md:text-base text-red-400 p-3 md:p-4 bg-red-900/20 rounded-lg">
                Error loading emotional highlights: {emotionalData.error}
              </div>
            )} 

            {emotionalData.status === "succeeded" && emotionalData.data && (
              <div className="">
                <EmotionalHighlightsChart
                  data={emotionalData.data.output || []}
                />
              </div>
            )}

            {emotionalData.status === "succeeded" && !emotionalData.data && (
              <div className="text-sm md:text-base text-gray-400 p-3 md:p-4 bg-gray-900/20 rounded-lg">
                No emotional highlights data available
              </div>
            )}
          </div>
        )}

        {/* Section 2.3: Extraction of needs, objections, ideas */}
        {selectedSections.includes("2.3") && (
          <div className="w-full border border-white/20 p-4 md:p-6 rounded-2xl backdrop-blur-md bg-white/10">
            <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
              2.3 Extraction of needs, objections, ideas
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-5 md:mb-6">
              Categorizes and prioritizes key points from the conversation.
            </p>

            {needsData.status === "loading" && (
              <div className="text-gray-400">Loading data...</div>
            )}

            {needsData.status === "failed" && (
              <div className="text-red-400">
                Error loading data: {needsData.error}
              </div>
            )}

            {needsData.status === "succeeded" && needsData.data && (
              <div className="border border-white/20 rounded-2xl overflow-hidden">
                {/* Desktop Table (hidden on mobile) */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className=" border-b border-white/20">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-medium">
                          <div className="flex items-center">
                           
                            Needs
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium ">
                          <div className="flex items-center">
                           
                            Objections
                          </div>
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium ">
                          <div className="flex items-center">
                          
                            Ideas
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {Array.from({
                        length: Math.max(
                          needsData.data?.needs?.length || 0,
                          needsData.data?.objections?.length || 0,
                          needsData.data?.ideas?.length || 0
                        ),
                      }).map((_, i) => (
                        <tr
                          key={`desktop-${i}`}
                          className="hover:bg-white/5"
                        >
                          <td className="px-6 py-3 text-sm text-gray-300">
                            {needsData.data?.needs?.[i] || ""}
                          </td>
                          <td className="px-6 py-3 text-sm text-gray-300">
                            {needsData.data?.objections?.[i] || ""}
                          </td>
                          <td className="px-6 py-3 text-sm text-gray-300">
                            {needsData.data?.ideas?.[i] || ""}
                          </td>
                        </tr>
                      ))}
                      {needsData.data?.needs?.length === 0 &&
                        needsData.data?.objections?.length === 0 &&
                        needsData.data?.ideas?.length === 0 && (
                          <tr>
                            <td
                              colSpan={3}
                              className="px-6 py-4 text-center text-gray-500"
                            >
                              No data available
                            </td>
                          </tr>
                        )}
                    </tbody>
                  </table>
                </div>

                {/* Mobile View (shown on small screens) */}
                <div className="sm:hidden">
                  {/* Needs Card */}
                  <div className="border-b border-gray-700 p-4">
                    <div className="flex items-center mb-3">
                      <div className="bg-green-900/30 p-2 rounded-lg mr-3">
                        <svg
                          className="w-5 h-5 text-green-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-green-400">
                        Needs
                      </h3>
                    </div>
                    <div className="pl-11 space-y-2">
                      {needsData.data?.needs?.length > 0 ? (
                        needsData.data.needs.map((item, i) => (
                          <div
                            key={`mobile-need-${i}`}
                            className="text-gray-300 text-sm"
                          >
                            {item}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">
                          No needs identified
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Objections Card */}
                  <div className="border-b border-gray-700 p-4">
                    <div className="flex items-center mb-3">
                      <div className="bg-red-900/30 p-2 rounded-lg mr-3">
                        <svg
                          className="w-5 h-5 text-red-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-red-400">
                        Objections
                      </h3>
                    </div>
                    <div className="pl-11 space-y-2">
                      {needsData.data?.objections?.length > 0 ? (
                        needsData.data.objections.map((item, i) => (
                          <div
                            key={`mobile-objection-${i}`}
                            className="text-gray-300 text-sm"
                          >
                            {item}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">
                          No objections identified
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Ideas Card */}
                  <div className="p-4">
                    <div className="flex items-center mb-3">
                      <div className="bg-blue-900/30 p-2 rounded-lg mr-3">
                        <svg
                          className="w-5 h-5 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-blue-400">
                        Ideas
                      </h3>
                    </div>
                    <div className="pl-11 space-y-2">
                      {needsData.data?.ideas?.length > 0 ? (
                        needsData.data.ideas.map((item, i) => (
                          <div
                            key={`mobile-idea-${i}`}
                            className="text-gray-300 text-sm"
                          >
                            {item}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">
                          No ideas identified
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Section 2.4: Follow-up Recommendations */}
        {selectedSections.includes("2.4") && (
          <div className="space-y-4 lg:col-span-12 border border-white/20 p-6 rounded-2xl backdrop-blur-md bg-white/10">
            <h2 className="text-xl font-semibold">
              2.4 Follow-up Recommendations
            </h2>

            {followUpData.status === "loading" && (
              <div className="text-gray-400">
                Loading follow-up recommendations...
              </div>
            )}

            {followUpData.status === "failed" && (
              <div className="text-red-400">
                Error loading follow-up recommendations: {followUpData.error}
              </div>
            )}

            {followUpData.status === "succeeded" && followUpData.data && (
              <div className="space-y-6">
                <div className="bg-gray-900/50 p-6 rounded-xl space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">
                      Final Sentiment
                    </h3>
                    <p className="text-white">
                      {followUpData.data.finalSentiment}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">
                      Body Language Summary
                    </h3>
                    <p className="text-white">
                      {followUpData.data.bodyLanguageSummary}
                    </p>
                  </div>
                </div>

                <div className="bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <h3 className="text-sm font-medium text-blue-300 mb-2">
                    Recommended Action
                  </h3>
                  <p className="text-blue-100">{followUpData.data.action}</p>
                </div>

                <div className="bg-purple-900/20 border-l-4 border-purple-500 p-6 rounded-r-lg">
                  <h3 className="text-sm font-medium text-purple-300 mb-2">
                    Detailed Recommendation
                  </h3>
                  <p className="text-purple-100">
                    {followUpData.data.recommendation}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Section 2.5: Auto-generated protocol with annotations */}
        {selectedSections.includes("2.5") && (
          <div className="space-y-4 backdrop-blur-md bg-white/10">
            {protocolData.status === "loading" && (
              <div className="text-gray-400">Loading protocol data...</div>
            )}
            {protocolData.status === "failed" && (
              <div className="text-red-400">
                Error loading protocol data: {protocolData.error}
              </div>
            )}
            {protocolData.status === "succeeded" &&
              protocolData.data?.output && (
                <ProtocolTable data={protocolData.data.output} />
              )}
          </div>
        )}
      </div>
    </div>
  );
}
