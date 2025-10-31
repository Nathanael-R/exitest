import React, { useMemo } from "react";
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
import InfoTable from "@/components/ui/info-table";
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

  const needsRows = useMemo(() => {
    const d = needsQuery.data;
    if (!d) return [];
    const max = Math.max(
      d.needs?.length || 0,
      d.objections?.length || 0,
      d.ideas?.length || 0
    );
    return Array.from({ length: max }).map((_, i) => ({
      needs: d.needs?.[i] || "",
      objections: d.objections?.[i] || "",
      ideas: d.ideas?.[i] || "",
    }));
  }, [needsQuery.data]);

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
                {/* Use InfoTable which handles desktop table and responsive mobile view */}
                <InfoTable
                  className="bg-transparent"
                  rowKey={(r, i) => i}
                  columns={[
                    {
                      header: t(
                        "conversation.detail.needs.table.needs",
                        "Needs"
                      ),
                      accessor: "needs",
                    },
                    {
                      header: t(
                        "conversation.detail.needs.table.objections",
                        "Objections"
                      ),
                      accessor: "objections",
                    },
                    {
                      header: t(
                        "conversation.detail.needs.table.ideas",
                        "Ideas"
                      ),
                      accessor: "ideas",
                    },
                  ]}
                  data={needsRows}
                />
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
