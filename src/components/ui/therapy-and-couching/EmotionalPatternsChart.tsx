import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEmotionalPatterns } from "@/data/hooks/useTherapy";
import { Loader, RefreshCcw, ArrowRightLeft, Info } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useRef, useState, useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts";
import { TherapyStateCard } from "./TherapyStateCard";
import { Button } from "../button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  EmotionalHighlightTopic,
  EmotionalHighlightDrillDown,
  EmotionalPatternsData,
} from "@/data/fetchers/therapy-fetchers";
import { cn } from "@/lib/utils";

// --- Helper Functions ---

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
    joy: "#F472B6", // Pink-400
    sadness: "#60A5FA", // Blue-400
    anger: "#F87171", // Red-400
    fear: "#A78BFA", // Purple-400
    surprise: "#FBBF24", // Amber-400
    disgust: "#34D399", // Emerald-400
    trust: "#2DD4BF", // Teal-400
    anticipation: "#FB923C", // Orange-400
    content: "#A3E635", // Lime-400
    "cognitive load": "#818CF8", // Indigo-400
    "micro-stress": "#FB7185", // Rose-400
    calm: "#22D3EE", // Cyan-400
  };

  const lowerEmotion = emotion.toLowerCase();
  return emotionToColor[lowerEmotion] || "#9CA3AF"; // Default gray
};

// const DUMMY_DATA: EmotionalPatternsData[] = [
//   {
//     conversationId: "dummy-id",
//     output: {
//       topics: [
//         {
//           topic_category: "EDUCATION & LEARNING",
//           stats: {
//             occurrence_count: 6,
//             positive_sum: 3.1,
//             negative_sum: 0.3,
//           },
//           pattern_findings: {
//             dominance_pattern: "Positive",
//             pattern_name: "Consistent Positive Engagement",
//             top_specific_emotion: "joy",
//             frequency_label: "High Frequency",
//           },
//           visualization_metadata: {
//             alert: false,
//             reason:
//               "Overall positive sentiment surrounding educational concepts.",
//             drill_down: [
//               {
//                 timestamp: "00:00:18",
//                 pattern: "positive",
//                 emotion: "joy",
//                 intensity: 0.8,
//                 context: "Finishing the book, which feels good.",
//               },
//               {
//                 timestamp: "00:00:33",
//                 pattern: "positive",
//                 emotion: "joy",
//                 intensity: 0.8,
//                 context: "Feeling good about the inspiration.",
//               },
//               {
//                 timestamp: "00:01:00",
//                 pattern: "positive",
//                 emotion: "joy",
//                 intensity: 0.9,
//                 context: "Describing integration of new technology.",
//               },
//               {
//                 timestamp: "00:01:40",
//                 pattern: "negative",
//                 emotion: "anger",
//                 intensity: 0.6,
//                 context: "Frustration about schools not adapting.",
//               },
//               {
//                 timestamp: "00:02:30",
//                 pattern: "positive",
//                 emotion: "content",
//                 intensity: 0.8,
//                 context: "Contentment while discussing the system.",
//               },
//             ],
//           },
//         },
//         {
//           topic_category: "STRATEGY & VISION",
//           stats: {
//             occurrence_count: 5,
//             positive_sum: 2.7,
//             negative_sum: 1.1,
//           },
//           pattern_findings: {
//             dominance_pattern: "Neutral",
//             pattern_name: "Strategic Tension",
//             top_specific_emotion: "cognitive load",
//             frequency_label: "Medium Frequency",
//           },
//           visualization_metadata: {
//             alert: false,
//             reason: "Mixed emotions around strategic planning.",
//             drill_down: [
//               {
//                 timestamp: "00:01:20",
//                 pattern: "negative",
//                 emotion: "micro-stress",
//                 intensity: 0.7,
//                 context: "Discussing the power of avatars.",
//               },
//               {
//                 timestamp: "00:01:30",
//                 pattern: "positive",
//                 emotion: "cognitive load",
//                 intensity: 0.8,
//                 context: "Thinking about potential.",
//               },
//               {
//                 timestamp: "00:01:50",
//                 pattern: "positive",
//                 emotion: "cognitive load",
//                 intensity: 0.8,
//                 context: "Contemplating future readiness.",
//               },
//               {
//                 timestamp: "00:03:10",
//                 pattern: "negative",
//                 emotion: "fear",
//                 intensity: 0.5,
//                 context: "Worrying about implementation risks.",
//               },
//             ],
//           },
//         },
//         {
//           topic_category: "TEAM DYNAMICS",
//           stats: {
//             occurrence_count: 4,
//             positive_sum: 0.5,
//             negative_sum: 3.2,
//           },
//           pattern_findings: {
//             dominance_pattern: "Negative",
//             pattern_name: "Conflict & Frustration",
//             top_specific_emotion: "anger",
//             frequency_label: "High Frequency",
//           },
//           visualization_metadata: {
//             alert: true,
//             reason: "Significant friction detected in team discussions.",
//             drill_down: [
//               {
//                 timestamp: "00:04:20",
//                 pattern: "negative",
//                 emotion: "anger",
//                 intensity: 0.9,
//                 context: "Disagreement over resource allocation.",
//               },
//               {
//                 timestamp: "00:04:45",
//                 pattern: "negative",
//                 emotion: "disgust",
//                 intensity: 0.7,
//                 context: "Reaction to proposed timeline changes.",
//               },
//               {
//                 timestamp: "00:05:10",
//                 pattern: "positive",
//                 emotion: "trust",
//                 intensity: 0.4,
//                 context: "Brief moment of agreement on goals.",
//               },
//               {
//                 timestamp: "00:05:30",
//                 pattern: "negative",
//                 emotion: "anger",
//                 intensity: 0.8,
//                 context: "Frustration with lack of communication.",
//               },
//             ],
//           },
//         },
//       ],
//     },
//   },
// ];

// Helper to infer pattern from emotion if missing
const EMOTION_PATTERN_MAP: Record<string, "positive" | "negative"> = {
  joy: "positive",
  trust: "positive",
  surprise: "positive", // Can be both, but often positive in this context
  content: "positive",
  excitement: "positive",
  relief: "positive",
  pride: "positive",
  amusement: "positive",
  satisfaction: "positive",
  happiness: "positive",
  enthusiasm: "positive",
  optimism: "positive",
  gratitude: "positive",
  love: "positive",

  anger: "negative",
  disgust: "negative",
  fear: "negative",
  sadness: "negative",
  anxiety: "negative",
  stress: "negative",
  frustration: "negative",
  confusion: "negative",
  boredom: "negative",
  disappointment: "negative",
  doubt: "negative",
  guilt: "negative",
  shame: "negative",
  envy: "negative",
  jealousy: "negative",
  "micro-stress": "negative",
  "cognitive load": "negative", // Often treated as negative/stressor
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

  // Use dummy data if API data is missing or empty for preview purposes
  const data = apiData && apiData.length > 0 ? apiData : [];

  // State
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(0);
  const [isSwapped, setIsSwapped] = useState<boolean>(false);

  // Derived Data
  const topics = useMemo(() => {
    if (!data || !data[0] || !data[0].output || !data[0].output.topics)
      return [];
    return data[0].output.topics;
  }, [data]);

  const selectedTopic: EmotionalHighlightTopic | undefined =
    topics[selectedTopicIndex];

  // Prepare Chart Data
  const { chartData, foregroundColor, isPositiveDominant } = useMemo(() => {
    if (!selectedTopic)
      return {
        chartData: [],
        foregroundColor: "#9CA3AF",
        isPositiveDominant: true,
      };

    const drillDown = selectedTopic.visualization_metadata.drill_down;
    const dominance = selectedTopic.pattern_findings.dominance_pattern;
    const isPosDom = dominance !== "Negative";

    // Determine which pattern is foreground vs background based on swap state
    const dominantPattern = isPosDom ? "positive" : "negative";
    const foregroundPattern = isSwapped
      ? isPosDom
        ? "negative"
        : "positive"
      : dominantPattern;

    // Sort items by time
    const sortedItems = [...drillDown].sort(
      (a, b) =>
        parseTimeToSeconds(a.timestamp) - parseTimeToSeconds(b.timestamp)
    );

    // Debug: log the first item to see what fields it has
    if (sortedItems.length > 0) {
      console.log("First raw drill_down item:", sortedItems[0]);
    }

    // Process each data point directly
    const finalData = sortedItems.map((item, idx) => {
      const seconds = parseTimeToSeconds(item.timestamp);

      // Infer pattern if missing
      let patternLower = item.pattern?.toLowerCase();
      if (
        !patternLower ||
        (patternLower !== "positive" && patternLower !== "negative")
      ) {
        const inferred = EMOTION_PATTERN_MAP[item.emotion.toLowerCase()];
        patternLower = inferred || (isPosDom ? "positive" : "negative"); // Fallback to dominance
      }

      // Handle intensity (0-1 vs 0-100)
      let intensity = Number(item.intensity);
      if (isNaN(intensity)) intensity = 0;
      if (intensity <= 1 && intensity > 0) intensity = intensity * 100;

      // Assign to foreground or background based on pattern match
      // Use null for non-matching patterns so they don't draw a flat line at 0
      const isForeground = patternLower === foregroundPattern;

      if (idx < 3) {
        console.log(`Item ${idx}:`, {
          emotion: item.emotion,
          pattern: patternLower,
          foregroundPattern,
          isForeground,
          intensity,
        });
      }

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

    console.log("Final Chart Data Points:", finalData);
    console.log(
      "Foreground Pattern:",
      foregroundPattern,
      "isSwapped:",
      isSwapped
    );

    // Determine Foreground Color - always use the dominant emotion color
    const topEmotion = selectedTopic.pattern_findings.top_specific_emotion;
    const fgColor = getColorForEmotion(topEmotion);

    return {
      chartData: finalData,
      foregroundColor: fgColor,
      isPositiveDominant: isPosDom,
    };
  }, [selectedTopic, isSwapped]);

  // Loading / Error States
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
    <Card className="rounded-3xl border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden mb-8 ring-1 ring-white/5">
      <CardHeader className="border-b border-white/5 pb-6 bg-gradient-to-r from-white/[0.02] to-transparent">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-light text-white tracking-wide flex items-center gap-2">
              7.2 – {t("workflows.therapy.sections.second.title")}
            </CardTitle>
            <p className="text-sm text-white/40 mt-1 font-light">
              {t("workflows.therapy.sections.second.subtitle")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Legend / Info could go here */}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
          {/* LEFT COLUMN: Topics Table */}
          <div className="lg:col-span-4 border-r border-white/5 bg-white/[0.02]">
            <div className="p-4 border-b border-white/5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50">
                Discussion Topics
              </h3>
            </div>
            <div className="overflow-y-auto max-h-[500px] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {topics.map((topic, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedTopicIndex(idx);
                    setIsSwapped(false); // Reset swap on topic change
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
                        "text-[10px] px-1.5 py-0 h-5 border-white/10 backdrop-blur-sm",
                        topic.pattern_findings.dominance_pattern === "Positive"
                          ? "text-emerald-400 bg-emerald-400/10 shadow-[0_0_10px_rgba(52,211,153,0.1)]"
                          : topic.pattern_findings.dominance_pattern ===
                            "Negative"
                          ? "text-rose-400 bg-rose-400/10 shadow-[0_0_10px_rgba(251,113,133,0.1)]"
                          : "text-amber-400 bg-amber-400/10 shadow-[0_0_10px_rgba(251,191,36,0.1)]"
                      )}
                    >
                      {topic.pattern_findings.dominance_pattern}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-white/40 pl-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <span>{topic.pattern_findings.top_specific_emotion}</span>
                    </div>
                    <span>•</span>
                    <span>{topic.stats.occurrence_count} interactions</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Chart */}
          <div className="lg:col-span-8 p-6 flex flex-col bg-gradient-to-br from-black/20 via-black/10 to-black/30 relative">
            {/* Subtle background glow */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${foregroundColor}20 0%, transparent 70%)`,
              }}
            />

            {selectedTopic && (
              <>
                {/* Chart Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative z-10">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1 flex items-center gap-2">
                      {selectedTopic.pattern_findings.pattern_name}
                    </h3>
                    <p className="text-sm text-white/50 max-w-md">
                      {selectedTopic.visualization_metadata.reason}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 bg-black/40 p-1.5 rounded-lg border border-white/10 backdrop-blur-md shadow-lg">
                    <span className="text-xs font-medium text-white/60 pl-2">
                      View:
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "text-xs transition-colors font-medium",
                          !isSwapped ? "text-white" : "text-white/40"
                        )}
                      >
                        Dominant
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
                        Recessive
                      </span>
                    </div>
                  </div>
                </div>

                {/* The Chart */}
                <div className="flex-1 min-h-[350px] w-full relative z-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartData}
                      margin={{ top: 20, right: 10, left: 0, bottom: 0 }}
                    >
                      <defs>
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
                        domain={["dataMin", "dataMax"]}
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
                      />
                      <Tooltip
                        cursor={{
                          stroke: "rgba(255,255,255,0.1)",
                          strokeWidth: 1,
                          strokeDasharray: "4 4",
                        }}
                        content={({ active, payload, label }) => {
                          if (!active || !payload || !payload.length)
                            return null;

                          const fgPoint = payload.find(
                            (p) => p.dataKey === "foreground"
                          );
                          const bgPoint = payload.find(
                            (p) => p.dataKey === "background"
                          );

                          // Prioritize foreground point for data display
                          const pointData = fgPoint || bgPoint;
                          const data = pointData?.payload as ChartDataPoint;

                          if (!data) return null;

                          const intensityValue =
                            Number(data.foreground) > 0
                              ? Number(data.foreground)
                              : Number(data.background);

                          return (
                            <div className="bg-black/90 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl max-w-[280px] ring-1 ring-white/10">
                              <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                                <span className="text-xs font-mono text-white/50 bg-white/5 px-2 py-0.5 rounded">
                                  {data.timeLabel}
                                </span>
                                <Badge
                                  variant="outline"
                                  className="text-[10px] h-5 border-white/10 text-white/60"
                                >
                                  {data.pattern}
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
                                    Intensity
                                  </span>
                                  <span className="text-lg font-bold text-white">
                                    {Math.round(intensityValue)}%
                                  </span>
                                </div>
                              </div>

                              <p className="text-xs text-white/70 italic leading-relaxed bg-white/5 p-2 rounded-lg border border-white/5">
                                "{data.context}"
                              </p>
                            </div>
                          );
                        }}
                      />

                      {/* BACKGROUND AREA - Secondary pattern (recessive) - rendered first so it's behind */}
                      <Area
                        type="natural"
                        dataKey="background"
                        stroke="#6B7280"
                        strokeWidth={1}
                        strokeDasharray="6 6"
                        fill="url(#grad-background)"
                        isAnimationActive={true}
                        connectNulls={false}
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

                      {/* FOREGROUND AREA - Main visible chart (dominant) - rendered last so it's on top */}
                      <Area
                        type="natural"
                        dataKey="foreground"
                        stroke={foregroundColor}
                        strokeWidth={3}
                        fill="url(#grad-foreground)"
                        filter="url(#glow)"
                        isAnimationActive={true}
                        connectNulls={false}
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

                {/* Legend for Current View */}
                <div className="mt-6 flex flex-wrap gap-3 justify-center relative z-10">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div
                      className="w-2 h-2 rounded-full shadow-[0_0_5px_currentColor]"
                      style={{
                        color: foregroundColor,
                        backgroundColor: foregroundColor,
                      }}
                    />
                    <span className="text-xs text-white/80 capitalize font-medium">
                      {selectedTopic.pattern_findings.top_specific_emotion}{" "}
                      (Dominant)
                    </span>
                  </div>
                </div>

                {/* DEBUG OVERLAY */}
                {/* <div className="mt-4 p-4 bg-black/50 text-xs font-mono text-white/70 overflow-auto max-h-40 border border-white/10 rounded">
                  <p className="font-bold text-white mb-2">DEBUG INFO:</p>
                  <p>Topic: {selectedTopic.topic_category}</p>
                  <p>
                    Dominance:{" "}
                    {selectedTopic.pattern_findings.dominance_pattern}
                  </p>
                  <p>Swapped: {String(isSwapped)}</p>
                  <p>
                    ShowPosInFront:{" "}
                    {String(
                      isSwapped
                        ? !(
                            selectedTopic.pattern_findings.dominance_pattern !==
                            "Negative"
                          )
                        : selectedTopic.pattern_findings.dominance_pattern !==
                            "Negative"
                    )}
                  </p>
                  <p>Chart Data Points (First 5):</p>
                  <pre>{JSON.stringify(chartData.slice(0, 5), null, 2)}</pre>
                </div> */}
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
