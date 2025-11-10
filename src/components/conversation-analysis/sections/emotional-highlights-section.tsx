import { useEmotionalHighlights } from "@/data/hooks/useConversationAnalysis";
import { useTranslation } from "react-i18next";
import { EmotionalHighlightsChart } from "../../chart/emotional-highlights-chart";

interface EmotionalHighlightsSectionProps {
  conversationId?: string;
}

export function EmotionalHighlightsSection({
  conversationId,
}: EmotionalHighlightsSectionProps) {
  const { t } = useTranslation();
  const {
    data: emotionalData,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useEmotionalHighlights(conversationId);

  return (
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

      {!conversationId && (
        <div className="text-sm md:text-base text-gray-400 p-3 md:p-4 bg-gray-900/20 rounded-lg">
          {t(
            "conversation.detail.emotional.noConversation",
            "Select a conversation to view emotional highlights"
          )}
        </div>
      )}

      {conversationId && isLoading && (
        <div className="flex items-center justify-center h-32 md:h-40">
          <div className="animate-spin rounded-full h-6 w-6 md:h-8 md:w-8 border-b-2 border-green-400"></div>
        </div>
      )}

      {conversationId && isError && (
        <div className="text-sm md:text-base text-red-400 p-3 md:p-4 bg-red-900/20 rounded-lg">
          {t(
            "conversation.detail.emotional.error",
            "Error loading emotional highlights"
          )}
          : {error?.message}
        </div>
      )}

      {conversationId && emotionalData && (
        <div>
          <EmotionalHighlightsChart data={emotionalData.output || []} />
        </div>
      )}

      {conversationId && isSuccess && !emotionalData && (
        <div className="text-sm md:text-base text-gray-400 p-3 md:p-4 bg-gray-900/20 rounded-lg">
          {t(
            "conversation.detail.emotional.noData",
            "No emotional highlights data available"
          )}
        </div>
      )}
    </div>
  );
}
