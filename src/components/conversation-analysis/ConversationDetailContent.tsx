import React from "react";
import { useTranslation } from "react-i18next";
import { ProtocolTable } from "./protocol-table";
import { EmotionalHighlightsChart } from "../chart/emotional-highlights-chart";
import {
  useNeedsObjectionsIdeas,
  useEmotionalHighlights,
  useProtocolData,
  useFollowUpRecommendations,
} from "@/data/hooks/useConversationAnalysis";
import { Card, CardContent } from "../ui/card";
import { VideoComp } from "../video-comp";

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

export function ConversationDetailContent({
  selectedSections,
  conversationId,
}: ConversationDetailContentProps) {
  const { t } = useTranslation();
  const needsQuery = useNeedsObjectionsIdeas(
    conversationId,
    selectedSections.includes("2.3")
  );
  const {
    data: emotionalData,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useEmotionalHighlights(conversationId, selectedSections.includes("2.2"));
  const protocolQuery = useProtocolData(
    conversationId,
    selectedSections.includes("2.5")
  );
  const followUpQuery = useFollowUpRecommendations(
    conversationId,
    selectedSections.includes("2.4")
  );

  return (
    <div className="space-y-4 md:space-y-6 w-full">
      <Card className="bg-transparent border border-gray-700/40 overflow-hidden">
        <CardContent className="p-0">
          {conversationId && <VideoComp conversationId={conversationId} />}
        </CardContent>
      </Card>
      <div className="flex-1 space-y-6 w-full max-w-full">
        {selectedSections.includes("2.2") && (
          <div className="w-full border border-white/20 p-4 sm:p-5 md:p-6 rounded-2xl backdrop-blur-md bg-white/5">
            <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
              {t(
                "conversation.detail.emotional.title",
                "2.2 Emotional highlights and shifts"
              )}
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-5 md:mb-6">
              {t(
                "conversation.detail.emotional.desc",
                "Tracks emotion changes to pinpoint key engagement moments."
              )}
            </p>
            {isLoading && (
              <div className="flex items-center justify-center h-32 md:h-40">
                <div className="animate-spin rounded-full h-6 w-6 md:h-8 md:w-8 border-b-2 border-green-400"></div>
              </div>
            )}
            {isError && (
              <div className="text-sm md:text-base text-red-400 p-3 md:p-4 bg-red-900/20 rounded-lg">
                {t(
                  "conversation.detail.emotional.error",
                  "Error loading emotional highlights"
                )}
                : {error.message}
              </div>
            )}
            {emotionalData && (
              <div className="">
                <EmotionalHighlightsChart data={emotionalData.output || []} />
              </div>
            )}
            {isSuccess && !emotionalData && (
              <div className="text-sm md:text-base text-gray-400 p-3 md:p-4 bg-gray-900/20 rounded-lg">
                {t(
                  "conversation.detail.emotional.noData",
                  "No emotional highlights data available"
                )}
              </div>
            )}
          </div>
        )}

        {/* Section 2.3: Extraction of needs, objections, ideas */}
        {selectedSections.includes("2.3") && (
          <div className="w-full border border-white/20 p-4 md:p-6 rounded-2xl backdrop-blur-md bg-white/10">
            <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
              {t(
                "conversation.detail.needs.title",
                "2.3 Extraction of needs, objections, ideas"
              )}
            </h2>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-5 md:mb-6">
              {t(
                "conversation.detail.needs.desc",
                "Categorizes and prioritizes key points from the conversation."
              )}
            </p>
            {needsQuery.isLoading && (
              <div className="text-gray-400">
                {t("conversation.detail.needs.loading", "Loading data...")}
              </div>
            )}
            {needsQuery.isError && (
              <div className="text-red-400">
                {t("conversation.detail.needs.error", "Error loading data")}:{" "}
                {(needsQuery.error as Error).message}
              </div>
            )}
            {needsQuery.isSuccess && needsQuery.data && (
              <div className="border border-white/20 rounded-2xl overflow-hidden">
                {/* Desktop Table (hidden on mobile) */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className=" border-b border-white/20">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-medium">
                          {t("conversation.detail.needs.table.needs", "Needs")}
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium ">
                          {t(
                            "conversation.detail.needs.table.objections",
                            "Objections"
                          )}
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-medium ">
                          {t("conversation.detail.needs.table.ideas", "Ideas")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {Array.from({
                        length: Math.max(
                          needsQuery.data?.needs?.length || 0,
                          needsQuery.data?.objections?.length || 0,
                          needsQuery.data?.ideas?.length || 0
                        ),
                      }).map((_, i) => (
                        <tr key={`desktop-${i}`} className="hover:bg-white/5">
                          <td className="px-6 py-3 text-sm text-gray-300">
                            {needsQuery.data?.needs?.[i] || ""}
                          </td>
                          <td className="px-6 py-3 text-sm text-gray-300">
                            {needsQuery.data?.objections?.[i] || ""}
                          </td>
                          <td className="px-6 py-3 text-sm text-gray-300">
                            {needsQuery.data?.ideas?.[i] || ""}
                          </td>
                        </tr>
                      ))}
                      {needsQuery.data?.needs?.length === 0 &&
                        needsQuery.data?.objections?.length === 0 &&
                        needsQuery.data?.ideas?.length === 0 && (
                          <tr>
                            <td
                              colSpan={3}
                              className="px-6 py-4 text-center text-gray-500"
                            >
                              {t(
                                "conversation.detail.needs.noData",
                                "No data available"
                              )}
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
                        {t("conversation.detail.needs.mobile.needs", "Needs")}
                      </h3>
                    </div>
                    <div className="pl-11 space-y-2">
                      {needsQuery.data?.needs?.length > 0 ? (
                        needsQuery.data.needs.map((item, i) => (
                          <div
                            key={`mobile-need-${i}`}
                            className="text-gray-300 text-sm"
                          >
                            {item}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">
                          {t(
                            "conversation.detail.needs.mobile.noNeeds",
                            "No needs identified"
                          )}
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
                        {t(
                          "conversation.detail.needs.mobile.objections",
                          "Objections"
                        )}
                      </h3>
                    </div>
                    <div className="pl-11 space-y-2">
                      {needsQuery.data?.objections?.length > 0 ? (
                        needsQuery.data.objections.map((item, i) => (
                          <div
                            key={`mobile-objection-${i}`}
                            className="text-gray-300 text-sm"
                          >
                            {item}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">
                          {t(
                            "conversation.detail.needs.mobile.noObjections",
                            "No objections identified"
                          )}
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
                        {t("conversation.detail.needs.mobile.ideas", "Ideas")}
                      </h3>
                    </div>
                    <div className="pl-11 space-y-2">
                      {needsQuery.data?.ideas?.length > 0 ? (
                        needsQuery.data.ideas.map((item, i) => (
                          <div
                            key={`mobile-idea-${i}`}
                            className="text-gray-300 text-sm"
                          >
                            {item}
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm">
                          {t(
                            "conversation.detail.needs.mobile.noIdeas",
                            "No ideas identified"
                          )}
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
              {t(
                "conversation.detail.followup.title",
                "2.4 Follow-up Recommendations"
              )}
            </h2>
            {followUpQuery.isLoading && (
              <div className="text-gray-400">
                {t(
                  "conversation.detail.followup.loading",
                  "Loading follow-up recommendations..."
                )}
              </div>
            )}
            {followUpQuery.isError && (
              <div className="text-red-400">
                {t(
                  "conversation.detail.followup.error",
                  "Error loading follow-up recommendations"
                )}
                : {(followUpQuery.error as Error).message}
              </div>
            )}
            {followUpQuery.isSuccess && followUpQuery.data && (
              <div className="space-y-6">
                <div className="bg-gray-900/50 p-6 rounded-xl space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">
                      {t(
                        "conversation.detail.followup.finalSentiment",
                        "Final Sentiment"
                      )}
                    </h3>
                    <p className="text-white">
                      {followUpQuery.data.finalSentiment}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">
                      {t(
                        "conversation.detail.followup.bodyLanguage",
                        "Body Language Summary"
                      )}
                    </h3>
                    <p className="text-white">
                      {followUpQuery.data.bodyLanguageSummary}
                    </p>
                  </div>
                </div>
                <div className="bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <h3 className="text-sm font-medium text-blue-300 mb-2">
                    {t(
                      "conversation.detail.followup.recommendedAction",
                      "Recommended Action"
                    )}
                  </h3>
                  <p className="text-blue-100">{followUpQuery.data.action}</p>
                </div>
                <div className="bg-purple-900/20 border-l-4 border-purple-500 p-6 rounded-r-lg">
                  <h3 className="text-sm font-medium text-purple-300 mb-2">
                    {t(
                      "conversation.detail.followup.detailedRecommendation",
                      "Detailed Recommendation"
                    )}
                  </h3>
                  <p className="text-purple-100">
                    {followUpQuery.data.recommendation}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {selectedSections.includes("2.5") && (
          <div className="space-y-4 backdrop-blur-md bg-white/10">
            {protocolQuery.isLoading && (
              <div className="text-gray-400">
                {t(
                  "conversation.detail.protocol.loading",
                  "Loading protocol data..."
                )}
              </div>
            )}
            {protocolQuery.isError && (
              <div className="text-red-400">
                {t(
                  "conversation.detail.protocol.error",
                  "Error loading protocol data"
                )}
                : {(protocolQuery.error as Error).message}
              </div>
            )}
            {protocolQuery.isSuccess && protocolQuery.data?.output && (
              <ProtocolTable data={protocolQuery.data.output} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
