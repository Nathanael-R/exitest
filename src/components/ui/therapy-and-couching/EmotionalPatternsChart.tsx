import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEmotionalPatterns } from "@/data/hooks/useTherapy";
import { Loader, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useRef } from "react";
import { createPortal } from "react-dom";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TherapyStateCard } from "./TherapyStateCard";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";
import { Button } from "../button";

interface EmotionalMapItem {
  minute: string;
  emotion: string;
  intensity: number;
}

interface EmotionalPatternsChartProps {
  conversationId: string;
}

const extractEmotions = (
  emotionalMap: EmotionalMapItem[] | undefined | null
): string[] => {
  const emotions = new Set<string>();

  if (
    !emotionalMap ||
    !Array.isArray(emotionalMap) ||
    emotionalMap.length === 0
  ) {
    return [];
  }

  emotionalMap.forEach((item) => {
    if (item && item.emotion && typeof item.emotion === "string") {
      emotions.add(item.emotion.toLowerCase());
    }
  });

  return Array.from(emotions);
};

const getColorForEmotion = (emotion: string, index: number) => {
  const emotionToColor: Record<string, string> = {
    happy: "#FF4D6D",
    sad: "#4A9EFF",
    angry: "#00D084",
    surprised: "#FFD93D",
  };

  const lowerEmotion = emotion.toLowerCase();
  return (
    emotionToColor[lowerEmotion] ||
    [
      "#FF4D6D", 
      "#4A9EFF", 
      "#00D084", 
      "#FFD93D", 
      "#8B5CF6",
      "#EC4899",
      "#F97316",
      "#14B8A6",
    ][index % 8] ||
    "#6B7280"
  );
};

const parseTimeToSeconds = (timeStr: string): number => {
  const parts = timeStr.split(":").map(Number);
  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;
    return hours * 3600 + minutes * 60 + seconds;
  }
  if (parts.length === 2) {
    const [minutes, seconds] = parts;
    return minutes * 60 + seconds;
  }
  return 0;
};

const formatSecondsToTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
};

const prepareChartData = (emotionalMap: EmotionalMapItem[]) => {
  if (!emotionalMap?.length) return [];

  const dataWithSeconds = emotionalMap.map((item) => ({
    ...item,
    seconds: parseTimeToSeconds(item.minute),
    emotion: item.emotion.toLowerCase(),
    intensity: Math.round(item.intensity * 100),
  }));

  const emotions = [...new Set(dataWithSeconds.map((item) => item.emotion))];
  const timePoints = [
    ...new Set(dataWithSeconds.map((item) => item.seconds)),
  ].sort((a, b) => a - b);

  if (timePoints.length === 1) {
    timePoints.push(timePoints[0] + 5); 
  }
  type EmotionMap = Map<number, number>;
  const emotionMap = new Map<string, EmotionMap>();

  dataWithSeconds.forEach((item) => {
    if (!emotionMap.has(item.emotion)) {
      emotionMap.set(item.emotion, new Map());
    }
    const emotionSeconds = emotionMap.get(item.emotion);
    if (emotionSeconds) {
      emotionSeconds.set(item.seconds, item.intensity);
    }
  });

  const chartData = timePoints.map((seconds) => {
    const timeData: { [key: string]: number | string } = {
      time: formatSecondsToTime(seconds),
      seconds,
    };

    emotions.forEach((emotion) => {
      timeData[emotion] = 0;
    });

    emotions.forEach((emotion) => {
      const emotionData = emotionMap.get(emotion);
      if (emotionData) {
        if (emotionData.has(seconds)) {
          timeData[emotion] = emotionData.get(seconds) ?? 0;
        }
        else {
          const prevTimes = Array.from(emotionData.keys())
            .filter((t) => t <= seconds)
            .sort((a, b) => b - a);

          if (prevTimes.length > 0) {
            timeData[emotion] = emotionData.get(prevTimes[0]) || 0;
          }
        }
      }
    });

    return timeData;
  });

  if (chartData.length > 0) {
    const lastPoint = chartData[chartData.length - 1];
    const lastSeconds = lastPoint.seconds as number;

    const taperSeconds = Math.ceil((lastSeconds + 10) / 15) * 15;

    const taperPoint: { [key: string]: number | string } = {
      time: formatSecondsToTime(taperSeconds),
      seconds: taperSeconds,
    };

    emotions.forEach((emotion) => {
      taperPoint[emotion] = 0;
    });

    chartData.push(taperPoint);
  }

  return chartData;
};

export function EmotionalPatternsChart({
  conversationId,
}: EmotionalPatternsChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const { data, isLoading, isError, error, refetch, isFetching } =
    useEmotionalPatterns(conversationId);
  const { t } = useTranslation();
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
  const errorMessage = String((error as Error)?.message ?? t("common.error"));
  const titleText = `7.2 – ${t("workflows.therapy.sections.second.title")}`;
  const subtitleText = t("workflows.therapy.sections.second.subtitle");

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.second.loadingMessage",
          "Preparing the emotional pattern lines."
        )}
        details={t(
          "workflows.therapy.sections.second.loadingDetails",
          "We’re mapping each emotion across the session transcript."
        )}
      />
    );
  }

  if (isError) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.second.errorState.title",
          "We couldn't load the emotional patterns"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.second.errorBody",
                "Something interrupted the emotional pattern request. Please try again."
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

  const emotionalMap = Array.isArray(data?.[0]?.emotionalMap)
    ? (data?.[0]?.emotionalMap as EmotionalMapItem[])
    : undefined;

  if (!emotionalMap || emotionalMap.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.second.emptyState",
          "No emotional data is available for this session yet."
        )}
        details={t(
          "workflows.therapy.sections.second.emptyAction",
          "Refresh or rerun the simulation to capture emotional patterns."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  const emotions = extractEmotions(emotionalMap);
  const chartData = prepareChartData(emotionalMap);

  // Calculate max seconds for the timeline
  const maxSeconds =
    chartData.length > 0
      ? Math.max(...chartData.map((d) => d.seconds as number))
      : 0;

  // Generate ticks every 30 seconds
  const ticks = [];
  for (let i = 0; i <= maxSeconds + 30; i += 30) {
    ticks.push(i);
  }

  // If no emotions found after processing
  if (emotions.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.second.noEmotionData",
          "No valid emotion data was found in the session."
        )}
        details={t(
          "workflows.therapy.sections.second.noEmotionAction",
          "Once more emotion cues are detected, you’ll see them mapped here."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 mb-6">
      <CardHeader>
        <div className="">

        <CardTitle className="text-lg md:text-xl text-white">
          7.2 – {t("workflows.therapy.sections.second.title")}
        </CardTitle>
        <p className="text-sm text-gray-400">
          {t("workflows.therapy.sections.second.subtitle")}
        </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="border">
                      {t("student.moreInfo", "More Info")}
                    </Button>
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
        <div className="flex flex-wrap gap-4 text-sm mt-4">
          {emotions.map((emotion, index) => (
            <div key={emotion} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: getColorForEmotion(emotion, index),
                }}
              />
              <span className="text-white text-sm capitalize">
                {emotion.replace(/([a-z])([A-Z])/g, "$1 $").toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          {/* inner container gets a dynamic minWidth so chart can scroll horizontally on small screens */}
          <div
            ref={chartRef}
            className="h-80"
            style={{ minWidth: `${Math.max(600, ticks.length * 50)}px` }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="2 2"
                  stroke="rgba(255, 255, 255, 0.2)"
                  vertical={false}
                />
                <XAxis
                  dataKey="seconds"
                  type="number"
                  domain={[0, "dataMax"]}
                  ticks={ticks}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 12 }}
                  tickMargin={8}
                  minTickGap={0}
                  tickFormatter={formatSecondsToTime}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 12 }}
                  tickMargin={8}
                  domain={[0, 100]}
                  label={{
                    value: "Intensity (%)",
                    angle: -90,
                    position: "insideLeft",
                    style: {
                      textAnchor: "middle",
                      fill: "rgba(255, 255, 255, 0.6)",
                      fontSize: 12,
                    },
                    offset: -10,
                  }}
                />
                <Tooltip
                  cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1 }}
                  content={({ active, payload, label, coordinate }) => {
                    if (!active || !payload || !payload.length) return null;

                    const chartRect = chartRef.current?.getBoundingClientRect();
                    
                    // If we can't get the chart rect, fallback to inline rendering (though it might clip)
                    // But usually we can.
                    if (!chartRect) return null;

                    // Calculate position relative to viewport
                    // coordinate.x/y are relative to the chart container
                    const left = chartRect.left + (coordinate?.x || 0) + 20; // Offset a bit
                    const top = chartRect.top + (coordinate?.y || 0) - 10;

                    const activeEmotions = payload.filter((entry) => Number(entry.value) > 0);

                    if (activeEmotions.length === 0) return null;

                    return createPortal(
                      <div 
                        className="fixed z-50 pointer-events-none backdrop-blur-xl bg-black/80 border border-white/10 p-3 rounded-xl shadow-2xl min-w-[180px]"
                        style={{
                          left: `${left}px`,
                          top: `${top}px`,
                        }}
                      >
                        <p className="text-xs font-medium text-white/60 mb-3 uppercase tracking-wider border-b border-white/10 pb-2">
                          {t("xtm.time", "Time")}: {formatSecondsToTime(label)}
                        </p>
                        <div className="space-y-2">
                          {activeEmotions.map((entry, index) => (
                            <div
                              key={`item-${index}`}
                              className="flex items-center justify-between gap-4"
                            >
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-2 h-2 rounded-full"
                                  style={{ 
                                    backgroundColor: entry.color,
                                    boxShadow: `0 0 8px ${entry.color}80`
                                  }}
                                />
                                <span className="text-sm text-white font-medium capitalize">
                                  {entry.name}
                                </span>
                              </div>
                              <span className="text-sm font-bold text-white/90 tabular-nums">
                                {entry.value}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>,
                      document.body
                    );
                  }}
                />
                {emotions.map((emotion, index) => {
                  const color = getColorForEmotion(emotion, index);
                  return (
                    <Line
                      key={emotion}
                      type="monotone"
                      dataKey={emotion}
                      name={emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                      stroke={color}
                      strokeWidth={2.5}
                      dot={false}
                      activeDot={{
                        r: 4,
                        fill: color,
                        stroke: "#fff",
                        strokeWidth: 1.5,
                      }}
                      connectNulls={true}
                      isAnimationActive={true}
                      animationDuration={1500}
                      animationEasing="ease-out"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray=""
                      strokeDashoffset={0}
                      strokeOpacity={1}
                      strokeMiterlimit={4}
                    />
                  );
                })}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
