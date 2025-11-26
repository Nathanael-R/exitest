import { useFollowUpRecommendations } from "@/data/hooks/useConversationAnalysis";
import { useTranslation } from "react-i18next";

interface FollowUpRecommendationsSectionProps {
  conversationId?: string;
  persona?: "coach" | "CEO" | "speaker" | "salesperson";
}

export function FollowUpRecommendationsSection({
  conversationId,
  persona,
}: FollowUpRecommendationsSectionProps) {
  const { t } = useTranslation();
  const followUpQuery = useFollowUpRecommendations(conversationId, persona);

  return (
    <div className="space-y-4 lg:col-span-12 border border-white/20 p-6 rounded-2xl backdrop-blur-md bg-white/10">
      <h2 className="text-xl font-semibold">
        {t(
          "conversation.detail.followup.title",
          "2.4 Follow-up Recommendations"
        )}
      </h2>
      <p>
        {t(
          "admin.xtm.selection.sections.2.4.description",
          "2.4 Follow-up Recommendations"
        )}
      </p>

      {!conversationId && (
        <div className="text-gray-400">
          {t(
            "conversation.detail.followup.noConversation",
            "Select a conversation to review follow-up recommendations."
          )}
        </div>
      )}

      {conversationId && followUpQuery.isLoading && (
        <div className="text-gray-400">
          {t(
            "conversation.detail.followup.loading",
            "Loading follow-up recommendations..."
          )}
        </div>
      )}

      {conversationId && followUpQuery.isError && (
        <div className="text-red-400">
          {t(
            "conversation.detail.followup.error",
            "Error loading follow-up recommendations"
          )}
          : {(followUpQuery.error as Error)?.message}
        </div>
      )}

      {conversationId && followUpQuery.isSuccess && followUpQuery.data && (
        <div className="space-y-6">
          <div className="bg-gray-900/50 p-6 rounded-xl space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-1">
                {t(
                  "conversation.detail.followup.finalSentiment",
                  "Final Sentiment"
                )}
              </h3>
              <p className="text-white">{followUpQuery.data.overallDelivery}</p>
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
          <div className="bg-purple-900/20 border-l-4 border-purple-500 p-6 rounded-r-lg">
            <h3 className="text-sm font-medium text-purple-300 mb-2">
              {t(
                "conversation.detail.followup.detailedRecommendation",
                "Detailed Recommendation"
              )}
            </h3>
            <p className="text-purple-100">{followUpQuery.data.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
