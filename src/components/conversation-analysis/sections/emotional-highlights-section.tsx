import { useEmotionalHighlights } from "@/data/hooks/useConversationAnalysis";
import { useTranslation } from "react-i18next";
import { EmotionalHighlightsChart } from "../../chart/emotional-highlights-chart";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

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
      <div className="flex justify-between items-center">
        <div className="">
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
        </div>
        <div className="">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="border">
                {t("common.moreInfo", "More Info")}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-black text-white max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold text-white">
                  {t("emotions.infoDialog.title", "Understanding Emotions")}
                </DialogTitle>
                <DialogDescription className="text-gray-300 text-sm">
                  {t(
                    "emotions.infoDialog.subtitle",
                    "We track your real-time Emotional Status and Cognitive Status during conversations."
                  )}
                </DialogDescription>
                <p className="mt-2">These are divided into five categories</p>
              </DialogHeader>
              <div className="space-y-6">
                <div className="">
                  <div className="mb-2">
                    <p className="text-white">Emotional Status</p>
                    <p className="text-sm text-gray-400">
                      How you feel right now
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      {
                        category: "1. Mood",
                        emotions:
                          "Calm, relaxed, content, positive, negative, excited, frustrated, irritated, anxious, surprised, micro-surprise",
                        className:
                          "bg-blue-500/10 border-blue-500/20 text-blue-200",
                        titleColor: "text-blue-400",
                      },
                      {
                        category: "2. Stress & Energy",
                        emotions:
                          "Micro-stress, stress, high stress, fatigue, drowsy, tense",
                        className:
                          "bg-rose-500/10 border-rose-500/20 text-rose-200",
                        titleColor: "text-rose-400",
                      },
                    ].map((item) => (
                      <div
                        key={item.category}
                        className={`p-4 rounded-xl border ${item.className} transition-all hover:bg-opacity-20`}
                      >
                        <h4 className={`font-semibold mb-2 ${item.titleColor}`}>
                          {item.category}
                        </h4>
                        <p className="text-sm leading-relaxed opacity-90">
                          {item.emotions}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="">
                  <div className="mb-2">
                    <p className="text-white">Cognitive Status</p>
                    <p className="text-sm text-gray-400">What's happening in your head</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      {
                        category: "3. Engagement",
                        emotions:
                          "Focused, attentive, engaged, cognitive load, problem solving, evaluative thinking, reflective thinking, decision-making",
                        className:
                          "bg-emerald-500/10 border-emerald-500/20 text-emerald-200",
                        titleColor: "text-emerald-400",
                      },
                      {
                        category: "4. Tension & Conflict",
                        emotions:
                          "Confusion, overwhelmed, uncertain, curious, motivated, determined, hesitant, disengaged, bored",
                        className:
                          "bg-amber-500/10 border-amber-500/20 text-amber-200",
                        titleColor: "text-amber-400",
                      },
                      {
                        category: "5. Emotional Control",
                        emotions:
                          "Emotional suppression, micro-expression leakage",
                        className:
                          "bg-purple-500/10 border-purple-500/20 text-purple-200",
                        titleColor: "text-purple-400",
                      },
                    ].map((item) => (
                      <div
                        key={item.category}
                        className={`p-4 rounded-xl border ${item.className} transition-all hover:bg-opacity-20`}
                      >
                        <h4 className={`font-semibold mb-2 ${item.titleColor}`}>
                          {item.category}
                        </h4>
                        <p className="text-sm leading-relaxed opacity-90">
                          {item.emotions}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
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
