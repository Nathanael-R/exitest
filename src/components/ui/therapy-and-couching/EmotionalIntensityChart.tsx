import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEmotionalIntensity } from "@/data/hooks/useTherapy";
import {
  Loader,
  RefreshCcw
} from "lucide-react";
import { Trans, useTranslation } from "react-i18next";

import type {
  EmotionalIntensityCluster,
  EmotionalState,
} from "@/data/fetchers/therapy-fetchers";
import { Button } from "../button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { TherapyStateCard } from "./TherapyStateCard";

interface EmotionalIntensityChartProps {
  conversationId: string;
}

const COLORS = [
  { stroke: "#EF4444", fill: "#EF4444" }, // Red
  { stroke: "#3B82F6", fill: "#3B82F6" }, // Blue
  { stroke: "#10B981", fill: "#10B981" }, // Green
];

export function EmotionalIntensityChart({
  conversationId,
}: EmotionalIntensityChartProps) {
  const { t } = useTranslation();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useEmotionalIntensity(conversationId);

  const topicClusters = data?.[0]?.topicClusters ?? [];
  const recommendation = data?.[0]?.recommendation ?? "";
  const errorMessage = isError
    ? error instanceof Error
      ? error.message
      : t("common.error")
    : null;
  const isRetrying = !isLoading && isFetching;
  const actionIcon = isRetrying ? (
    <Loader className="h-4 w-4 animate-spin" aria-hidden="true" />
  ) : (
    <RefreshCcw className="h-4 w-4" aria-hidden="true" />
  );
  const retryLabel = isRetrying
    ? t("common.retrying", "Retrying...")
    : t("common.retry", "Try again");
  const refreshLabel = isRetrying
    ? t("common.refreshing", "Refreshing...")
    : t("common.refresh", "Refresh data");
  const titleText = `7.5 – ${t("workflows.therapy.sections.sixth.title")}`;

  // Transform data for emotion display
  const getEmotionData = (topic: EmotionalIntensityCluster) => {
    // Map tags to translation keys
    const getLabel = (tag: string) => {
      const keyMap: Record<string, string> = {
        sad: "sad",
        sad_disappointed: "disappointed", // Mapping combined tag to disappointed for now
        excited: "excited",
        confused: "confused",
        disappointed: "disappointed",
        scared: "scared",
        focused_thinking: "focused_thinking",
        calm_neutral: "calm_neutral",
      };
      const key = keyMap[tag] || tag;
      return t(`workflows.therapy.sections.sixth.emotions.${key}`, key);
    };

    // Combine all state arrays
    const allStates = [
      ...(topic.emotionalStates || []),
      ...(topic.cognitiveStates || []),
      ...(topic.cognitiveAffectiveStates || []),
      ...(topic.stressFatigueStates || []),
      ...(topic.expressionControlStates || []),
    ];

    return allStates.map((state: EmotionalState) => ({
      emotion: getLabel(state.tag),
      value: state.value,
    }));
  };

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.sixth.loadingMessage",
          "Mapping emotional intensity clusters."
        )}
        details={t(
          "workflows.therapy.sections.sixth.loadingDetails",
          "We’re stitching together each topic’s emotional profile."
        )}
      />
    );
  }

  if (isError) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.sixth.errorTitle",
          "We couldn’t load the emotional intensity map"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.sixth.errorBody",
                "The emotional intensity service paused unexpectedly. Try again to rebuild the radar."
              )}
            </span>
            {errorMessage ? (
              <span className="mt-3 block rounded-md bg-red-950/30 px-3 py-2 text-xs text-red-100/80">
                {errorMessage}
              </span>
            ) : null}
          </>
        }
        actionLabel={retryLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  if (topicClusters.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.sixth.emptyState",
          "We didn’t detect any topic clusters for this session."
        )}
        details={t(
          "workflows.therapy.sections.sixth.emptyAction",
          "Refresh or rerun analysis to populate the radar chart."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">
          7.5 – {t("workflows.therapy.sections.sixth.title")}
        </CardTitle>
        <CardDescription className="text-white/80">
          {t("admin.xtm.selection.sections.7.5.description")}
        </CardDescription>
      </CardHeader>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            className="w-fit bg-transparent text-white ml-5"
            variant="outline"
          >
            {t("student.moreInfo", "More Info")}
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-zinc-950 text-white border-white/10 max-w-2xl max-h-[85vh] overflow-y-auto p-0 gap-0 overflow-hidden">
          <div className="p-6 border-b border-white/10 bg-white/5 backdrop-blur-xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold text-white flex items-center gap-2">
                {t("workflows.therapy.sections.sixth.dialog.title")}
              </DialogTitle>
              <DialogDescription className="text-zinc-400 text-sm mt-2 leading-relaxed">
                <Trans
                  i18nKey="workflows.therapy.sections.sixth.dialog.description"
                  values={{ text: '"Multiplier Rule"' }}
                  components={{
                    highlight: <span className="text-white font-medium" />,
                  }}
                />
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-6 space-y-4 bg-zinc-950/50">
            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 px-1">
              {t("workflows.therapy.sections.sixth.dialog.zones.title")}
            </h4>

            <div className="group relative overflow-hidden rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-all hover:bg-emerald-500/10 hover:border-emerald-500/30">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-lg">
                    {t(
                      "workflows.therapy.sections.sixth.dialog.zones.low.title"
                    )}
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-300 border border-emerald-500/20">
                    0% - 40%
                  </span>
                </div>
                <p className="font-semibold text-emerald-100 text-sm">
                  {t(
                    "workflows.therapy.sections.sixth.dialog.zones.low.presence"
                  )}
                </p>
                <p className="text-sm text-emerald-200/70 leading-relaxed">
                  {t(
                    "workflows.therapy.sections.sixth.dialog.zones.low.description"
                  )}
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 transition-all hover:bg-amber-500/10 hover:border-amber-500/30">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h5 className="font-bold text-lg">
                    {t(
                      "workflows.therapy.sections.sixth.dialog.zones.medium.title"
                    )}
                  </h5>
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-300 border border-amber-500/20">
                    41% - 70%
                  </span>
                </div>
                <p className="text-sm font-semibold text-amber-100">
                  {t(
                    "workflows.therapy.sections.sixth.dialog.zones.medium.presence"
                  )}
                </p>
                <p className="text-sm text-amber-200/70 leading-relaxed">
                  {t(
                    "workflows.therapy.sections.sixth.dialog.zones.medium.description"
                  )}
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 transition-all hover:bg-rose-500/10 hover:border-rose-500/30 space-y-1">
              <div className="flex items-center gap-3">
                <h5 className="text-lg font-bold">
                  {t(
                    "workflows.therapy.sections.sixth.dialog.zones.high.title"
                  )}
                </h5>
                <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-medium text-rose-300 border border-rose-500/20 shadow-[0_0_10px_-3px_rgba(244,63,94,0.3)]">
                  71% - 100%
                </span>
              </div>
              <p className="font-semibold text-rose-100 text-sm">
                {t(
                  "workflows.therapy.sections.sixth.dialog.zones.high.presence"
                )}
              </p>
              <p className="text-sm text-rose-200/70 leading-relaxed">
                {t(
                  "workflows.therapy.sections.sixth.dialog.zones.high.description"
                )}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-6">
          {topicClusters.map((topic, index) => {
            const emotions = getEmotionData(topic).sort(
              (a, b) => b.value - a.value
            );
            const top3 = emotions.slice(0, 3);
            const dominant = top3[0];
            const others = top3.slice(1);
            const topicColor = COLORS[index % COLORS.length].fill;

            return (
              <div
                className="flex-1 flex flex-col justify-center bg-black/50 rounded-xl p-6 border border-white/10 transition-all duration-300"
                style={{
                  boxShadow: `0 0 20px -5px ${topicColor}80`,
                  borderColor: `${topicColor}70`,
                }}
              >
                <div className="text-center mb-6">
                  <div className="flex">
                    <h3 className="text-lg font-medium text-white">
                      {t("workflows.therapy.sections.sixth.topic")} {index + 1}:{" "}
                    </h3>
                    <p className="text-white first-letter:uppercase">
                      {topic.topic}
                    </p>
                  </div>
                  <div className="">
                    <div className="text-sm text-white/60 tracking-wider mb-1">
                      {t("workflows.therapy.sections.sixth.dominant")}
                    </div>
                    <div
                      className="text-3xl font-bold mb-1"
                      style={{
                        color: topicColor,
                        textShadow: `0 0 15px ${topicColor}50`,
                      }}
                    >
                      {dominant.emotion}
                    </div>
                  </div>
                  <div
                    className="text-5xl font-black"
                    style={{
                      color: topicColor,
                      textShadow: `0 0 30px ${topicColor}, 0 0 5px ${topicColor}`,
                    }}
                  >
                    {dominant.value}%
                  </div>
                </div>

                {/* Secondary Emotions */}
                <div className="grid grid-cols-2 gap-4 mt-auto">
                  {others.map((emotion, i) => (
                    <div
                      key={i}
                      className="text-center p-3 bg-white/5 rounded-lg"
                    >
                      <div className="text-xs text-white/60 mb-1">
                        {emotion.emotion}
                      </div>
                      <div className="text-xl font-bold text-white">
                        {emotion.value}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {recommendation && (
          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <h4 className="text-sm font-medium text-blue-400 mb-2">
              {t(
                "workflows.therapy.sections.sixth.recommendationTitle",
                "Recommendation"
              )}
            </h4>
            <p className="text-sm text-gray-300">{recommendation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
