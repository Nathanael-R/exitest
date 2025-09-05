import { useState, useEffect, useRef } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import "../../../styles/video-overrides.css";
import {
  BODY_LANGUAGE_DESCRIPTIONS,
  FACIAL_EXPRESSION_DESCRIPTIONS,
} from "@/lib/constants/expressions";

interface VideoItem {
  url: string;
  timestamp: string;
}

interface TimelineItem {
  timestamp: string;
  body_lang?: string;
  body_lang_context?: string;
  facial_expression?: string;
  confidence?: number;
  emotional_state?: string;
}
interface BodyLanguageSectionProps {
  conversationId: string;
}

type BodyLanguageKey = keyof typeof BODY_LANGUAGE_DESCRIPTIONS;
type FacialExpressionKey = keyof typeof FACIAL_EXPRESSION_DESCRIPTIONS;

// Helper function to format time string from "HH:mm:ss" to a readable time format
const formatTimeString = (timeStr: string) => {
  if (!timeStr) return "N/A";
  try {
    // If the time is already in HH:mm:ss format, just return it
    if (/^\d{2}:\d{2}:\d{2}$/.test(timeStr)) {
      return timeStr;
    }
    // If it's a valid date string, format just the time part
    const date = new Date(timeStr);
    if (!isNaN(date.getTime())) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    return timeStr; // Return as is if no valid format found
  } catch (e) {
    console.error("Error formatting time:", e);
    return timeStr; // Return original string if there's an error
  }
};

export function BodyLanguageSection({
  conversationId,
}: BodyLanguageSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [timelineData, setTimelineData] = useState<{
    status: "idle" | "loading" | "succeeded" | "failed";
    data: TimelineItem[];
    error: string | null;
  }>({
    status: "idle",
    data: [],
    error: null,
  });
  const [frameData, setFrameData] = useState<{
    status: "idle" | "loading" | "succeeded" | "failed";
    data: Array<{ image: string }>;
    error: string | null;
  }>({
    status: "idle",
    data: [],
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!conversationId) return;

      try {
        // Set loading states
        setTimelineData((prev) => ({
          ...prev,
          status: "loading",
          error: null,
        }));
        setFrameData((prev) => ({ ...prev, status: "loading", error: null }));

        // Make parallel API calls
        const [timelineRes] = await Promise.allSettled([
          // Timeline Data
          fetch(
            "https://n8n-nzgas-u27047.vm.elestio.app/webhook/95a2b609-3843-4617-b78c-c433ada13777",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ conversationId }),
            }
          ),
          // Frame Data (empty for now, can be added later)
          Promise.resolve(),
        ]);

        // Process Timeline Data
        if (timelineRes.status === "fulfilled") {
          const response = timelineRes.value;

          // Check if response is empty
          const responseText = await response.text();
          if (!responseText.trim()) {
            console.log("Empty response received from server");
            setTimelineData({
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
          } catch (jsonError) {
            console.error("Failed to parse JSON response:", jsonError);
            throw new Error("Received invalid JSON response from server");
          }

          const contentType = response.headers.get("content-type");
          if (!contentType || !contentType.includes("application/json")) {
            throw new Error(
              "Received non-JSON response from timeline endpoint"
            );
          }

          // Handle empty or missing output array
          if (
            !data ||
            !Array.isArray(data.output) ||
            data.output.length === 0
          ) {
            console.log("No timeline data available");
            setTimelineData({
              data: [],
              status: "succeeded",
              error: null,
            });
            return;
          }

          const formattedData = data.output.map((item: any) => ({
            ...item,
            timestamp: item.timestamp || new Date().toISOString(),
            emotional_state: item.emotional_state || "unknown",
            facial_expression:
              item.facial_expression || "No expression detected",
            body_lang: item.body_lang || "No body language data",
            confidence: Math.min(Math.max(Number(item.confidence) || 0, 0), 1),
          }));

          setTimelineData({
            data: formattedData,
            status: "succeeded",
            error: null,
          });
        } else {
          throw timelineRes.reason || new Error("Failed to load timeline data");
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        console.error("Error in LiveTranscriptionSection:", errorMessage, err);

        setTimelineData({
          data: [],
          status: "failed",
          error: errorMessage,
        });

        setFrameData({
          data: [],
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchData();
  }, [conversationId]);
  return (
    <div className="p-6 bg-white/10 border border-white/20 rounded-2xl">
      <h2 className="text-xl font-semibold mb-2">
        1.1.1 Body language and facial expressions Table
      </h2>
      <p className="text-gray-400 mb-6 text-sm">
        Identifies key user concerns and suggestions from transcripts.{" "}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table Column */}
        <div
          className="md:col-span-12 border hidden md:block border-white/20 rounded-2xl p-4 md:p-6 
        "
          style={{ height: "400px" }}
        >
          <div className="h-full overflow-y-auto overflow-x-auto pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <table className="w-full text-[10px] sm:text-xs md:text-sm text-left min-w-[500px] md:min-w-[600px]">
              <thead className="sticky top-0 z-10">
                <tr className="border-b border-white/10 text-white">
                  <th className="py-1 px-2 md:py-2 md:px-3 font-medium min-w-[80px] md:min-w-[80px] w-[15%]">
                    Timestamp
                  </th>
                  <th className="py-1 px-2 md:py-2 md:px-3 font-medium min-w-[200px] md:min-w-[200px] w-[35%]">
                    Facial Expression
                  </th>
                  <th className="py-1 px-2 md:py-2 md:px-3 font-medium min-w-[150px] md:min-w-[200px] w-[35%]">
                    Body Language
                  </th>
                </tr>
              </thead>
              <tbody>
                {timelineData.status === "loading" && (
                  <tr>
                    <td colSpan={4} className="py-2 px-2 text-gray-400 italic">
                      Loading...
                    </td>
                  </tr>
                )}

                {timelineData.status === "failed" && (
                  <tr>
                    <td colSpan={4} className="py-2 px-2 text-red-400">
                      {timelineData.error || "Failed to load behavior data"}
                    </td>
                  </tr>
                )}

                {timelineData.status === "succeeded" &&
                  timelineData.data.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-2 px-2 text-gray-400 italic"
                      >
                        No behavior data available
                      </td>
                    </tr>
                  )}

                {timelineData.status === "succeeded" &&
                  timelineData.data.map((item, idx) => {
                    const bodyLanguage = (item.body_lang_context ??
                      item.body_lang ??
                      "neutral") as BodyLanguageKey;
                    const facialExpression = (item.facial_expression ??
                      "neutral") as FacialExpressionKey;
                    const facialExpressionContextNote =
                      FACIAL_EXPRESSION_DESCRIPTIONS[facialExpression];
                    const bodyLanguageContextNote =
                      BODY_LANGUAGE_DESCRIPTIONS[bodyLanguage];

                    return (
                      <tr
                        key={idx}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-1 px-2 md:py-2 md:px-3 text-gray-300 whitespace-nowrap">
                          {formatTimeString(item.timestamp)}
                        </td>
                        <td className="py-1 px-2 md:py-2 md:px-3 text-gray-300 break-words whitespace-normal">
                          <h3 className="capitalize font-bold">
                            {String(item.facial_expression || "N/A").replace(
                              /_/g,
                              " "
                            )}
                          </h3>
                          <span className="text-grey-500">
                            {facialExpressionContextNote}
                          </span>
                        </td>
                        <td className="py-1 px-2 md:py-2 md:px-3 text-gray-300 capitalize">
                          <h3 className="capitalize font-bold">
                            {bodyLanguage.replace("_", " ")}
                          </h3>
                          <span className="text-grey-500">
                            {bodyLanguageContextNote}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Mobile View - Card Layout with Pagination */}
      <div className="lg:hidden mt-6">
        {timelineData.status === "loading" && (
          <div className="p-4 text-gray-400 italic">Loading...</div>
        )}

        {timelineData.status === "failed" && (
          <div className="p-4 text-red-400">
            {timelineData.error || "Failed to load behavior data"}
          </div>
        )}

        {timelineData.status === "succeeded" &&
          timelineData.data.length === 0 && (
            <div className="p-4 text-gray-400 italic">
              No behavior data available
            </div>
          )}

        {timelineData.status === "succeeded" && (
          <>
            <div className="space-y-3 mb-4">
              {timelineData.data
                .slice(
                  (currentPage - 1) * itemsPerPage,
                  currentPage * itemsPerPage
                )
                .map((item, idx) => {
                  const confidencePercentage = Math.round(
                    (item.confidence || 0) * 100
                  );
                  const confidenceColor =
                    confidencePercentage >= 80
                      ? "text-green-400"
                      : confidencePercentage >= 60
                      ? "text-yellow-400"
                      : "text-red-400";

                  return (
                    <div
                      key={idx}
                      className="border border-white/10 rounded-lg p-4 bg-white/5"
                    >
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="text-gray-400">Time:</div>
                        <div className="text-white">
                          {formatTimeString(item.timestamp)}
                        </div>

                        <div className="text-gray-400">Body Language:</div>
                        <div className="text-white capitalize">
                          {item.body_lang || "N/A"}
                        </div>

                        <div className="text-gray-400">Confidence:</div>
                        <div className={`${confidenceColor} font-mono`}>
                          {confidencePercentage}%
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="text-gray-400 text-sm mb-1">
                          Facial Expression:
                        </div>
                        <div className="text-white">
                          {item.facial_expression || "N/A"}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Pagination Controls */}
            {timelineData.data.length > itemsPerPage && (
              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-md ${
                    currentPage === 1
                      ? "text-gray-500 cursor-not-allowed"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Previous
                </button>

                <span className="text-sm text-gray-300">
                  Page {currentPage} of{" "}
                  {Math.ceil(timelineData.data.length / itemsPerPage)}
                </span>

                <button
                  onClick={() =>
                    setCurrentPage((p) =>
                      Math.min(
                        p + 1,
                        Math.ceil(timelineData.data.length / itemsPerPage)
                      )
                    )
                  }
                  disabled={
                    currentPage >=
                    Math.ceil(timelineData.data.length / itemsPerPage)
                  }
                  className={`px-4 py-2 rounded-md ${
                    currentPage >=
                    Math.ceil(timelineData.data.length / itemsPerPage)
                      ? "text-gray-500 cursor-not-allowed"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
