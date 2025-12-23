import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { EmotionalHighlightTopic } from "@/data/fetchers/therapy-fetchers";
import { useEmotionalPatterns } from "@/data/hooks/useTherapy";
import { cn } from "@/lib/utils";
import { BookOpenText, Loader, RefreshCcw } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "../button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { MoreInfoButton } from "../more-info-button";
import { TherapyStateCard } from "./TherapyStateCard";

const isNegativePattern = (pattern: string): boolean => {
  const lowerPattern = pattern?.toLowerCase() || "";
  return (
    lowerPattern.includes("negative") ||
    lowerPattern.includes("negativo") ||
    lowerPattern.includes("négatif") ||
    lowerPattern.includes("negativ")
  );
};

// Helper to check if a pattern is positive (works across languages)
const isPositivePattern = (pattern: string): boolean => {
  const lowerPattern = pattern?.toLowerCase() || "";
  return (
    lowerPattern.includes("positive") ||
    lowerPattern.includes("positivo") ||
    lowerPattern.includes("positif") ||
    lowerPattern.includes("positiv")
  );
};

const parseTimeToSeconds = (timeStr: string): number => {
  if (!timeStr) return 0;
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

const getColorForEmotion = (emotion: string) => {
  const emotionToColor: Record<string, string> = {
    joy: "#F472B6",
    sadness: "#60A5FA",
    anger: "#F87171",
    fear: "#A78BFA",
    surprise: "#FBBF24",
    disgust: "#34D399",
    trust: "#2DD4BF",
    anticipation: "#FB923C",
    content: "#A3E635",
    "cognitive load": "#818CF8",
    "micro-stress": "#FB7185",
    calm: "#22D3EE",
  };

  const lowerEmotion = emotion.toLowerCase();
  return emotionToColor[lowerEmotion] || "#9CA3AF";
};

interface ChartDataPoint {
  seconds: number;
  timeLabel: string;
  [key: string]: number | string | any;
}

export function EmotionalPatternsChart({
  conversationId,
}: {
  conversationId: string;
}) {
  const {
    data: apiData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEmotionalPatterns(conversationId);
  const { t } = useTranslation();

  const data = apiData && apiData.length > 0 ? apiData : [];

  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(0);
  const [isSwapped, setIsSwapped] = useState<boolean>(false);
  const [tooltipData, setTooltipData] = useState<{
    data: ChartDataPoint;
    x: number;
    y: number;
  } | null>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);

  const topics = useMemo(() => {
    if (!data || !data[0] || !data[0].output || !data[0].output.topics)
      return [];
    return data[0].output.topics;
  }, [data]);

  const selectedTopic: EmotionalHighlightTopic | undefined =
    topics[selectedTopicIndex];

  const { chartData, foregroundColor, isPositiveDominant, ticks } =
    useMemo(() => {
      if (!selectedTopic)
        return {
          chartData: [],
          foregroundColor: "#9CA3AF",
          isPositiveDominant: true,
          ticks: [],
        };

      const drillDown = selectedTopic.visualization_metadata.drill_down;
      const dominance = selectedTopic.pattern_findings.dominance_pattern;
      const isPosDom = !isNegativePattern(dominance);
      const dominantPattern = isPosDom ? "positive" : "negative";
      const foregroundPattern = isSwapped
        ? isPosDom
          ? "negative"
          : "positive"
        : dominantPattern;

      const sortedItems = [...drillDown].sort(
        (a, b) =>
          parseTimeToSeconds(a.timestamp) - parseTimeToSeconds(b.timestamp)
      );

      const finalData = sortedItems.map((item, idx) => {
        const seconds = parseTimeToSeconds(item.timestamp);

        const itemPattern = item.pattern || "";
        let patternLower: "positive" | "negative";

        if (isPositivePattern(itemPattern)) {
          patternLower = "positive";
        } else if (isNegativePattern(itemPattern)) {
          patternLower = "negative";
        } else {
          // Default to the dominant pattern if unrecognized
          patternLower = isPosDom ? "positive" : "negative";
        }

        let intensity = Number(item.intensity);
        if (isNaN(intensity)) intensity = 0;
        if (intensity <= 1 && intensity > 0) intensity = intensity * 100;

        const isForeground = patternLower === foregroundPattern;

        return {
          seconds,
          timeLabel: item.timestamp,
          context: item.context,
          emotionName: item.emotion,
          pattern: patternLower,
          intensity,
          foreground: isForeground ? intensity : null,
          background: !isForeground ? intensity : null,
        };
      });

      if (finalData.length > 0 && finalData[0].seconds > 0) {
        finalData.unshift({
          seconds: 0,
          timeLabel: "00:00",
          intensity: 0,
          foreground: 0,
          background: 0,
          pattern: isPosDom ? "positive" : "negative",
          context: "Start of session",
          emotionName: "Start",
        });
      }
      const fgColor = foregroundPattern === "positive" ? "#10b981" : "#ef4444";

      // Generate ticks at 30s intervals
      const maxSeconds =
        finalData.length > 0 ? Math.max(...finalData.map((d) => d.seconds)) : 0;
      const ticksArray: number[] = [];
      for (let i = 0; i <= maxSeconds; i += 30) {
        ticksArray.push(i);
      }

      return {
        chartData: finalData,
        foregroundColor: fgColor,
        isPositiveDominant: isPosDom,
        ticks: ticksArray,
      };
    }, [selectedTopic, isSwapped]);

  const isRetrying = !isLoading && isFetching;
  const actionIcon = isRetrying ? (
    <Loader className="h-4 w-4 animate-spin" />
  ) : (
    <RefreshCcw className="h-4 w-4" />
  );

  if (isLoading) {
    return (
      <TherapyStateCard
        title={`7.2 – ${t("workflows.therapy.sections.second.title")}`}
        subtitle={t("workflows.therapy.sections.second.subtitle")}
        variant="loading"
        message="Analyzing emotional patterns..."
        details="Please wait while we process the conversation topics."
      />
    );
  }

  if (isError || !topics.length) {
    if (!data || data.length === 0) {
      return (
        <TherapyStateCard
          title={`7.2 – ${t("workflows.therapy.sections.second.title")}`}
          subtitle={t("workflows.therapy.sections.second.subtitle")}
          variant="error"
          message="Could not load emotional patterns."
          details="Try refreshing the data."
          actionLabel="Retry"
          actionIcon={actionIcon}
          onAction={() => refetch()}
        />
      );
    }
  }

  return (
    <Card className="rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden mb-8">
      <CardHeader className="border-b border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-light text-white tracking-wide flex items-center gap-2">
              7.2 – {t("workflows.therapy.sections.second.title")}
            </CardTitle>
            <p className="text-sm text-white/40 mt-1 font-light">
              {t("workflows.therapy.sections.second.subtitle")}
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <MoreInfoButton className="self-start" />
            </DialogTrigger>
            <DialogContent className="bg-zinc-950 text-white border-white/10 max-w-2xl max-h-[85vh] overflow-y-auto p-0 gap-0 overflow-hidden">
              <div className="p-6 border-b border-white/10 bg-white/5 backdrop-blur-xl">
                <DialogHeader>
                  <DialogTitle className="text-xl font-semibold text-white flex items-center gap-2">
                    <BookOpenText className="w-5 h-5" />
                    {t("workflows.therapy.sections.second.dialog.title")}
                  </DialogTitle>
                </DialogHeader>
              </div>

              <div className="p-6 space-y-6 bg-zinc-950/50">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                    <div className="w-1 h-4 bg-blue-400 rounded-full"></div>
                    {t("workflows.therapy.sections.second.dialog.topicTitle")}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed pl-3">
                    {t("workflows.therapy.sections.second.dialog.description")}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                      <div className="w-1 h-4 bg-purple-400 rounded-full"></div>
                      {t("workflows.therapy.sections.second.dialog.pattern")}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed pl-3">
                      {t(
                        "workflows.therapy.sections.second.dialog.patternDescription"
                      )}
                    </p>
                  </div>

                  <div className="space-y-3 mt-4">
                    <div className="group relative overflow-hidden rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-all hover:bg-emerald-500/10 hover:border-emerald-500/30">
                      <div className="space-y-1">
                        <div className="">
                          <span className="font-bold text-lg text-emerald-100">
                            {t(
                              "workflows.therapy.sections.second.dialog.patterns.recurring.title"
                            )}
                          </span>
                        </div>
                        <p className="text-sm text-emerald-200/70 leading-relaxed">
                          {t(
                            "workflows.therapy.sections.second.dialog.patterns.recurring.description"
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 transition-all hover:bg-amber-500/10 hover:border-amber-500/30">
                      <div className="space-y-1">
                        <div className="">
                          <span className="font-bold text-lg text-amber-100">
                            {t(
                              "workflows.therapy.sections.second.dialog.patterns.sporadic.title"
                            )}
                          </span>
                        </div>
                        <p className="text-sm text-amber-200/70 leading-relaxed">
                          {t(
                            "workflows.therapy.sections.second.dialog.patterns.sporadic.description"
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 transition-all hover:bg-blue-500/10 hover:border-blue-500/30">
                      <div className="space-y-1">
                        <div className="">
                          <span className="font-bold text-lg text-blue-100">
                            {t(
                              "workflows.therapy.sections.second.dialog.patterns.consistent.title"
                            )}
                          </span>
                        </div>
                        <p className="text-sm text-blue-200/70 leading-relaxed">
                          {t(
                            "workflows.therapy.sections.second.dialog.patterns.consistent.description"
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10">
                  <div className="rounded-lg bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 p-4">
                    <h4 className="text-sm font-semibold text-indigo-300 mb-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></div>
                      {t(
                        "workflows.therapy.sections.second.dialog.footer.title"
                      )}
                    </h4>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {t(
                        "workflows.therapy.sections.second.dialog.footer.description"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
          <div className="lg:col-span-4 border-r border-white/5">
            <div className="p-4 border-b border-white/5">
              <h3 className="font-semibold capitalize text-white/50">
                {t("workflows.therapy.sections.second.chart.topics")}
              </h3>
            </div>
            <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
              {topics.map((topic, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedTopicIndex(idx);
                    setIsSwapped(false);
                  }}
                  className={cn(
                    "group cursor-pointer p-4 border-b border-white/5 transition-all duration-300 hover:bg-white/5 relative overflow-hidden",
                    selectedTopicIndex === idx ? "bg-white/10" : ""
                  )}
                >
                  {selectedTopicIndex === idx && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  )}

                  <div className="flex justify-between items-start mb-2 pl-2">
                    <h4
                      className={cn(
                        "font-medium text-sm transition-colors",
                        selectedTopicIndex === idx
                          ? "text-white"
                          : "text-white/70 group-hover:text-white"
                      )}
                    >
                      {topic.topic_category}
                    </h4>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] px-1.5 py-1 border-white/10",
                        isPositivePattern(
                          topic.pattern_findings.dominance_pattern
                        )
                          ? "text-emerald-400 bg-emerald-400/10"
                          : isNegativePattern(
                              topic.pattern_findings.dominance_pattern
                            )
                          ? "text-rose-400 bg-rose-400/10"
                          : "text-amber-400 bg-amber-400/10"
                      )}
                    >
                      {topic.pattern_findings.dominance_pattern}
                    </Badge>
                  </div>

                  <div className="text-sm text-white/40 pl-2">
                    <p className="capitalize">
                      {topic.pattern_findings.top_specific_emotion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 p-6 flex flex-col">
            {selectedTopic && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1 flex items-center gap-2">
                      {selectedTopic.pattern_findings.pattern_name}
                    </h3>
                    <p className="text-sm text-white/50 max-w-md">
                      {selectedTopic.visualization_metadata.reason}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 p-1.5 rounded-lg border border-white/10 backdrop-blur-md shadow-lg">
                    <span className="text-xs font-medium text-white/60 pl-2">
                      {t("workflows.therapy.sections.second.chart.switch.view")}
                      :
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "text-xs transition-colors font-medium",
                          !isSwapped ? "text-white" : "text-white/40"
                        )}
                      >
                        {t(
                          "workflows.therapy.sections.second.chart.switch.dominant"
                        )}
                      </span>
                      <Switch
                        checked={isSwapped}
                        onCheckedChange={setIsSwapped}
                        className="data-[state=checked]:bg-blue-600 border border-white/10"
                      />
                      <span
                        className={cn(
                          "text-xs transition-colors font-medium",
                          isSwapped ? "text-white" : "text-white/40"
                        )}
                      >
                        {t(
                          "workflows.therapy.sections.second.chart.switch.recessive"
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-h-[350px] w-full relative z-10 overflow-x-auto custom-scrollbar">
                  <div style={{ minWidth: Math.max(600, ticks.length * 60) }}>
                    <ResponsiveContainer width="100%" height={350}>
                      <AreaChart
                        data={chartData}
                        margin={{ top: 20, right: 10, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <clipPath id="chart-clip">
                            <rect x="0" y="0" width="100%" height="100%" />
                          </clipPath>
                          <filter
                            id="glow"
                            x="-20%"
                            y="-20%"
                            width="140%"
                            height="140%"
                          >
                            <feGaussianBlur
                              stdDeviation="3"
                              result="coloredBlur"
                            />
                            <feMerge>
                              <feMergeNode in="coloredBlur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                          <linearGradient
                            id="grad-foreground"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor={foregroundColor}
                              stopOpacity={0.5}
                            />
                            <stop
                              offset="100%"
                              stopColor={foregroundColor}
                              stopOpacity={0.05}
                            />
                          </linearGradient>
                          <linearGradient
                            id="grad-background"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#6B7280"
                              stopOpacity={0.2}
                            />
                            <stop
                              offset="100%"
                              stopColor="#6B7280"
                              stopOpacity={0.02}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="rgba(255,255,255,0.03)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="seconds"
                          type="number"
                          domain={[0, "dataMax"]}
                          ticks={ticks}
                          tickFormatter={formatSecondsToTime}
                          stroke="rgba(255,255,255,0.1)"
                          tick={{
                            fill: "rgba(255,255,255,0.4)",
                            fontSize: 10,
                            fontFamily: "var(--font-sans)",
                          }}
                          tickMargin={15}
                          axisLine={false}
                          tickLine={false}
                          minTickGap={0}
                          label={{
                            value: t("xtm.time", "Time"),
                            position: "insideBottom",
                            offset: -10,
                            fill: "rgba(255,255,255,0.5)",
                            fontSize: 12,
                          }}
                        />
                        <YAxis
                          domain={[0, 100]}
                          stroke="rgba(255,255,255,0.1)"
                          tick={{
                            fill: "rgba(255,255,255,0.4)",
                            fontSize: 10,
                            fontFamily: "var(--font-sans)",
                          }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(v) => `${v}%`}
                          width={35}
                          label={{
                            value: t(
                              "workflows.therapy.sections.second.chart.switch.intensity",
                              "Intensity (%)"
                            ),
                            angle: -90,
                            position: "insideLeft",
                            fill: "rgba(255,255,255,0.5)",
                            fontSize: 12,
                            textAnchor: "middle",
                          }}
                        />
                        <Tooltip
                          wrapperStyle={{
                            zIndex: 20,
                            pointerEvents: "none",
                            position: "absolute",
                            visibility: "visible",
                            outline: "none",
                          }}
                          allowEscapeViewBox={{ x: true, y: true }}
                          offset={20}
                          cursor={{
                            stroke: "rgba(255,255,255,0.1)",
                            strokeWidth: 1,
                            strokeDasharray: "4 4",
                          }}
                          content={({ active, payload, coordinate }) => {
                            if (!active || !payload || !payload.length)
                              return null;

                            const fgPoint = payload.find(
                              (p) => p.dataKey === "foreground"
                            );

                            const data = fgPoint?.payload as ChartDataPoint;

                            if (!data || data.foreground === null) return null;

                            const intensityValue = Number(data.foreground);

                            const translatedPattern =
                              data.pattern === "positive"
                                ? t(
                                    "workflows.therapy.sections.second.chart.patterns.positive"
                                  )
                                : data.pattern === "negative"
                                ? t(
                                    "workflows.therapy.sections.second.chart.patterns.negative"
                                  )
                                : t(
                                    "workflows.therapy.sections.second.chart.patterns.neutral"
                                  );

                            return createPortal(
                              <div
                                className="fixed bg-black/95 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl max-w-2xl ring-1 ring-white/10"
                                style={{
                                  left: (coordinate?.x ?? 0) - 40,
                                  top: (coordinate?.y ?? 0) + 100,
                                  zIndex: 20,
                                  pointerEvents: "none",
                                }}
                              >
                                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                                  <span className="text-xs font-mono text-white/50 bg-white/5 px-2 py-0.5 rounded">
                                    {data.timeLabel}
                                  </span>
                                  <Badge
                                    variant="outline"
                                    className="text-[10px] h-5 border-white/10 text-white/60"
                                  >
                                    {translatedPattern}
                                  </Badge>
                                </div>

                                <div className="flex items-center gap-3 mb-4">
                                  <div
                                    className="w-3 h-3 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                                    style={{ backgroundColor: foregroundColor }}
                                  />
                                  <span className="text-lg font-medium text-white capitalize tracking-tight">
                                    {data.emotionName}
                                  </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-3">
                                  <div className="bg-white/5 rounded-lg p-2 border border-white/5">
                                    <span className="text-[10px] text-white/40 uppercase tracking-wider block mb-1">
                                      {t(
                                        "workflows.therapy.sections.second.chart.switch.intensity"
                                      )}
                                    </span>
                                    <span className="text-lg font-bold text-white">
                                      {Math.round(intensityValue)}%
                                    </span>
                                  </div>
                                </div>

                                <p className="text-xs text-white/70 italic leading-relaxed bg-white/5 p-2 rounded-lg border border-white/5">
                                  "{data.context}"
                                </p>
                              </div>,
                              document.body
                            );
                          }}
                        />

                        <Area
                          type="monotone"
                          dataKey="background"
                          stroke="#6B7280"
                          strokeWidth={1}
                          strokeDasharray="6 6"
                          fill="url(#grad-background)"
                          isAnimationActive={true}
                          connectNulls={true}
                          clipPath="url(#chart-clip)"
                          dot={{
                            r: 3,
                            fill: "#1f2937",
                            stroke: "#6B7280",
                            strokeWidth: 1.5,
                          }}
                          activeDot={{
                            r: 5,
                            fill: "#6B7280",
                            stroke: "#fff",
                            strokeWidth: 2,
                          }}
                        />

                        <Area
                          type="monotone"
                          dataKey="foreground"
                          stroke={foregroundColor}
                          strokeWidth={3}
                          fill="url(#grad-foreground)"
                          filter="url(#glow)"
                          isAnimationActive={true}
                          connectNulls={true}
                          clipPath="url(#chart-clip)"
                          dot={{
                            r: 4,
                            fill: "#000",
                            stroke: foregroundColor,
                            strokeWidth: 2,
                          }}
                          activeDot={{
                            r: 7,
                            fill: foregroundColor,
                            stroke: "#fff",
                            strokeWidth: 2,
                            strokeOpacity: 0.8,
                          }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
