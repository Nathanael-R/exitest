import { useBehaviorTimeline } from "@/data/hooks/useObservation";
import {
  BODY_LANGUAGE_DESCRIPTIONS,
  FACIAL_EXPRESSION_DESCRIPTIONS,
} from "@/lib/constants/expressions";
import { useEffect, useState } from "react";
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

import { useTranslation } from "react-i18next";

export function BodyLanguageSection({
  conversationId,
}: BodyLanguageSectionProps) {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { data: behaviorTimeline, isLoading, error } = useBehaviorTimeline(conversationId);

  useEffect(() => {
    console.log("Behavior Timeline Data:", behaviorTimeline);
  }, [behaviorTimeline]);
  return (
    <div className="p-6 bg-white/10 border border-white/20 rounded-2xl">
      <h2 className="text-xl font-semibold mb-2">
        {t("xtm.selection.sections.1.0.title", "1.1.1 Body language and facial expressions Table")}
      </h2>
      <p className="text-gray-400 mb-6 text-sm">
        {t(
          "xtm.selection.sections.1.0.description",
          "Identifies key user concerns and suggestions from transcripts."
        )}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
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
                    {t("workflows.observation.sections.1.1.table.headers.timestamp", "Timestamp")}
                  </th>
                  <th className="py-1 px-2 md:py-2 md:px-3 font-medium min-w-[200px] md:min-w-[200px] w-[35%]">
                    {t("workflows.observation.sections.1.1.table.headers.facialExpression", "Facial Expression")}
                  </th>
                  <th className="py-1 px-2 md:py-2 md:px-3 font-medium min-w-[150px] md:min-w-[200px] w-[35%]">
                    {t("workflows.observation.sections.1.1.table.headers.bodyLanguage", "Body Language")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={4} className="py-2 px-2 text-gray-400 italic">
                      Loading...
                    </td>
                  </tr>
                )}

                {!!error && (
                  <tr>
                    <td colSpan={4} className="py-2 px-2 text-red-400">
                      {(error as Error).message || "Failed to load behavior data"}
                    </td>
                  </tr>
                )}

                {!isLoading && !error && (behaviorTimeline?.length ?? 0) === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-2 px-2 text-gray-400 italic"
                      >
                        No behavior data available
                      </td>
                    </tr>
                  )}

                {!isLoading && !error && behaviorTimeline?.map((item, idx) => {
                    const bodyLanguage = (item.body_lang_context ??
                      item.body_lang ??
                      "neutral") as BodyLanguageKey;
                    const facialExpression = (item.facial_expression ??
                      "neutral") as FacialExpressionKey;
                    const facialExpressionEntry =
                      FACIAL_EXPRESSION_DESCRIPTIONS[facialExpression];
                    const bodyLanguageEntry =
                      BODY_LANGUAGE_DESCRIPTIONS[bodyLanguage];
                    const facialExpressionContextNote = facialExpressionEntry
                      ? t(facialExpressionEntry.key, {
                          defaultValue: facialExpressionEntry.defaultValue,
                        })
                      : "";
                    const bodyLanguageContextNote = bodyLanguageEntry
                      ? t(bodyLanguageEntry.key, {
                          defaultValue: bodyLanguageEntry.defaultValue,
                        })
                      : "";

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
                            {bodyLanguage.replace(/_/g, " ")}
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
        {isLoading && (
          <div className="p-4 text-gray-400 italic">Loading...</div>
        )}

        {!!error && (
          <div className="p-4 text-red-400">
            {(error as Error).message || "Failed to load behavior data"}
          </div>
        )}

        {!isLoading && !error && (behaviorTimeline?.length ?? 0) === 0 && (
            <div className="p-4 text-gray-400 italic">
              No behavior data available
            </div>
          )}

        {!isLoading && !error && behaviorTimeline && (
          <>
            <div className="space-y-3 mb-4">
              {behaviorTimeline
                .slice(
                  (currentPage - 1) * itemsPerPage,
                  currentPage * itemsPerPage
                )
                .map((item, idx) => {
                  const confidencePercentage = Math.round(
                    (item.confidence || 0) * 100
                  );
                  const bodyLanguageKey = (item.body_lang_context ??
                    item.body_lang ??
                    "neutral") as BodyLanguageKey;
                  const facialExpressionKey = (item.facial_expression ??
                    "neutral") as FacialExpressionKey;
                  const bodyLanguageEntry =
                    BODY_LANGUAGE_DESCRIPTIONS[bodyLanguageKey];
                  const facialExpressionEntry =
                    FACIAL_EXPRESSION_DESCRIPTIONS[facialExpressionKey];
                  const bodyLanguageDescription = bodyLanguageEntry
                    ? t(bodyLanguageEntry.key, {
                        defaultValue: bodyLanguageEntry.defaultValue,
                      })
                    : "";
                  const facialExpressionDescription = facialExpressionEntry
                    ? t(facialExpressionEntry.key, {
                        defaultValue: facialExpressionEntry.defaultValue,
                      })
                    : "";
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
                          {bodyLanguageKey.replace(/_/g, " ")}
                        </div>
                        {bodyLanguageDescription && (
                          <div className="text-gray-400 col-span-2 text-xs">
                            {bodyLanguageDescription}
                          </div>
                        )}

                        <div className="text-gray-400">Confidence:</div>
                        <div className={`${confidenceColor} font-mono`}>
                          {confidencePercentage}%
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="text-gray-400 text-sm mb-1">
                          Facial Expression:
                        </div>
                        <div className="text-white capitalize">
                          {facialExpressionKey.replace(/_/g, " ")}
                        </div>
                        {facialExpressionDescription && (
                          <div className="text-gray-400 text-xs col-span-2">
                            {facialExpressionDescription}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Pagination Controls */}
            {behaviorTimeline.length > itemsPerPage && (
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
                  {Math.ceil(behaviorTimeline.length / itemsPerPage)}
                </span>

                <button
                  onClick={() =>
                    setCurrentPage((p) =>
                      Math.min(
                        p + 1,
                        Math.ceil(behaviorTimeline.length / itemsPerPage)
                      )
                    )
                  }
                  disabled={
                    currentPage >= Math.ceil(behaviorTimeline.length / itemsPerPage)
                  }
                  className={`px-4 py-2 rounded-md ${
                    currentPage >= Math.ceil(behaviorTimeline.length / itemsPerPage)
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
