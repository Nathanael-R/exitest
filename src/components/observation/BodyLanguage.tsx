import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useBehaviorTimeline } from "@/data/hooks/useObservation";
import {
  BODY_LANGUAGE_DESCRIPTIONS,
  FACIAL_EXPRESSION_DESCRIPTIONS,
} from "@/lib/constants/expressions";
import { useEffect, useMemo, useState } from "react";
interface BodyLanguageSectionProps {
  conversationId: string;
}

type BodyLanguageKey = keyof typeof BODY_LANGUAGE_DESCRIPTIONS;
type FacialExpressionKey = keyof typeof FACIAL_EXPRESSION_DESCRIPTIONS;

type BodyLanguageRow = {
  id: string;
  timestamp: string;
  facialExpressionTitle: string;
  facialExpressionDescription: string;
  bodyLanguageTitle: string;
  bodyLanguageDescription: string;
};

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
  const timeline = useMemo(() => behaviorTimeline ?? [], [behaviorTimeline]);
  const totalItems = timeline.length;
  const totalPages = totalItems > 0 ? Math.ceil(totalItems / itemsPerPage) : 1;
  const showPagination = totalPages > 1;

  useEffect(() => {
    setCurrentPage(1);
  }, [conversationId]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages > 0 ? totalPages : 1);
    }
  }, [currentPage, totalPages]);

  const paginatedTimeline = useMemo(
    () =>
      timeline.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      ),
    [timeline, currentPage]
  );

  const paginatedEntries = useMemo(
    () =>
      paginatedTimeline.map((item, idx) => {
        const bodyLanguageKey = (item.body_lang_context ?? item.body_lang ?? "neutral") as BodyLanguageKey;
        const facialExpressionKey = (item.facial_expression ?? "neutral") as FacialExpressionKey;

        const bodyLanguageDescription = t(
          `workflows.observation.sections.1.1.descriptions.body.${bodyLanguageKey}`,
          BODY_LANGUAGE_DESCRIPTIONS[bodyLanguageKey] ?? ""
        );

        const facialExpressionDescription = t(
          `workflows.observation.sections.1.1.descriptions.facial.${facialExpressionKey}`,
          FACIAL_EXPRESSION_DESCRIPTIONS[facialExpressionKey] ?? ""
        );

        const confidencePercentage = Math.round((item.confidence ?? 0) * 100);

        return {
          id: `${item.timestamp ?? idx}-${idx}`,
          timestampLabel: formatTimeString(item.timestamp),
          bodyLanguageKey,
          bodyLanguageTitle: bodyLanguageKey.replace(/_/g, " "),
          bodyLanguageDescription,
          facialExpressionKey,
          facialExpressionTitle: String(item.facial_expression || "N/A").replace(/_/g, " "),
          facialExpressionDescription,
          confidencePercentage,
        };
      }),
    [paginatedTimeline, t]
  );

  const desktopRows = useMemo<BodyLanguageRow[]>(
    () =>
      paginatedEntries.map((entry) => ({
        id: entry.id,
        timestamp: entry.timestampLabel,
        facialExpressionTitle: entry.facialExpressionTitle,
        facialExpressionDescription: entry.facialExpressionDescription,
        bodyLanguageTitle: entry.bodyLanguageTitle,
        bodyLanguageDescription: entry.bodyLanguageDescription,
      })),
    [paginatedEntries]
  );

  const desktopColumns = useMemo<InfoTableColumn<BodyLanguageRow>[]>(
    () => [
      {
        header: t(
          "workflows.observation.sections.1.1.table.headers.timestamp",
          "Timestamp"
        ),
        accessor: "timestamp",
        className: "min-w-[120px] w-[15%]",
        cellClassName: "align-top whitespace-nowrap text-gray-200",
      },
      {
        header: t(
          "workflows.observation.sections.1.1.table.headers.facialExpression",
          "Facial Expression"
        ),
        accessor: {
          title: "facialExpressionTitle",
          description: "facialExpressionDescription",
        },
        className: "w-[35%]",
        cellClassName: "align-top",
        render: (_, row) => (
          <div>
            <div className="text-white font-medium capitalize">
              {row.facialExpressionTitle}
            </div>
            {row.facialExpressionDescription && (
              <div className="text-gray-400 text-sm mt-1">
                {row.facialExpressionDescription}
              </div>
            )}
          </div>
        ),
      },
      {
        header: t(
          "workflows.observation.sections.1.1.table.headers.bodyLanguage",
          "Body Language"
        ),
        accessor: {
          title: "bodyLanguageTitle",
          description: "bodyLanguageDescription",
        },
        className: "w-[35%]",
        cellClassName: "align-top",
        render: (_, row) => (
          <div>
            <div className="text-white font-medium capitalize">
              {row.bodyLanguageTitle}
            </div>
            {row.bodyLanguageDescription && (
              <div className="text-gray-400 text-sm mt-1">
                {row.bodyLanguageDescription}
              </div>
            )}
          </div>
        ),
      },
    ],
    [t]
  );

  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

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

      <div className="hidden md:block">
        <div className="border border-white/20 rounded-2xl p-4 md:p-6 bg-white/5">
          {isLoading ? (
            <div className="py-6 text-center text-gray-400 text-sm italic">
              {t("common.loading", "Loading...")}
            </div>
          ) : error ? (
            <div className="py-6 text-center text-red-400 text-sm">
              {(error as Error).message ||
                t(
                  "workflows.observation.sections.1.1.error",
                  "Failed to load behavior data"
                )}
            </div>
          ) : totalItems === 0 ? (
            <div className="py-6 text-center text-gray-400 text-sm italic">
              {t(
                "workflows.observation.sections.1.1.empty",
                "No behavior data available"
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <InfoTable
                columns={desktopColumns}
                data={desktopRows}
                rowKey={(row) => row.id}
                className="bg-white/5 border-white/10"
              />
              {showPagination && (
                <div className="flex items-center justify-between text-sm text-gray-300">
                  <button
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={!canGoPrev}
                    className={`px-4 py-2 rounded-md transition ${
                      !canGoPrev
                        ? "text-gray-500 cursor-not-allowed"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {t("common.previous", "Previous")}
                  </button>
                  <span>
                    {t("common.pageOf", "Page {{current}} of {{total}}", {
                      current: currentPage,
                      total: totalPages,
                    })}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((page) => Math.min(totalPages, page + 1))
                    }
                    disabled={!canGoNext}
                    className={`px-4 py-2 rounded-md transition ${
                      !canGoNext
                        ? "text-gray-500 cursor-not-allowed"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {t("common.next", "Next")}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="md:hidden mt-6">
        {isLoading ? (
          <div className="p-4 text-gray-400 italic">
            {t("common.loading", "Loading...")}
          </div>
        ) : error ? (
          <div className="p-4 text-red-400">
            {(error as Error).message ||
              t(
                "workflows.observation.sections.1.1.error",
                "Failed to load behavior data"
              )}
          </div>
        ) : totalItems === 0 ? (
          <div className="p-4 text-gray-400 italic">
            {t(
              "workflows.observation.sections.1.1.empty",
              "No behavior data available"
            )}
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-4">
              {paginatedEntries.map((entry) => {
                const confidenceColor =
                  entry.confidencePercentage >= 80
                    ? "text-green-400"
                    : entry.confidencePercentage >= 60
                    ? "text-yellow-400"
                    : "text-red-400";

                return (
                  <div
                    key={entry.id}
                    className="border border-white/10 rounded-lg p-4 bg-white/5"
                  >
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-gray-400">
                        {t(
                          "workflows.observation.sections.1.1.card.timestamp",
                          "Time:"
                        )}
                      </div>
                      <div className="text-white">{entry.timestampLabel}</div>

                      <div className="text-gray-400">
                        {t(
                          "workflows.observation.sections.1.1.table.headers.bodyLanguage",
                          "Body Language"
                        )}
                      </div>
                      <div className="text-white capitalize">
                        {entry.bodyLanguageTitle}
                      </div>
                      {entry.bodyLanguageDescription && (
                        <div className="text-gray-400 col-span-2 text-xs">
                          {entry.bodyLanguageDescription}
                        </div>
                      )}

                      <div className="text-gray-400">
                        {t(
                          "workflows.observation.sections.1.1.card.confidence",
                          "Confidence:"
                        )}
                      </div>
                      <div className={`${confidenceColor} font-mono`}>
                        {entry.confidencePercentage}%
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10">
                      <div className="text-gray-400 text-sm mb-1">
                        {t(
                          "workflows.observation.sections.1.1.table.headers.facialExpression",
                          "Facial Expression"
                        )}
                      </div>
                      <div className="text-white capitalize">
                        {entry.facialExpressionTitle}
                      </div>
                      {entry.facialExpressionDescription && (
                        <div className="text-gray-400 text-xs">
                          {entry.facialExpressionDescription}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {showPagination && (
              <div className="flex justify-between items-center mt-4 text-sm text-gray-300">
                <button
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  disabled={!canGoPrev}
                  className={`px-4 py-2 rounded-md transition ${
                    !canGoPrev
                      ? "text-gray-500 cursor-not-allowed"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {t("common.previous", "Previous")}
                </button>
                <span>
                  {t("common.pageOf", "Page {{current}} of {{total}}", {
                    current: currentPage,
                    total: totalPages,
                  })}
                </span>
                <button
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                  disabled={!canGoNext}
                  className={`px-4 py-2 rounded-md transition ${
                    !canGoNext
                      ? "text-gray-500 cursor-not-allowed"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {t("common.next", "Next")}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
