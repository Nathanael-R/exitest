import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MoreInfoButton } from "@/components/ui/more-info-button";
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
    isRefetching,
    isError,
    error,
    isSuccess,
  } = useEmotionalHighlights(conversationId);

  return (
    <div className="w-full border border-white/20 p-4 sm:p-5 md:p-6 rounded-2xl backdrop-blur-md bg-white/5">
      <div className="flex justify-between items-center">
        <div className="">
          <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
            {t(
              "conversation.detail.emotional.title",
              "2.2 Emotional and Cognitive highlights and shifts"
            )}
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-5 md:mb-6">
            {t(
              "conversation.detail.emotional.desc",
              "Tracks emotion changes to pinpoint key engagement moments."
            )}
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <MoreInfoButton data-tour="more-info-button" />
          </DialogTrigger>
          <DialogContent className="bg-black text-white max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold text-white">
                {t(
                  "workflows.conversationAnalysis.sections.2.2.chart.dialog.title",
                  "Understanding Emotions"
                )}
              </DialogTitle>
              <DialogDescription className="text-gray-300 text-sm">
                {t(
                  "workflows.conversationAnalysis.sections.2.2.chart.dialog.description",
                  "We track your real-time Emotional Status and Cognitive Status during conversations."
                )}
              </DialogDescription>
              <p className="mt-2">
                {t(
                  "workflows.conversationAnalysis.sections.2.2.chart.dialog.text",
                  "These are divided into five categories"
                )}
              </p>
            </DialogHeader>
            <div className="space-y-6">
              <div className="">
                <div className="mb-2">
                  <p className="text-white">
                    {t(
                      "workflows.conversationAnalysis.sections.2.2.chart.dialog.emotionalStatusTitle.title",
                      "Emotional Status"
                    )}
                  </p>
                  <p className="text-sm text-gray-400">
                    {t(
                      "workflows.conversationAnalysis.sections.2.2.chart.dialog.emotionalStatusTitle.description",
                      "How you feel right now (what you feel in your gut, the mood)"
                    )}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      key: "mood",
                      className:
                        "bg-blue-500/10 border-blue-500/20 text-blue-200",
                      titleColor: "text-blue-400",
                    },
                    {
                      key: "stress",
                      className:
                        "bg-rose-500/10 border-rose-500/20 text-rose-200",
                      titleColor: "text-rose-400",
                    },
                  ].map((item, index) => {
                    const title = t(
                      `workflows.conversationAnalysis.sections.2.2.chart.filters.${item.key}.title`
                    );
                    const emotions = t(
                      `workflows.conversationAnalysis.sections.2.2.chart.filters.${item.key}.emotions`,
                      { returnObjects: true }
                    );
                    return (
                      <div
                        key={item.key}
                        className={`p-4 rounded-xl border ${item.className} transition-all hover:bg-opacity-20`}
                      >
                        <h4 className={`font-semibold mb-2 ${item.titleColor}`}>
                          {index + 1}. {title}
                        </h4>
                        <p className="text-sm leading-relaxed opacity-90">
                          {Array.isArray(emotions)
                            ? emotions.join(", ")
                            : String(emotions)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="">
                <div className="mb-2">
                  <p className="text-white">
                    {t(
                      "workflows.conversationAnalysis.sections.2.2.chart.dialog.cognitiveStatusTitle.title",
                      "Cognitive Status"
                    )}
                  </p>
                  <p className="text-sm text-gray-400">
                    {t(
                      "workflows.conversationAnalysis.sections.2.2.chart.dialog.cognitiveStatusTitle.description",
                      "What's happening in your head (thoughts, attention, inner struggles)"
                    )}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      key: "engagement",
                      className:
                        "bg-emerald-500/10 border-emerald-500/20 text-emerald-200",
                      titleColor: "text-emerald-400",
                    },
                    {
                      key: "tension",
                      className:
                        "bg-amber-500/10 border-amber-500/20 text-amber-200",
                      titleColor: "text-amber-400",
                    },
                    {
                      key: "control",
                      className:
                        "bg-purple-500/10 border-purple-500/20 text-purple-200",
                      titleColor: "text-purple-400",
                    },
                  ].map((item, index) => {
                    const title = t(
                      `workflows.conversationAnalysis.sections.2.2.chart.filters.${item.key}.title`
                    );
                    const emotions = t(
                      `workflows.conversationAnalysis.sections.2.2.chart.filters.${item.key}.emotions`,
                      { returnObjects: true }
                    );
                    return (
                      <div
                        key={item.key}
                        className={`p-4 rounded-xl border ${item.className} transition-all hover:bg-opacity-20`}
                      >
                        <h4 className={`font-semibold mb-2 ${item.titleColor}`}>
                          {index + 3}. {title}
                        </h4>
                        <p className="text-sm leading-relaxed opacity-90">
                          {Array.isArray(emotions)
                            ? emotions.join(", ")
                            : String(emotions)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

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
        <div className="relative">
          <EmotionalHighlightsChart data={emotionalData.output || []} />
          {isRefetching && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
            </div>
          )}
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
