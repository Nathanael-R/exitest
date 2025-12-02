import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { TooltipProps } from "recharts";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const EMOTION_COLORS: Record<string, string> = {
  concerned: "#EFD1BDAB",
  defensive: "#007BFF",
  excited: "#28A745",
  neutral: "#d5c55bf5",
  sad: "#61CDBB33",
  happy: "#ffc107",
  angry: "#dc3545",
  surprised: "#38b119b3",
};

const generateColorForEmotion = (emotion: string): string => {
  let hash = 0;
  for (let i = 0; i < emotion.length; i++) {
    hash = emotion.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = Math.abs(hash) % 360;
  return `hsl(${h}, 70%, 65%)`;
};

const getEmotionColor = (emotion: string): string => {
  const normalizedEmotion = emotion.toLowerCase();
  return (
    EMOTION_COLORS[normalizedEmotion] ||
    generateColorForEmotion(normalizedEmotion)
  );
};

// const EMOTION_INFO: Record<string, string> = {
//   concerned:
//     "Indicates worry, apprehension, or mild anxiety about a topic or situation. May signal the need for reassurance or clarification.",
//   defensive:
//     "Shows resistance or protective behavior, often in response to perceived criticism or challenge. May indicate disagreement or discomfort.",
//   excited:
//     "Reflects enthusiasm, eagerness, or high energy about a subject. Often accompanies positive engagement and interest.",
//   neutral:
//     "Represents a calm, balanced emotional state without strong positive or negative feelings. Indicates objective or measured responses.",
//   sad: "Conveys feelings of unhappiness, disappointment, or low mood. May require empathetic responses or emotional support.",
//   happy:
//     "Demonstrates joy, satisfaction, or positive feelings. Indicates successful engagement or agreement.",
//   angry:
//     "Shows frustration, irritation, or strong displeasure. May signal conflict, disagreement, or unmet needs.",
//   surprised:
//     "Reflects unexpected reactions, either positive or negative. Can indicate new information or unforeseen developments.",
// };

interface EmotionalDataPoint {
  confidence: number;
  emotional_state: string | null;
  timestamp: string;
}

const parseTimeToSeconds = (time: string): number => {
  const parts = time.split(":").map(Number);
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
};

const formatSecondsToTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
};

interface DataPoint {
  time: string;
  seconds: number;
  [key: string]: number | string;
}

function processData(inputData: EmotionalDataPoint[]): {
  chartData: DataPoint[];
  emotions: string[];
  overall: Record<string, number>;
  maxSeconds: number;
} {
  interface TimePoint {
    emotions: Record<string, number>;
  }
  const timeMap: Record<string, TimePoint> = {};
  const emotionTotals: Record<string, number> = {};
  let maxSeconds = 0;

  inputData.forEach((item) => {
    if (!item || item.emotional_state === null || "body_lang_context" in item) {
      return;
    }

    const emotion = String(item.emotional_state).trim().toLowerCase();
    if (!emotion) return;

    const confidence = Math.max(0, Math.min(Number(item.confidence) || 0, 1));
    const time = String(item.timestamp);
    const seconds = parseTimeToSeconds(time);
    maxSeconds = Math.max(maxSeconds, seconds);

    if (!timeMap[time]) {
      timeMap[time] = { emotions: {} };
    }

    if (
      !timeMap[time].emotions[emotion] ||
      confidence > timeMap[time].emotions[emotion]
    ) {
      timeMap[time].emotions[emotion] = confidence;
    }

    emotionTotals[emotion] = (emotionTotals[emotion] || 0) + confidence;
  });

  const emotions = Object.keys(emotionTotals);
  if (emotions.length === 0) {
    return { chartData: [], emotions: [], overall: {}, maxSeconds: 0 };
  }

  const totalConfidence = Object.values(emotionTotals).reduce(
    (sum, val) => sum + val,
    0
  );
  const overall: Record<string, number> = {};

  emotions.forEach((emotion) => {
    overall[emotion] =
      totalConfidence > 0
        ? parseFloat(
            ((emotionTotals[emotion] / totalConfidence) * 100).toFixed(1)
          )
        : 0;
  });

  const chartData: DataPoint[] = [];
  const sortedTimes = Object.entries(timeMap).sort(
    ([timeA], [timeB]) => parseTimeToSeconds(timeA) - parseTimeToSeconds(timeB)
  );

  // Add start tapering point if needed
  if (sortedTimes.length > 0) {
    const firstTime = parseTimeToSeconds(sortedTimes[0][0]);
    if (firstTime > 0) {
      const startPoint: DataPoint = {
        time: formatSecondsToTime(0),
        seconds: 0,
      };
      emotions.forEach((emotion) => {
        startPoint[emotion] = 0;
      });
      chartData.push(startPoint);
    }
  }

  sortedTimes.forEach(([time, timePoint]) => {
    const point: DataPoint = { time, seconds: parseTimeToSeconds(time) };
    const emotionsAtTime = timePoint.emotions;

    emotions.forEach((emotion) => {
      const raw = emotionsAtTime[emotion] || 0;
      point[emotion] = parseFloat((raw * 100).toFixed(1));
    });

    chartData.push(point);
  });

  // Add tapering point
  if (maxSeconds > 0) {
    const taperTime = Math.ceil((maxSeconds + 10) / 15) * 15;
    const taperPoint: DataPoint = {
      time: formatSecondsToTime(taperTime),
      seconds: taperTime,
    };
    emotions.forEach((emotion) => {
      taperPoint[emotion] = 0;
    });
    chartData.push(taperPoint);
    maxSeconds = taperTime;
  }

  return { chartData, emotions, overall, maxSeconds };
}

export function EmotionalHighlightsChart({
  data = [],
}: {
  data: EmotionalDataPoint[];
  sessionDuration?: string;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [chartHeight, setChartHeight] = useState(250);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const { t } = useTranslation();
  const EMOTION_CATEGORIES: Record<string, string[]> = useMemo(() => ({
    [t("workflows.conversationAnalysis.sections.2.2.chart.filters.mood.title")]:
      t("workflows.conversationAnalysis.sections.2.2.chart.filters.mood.emotions", { returnObjects: true }) as string[],
    [t(
      "workflows.conversationAnalysis.sections.2.2.chart.filters.engagement.title"
    )]: t("workflows.conversationAnalysis.sections.2.2.chart.filters.engagement.emotions", { returnObjects: true }) as string[],
    [t(
      "workflows.conversationAnalysis.sections.2.2.chart.filters.tension.title"
    )]: t("workflows.conversationAnalysis.sections.2.2.chart.filters.tension.emotions", { returnObjects: true }) as string[],
    [t(
      "workflows.conversationAnalysis.sections.2.2.chart.filters.control.title"
    )]: t("workflows.conversationAnalysis.sections.2.2.chart.filters.control.emotions", { returnObjects: true }) as string[],
    [t(
      "workflows.conversationAnalysis.sections.2.2.chart.filters.stress.title"
    )]: t("workflows.conversationAnalysis.sections.2.2.chart.filters.stress.emotions", { returnObjects: true }) as string[],
  }), [t]);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
      setChartHeight(window.innerWidth < 640 ? 200 : 300);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { chartData, emotions, maxSeconds } = useMemo(
    () => processData(data),
    [data]
  );

  // Initialize selected emotions when emotions change
  useEffect(() => {
    if (emotions.length > 0 && selectedEmotions.length === 0) {
      setSelectedEmotions(emotions);
    }
  }, [emotions, selectedEmotions.length]);

  // Filter chart data based on selected emotions
  const filteredChartData = useMemo(() => {
    if (selectedEmotions.length === 0) return chartData;

    return chartData.map((point) => {
      const filteredPoint: DataPoint = {
        time: point.time,
        seconds: point.seconds,
      };

      selectedEmotions.forEach((emotion) => {
        if (emotion in point) {
          filteredPoint[emotion] = point[emotion];
        }
      });

      return filteredPoint;
    });
  }, [chartData, selectedEmotions]);

  const ticks = useMemo(() => {
    const t = [];
    for (let i = 0; i <= maxSeconds; i += 30) {
      t.push(i);
    }
    return t;
  }, [maxSeconds]);

  const toggleEmotion = useCallback((emotion: string) => {
    setSelectedEmotions((prev) => {
      if (prev.includes(emotion)) {
        // Don't allow deselecting all emotions
        if (prev.length === 1) return prev;
        return prev.filter((e) => e !== emotion);
      } else {
        return [...prev, emotion];
      }
    });
  }, []);

  const renderTooltip = useCallback(
    ({ active, label, payload }: TooltipProps<number, string>) => {
      if (!active || !payload?.length) return null;
      const point = payload[0]?.payload as DataPoint | undefined;
      if (!point) return null;

      const entries = selectedEmotions
        .map((emotion) => ({
          emotion,
          value: Number(point[emotion] ?? 0),
          color: getEmotionColor(emotion),
        }))
        .filter((entry) => entry.value > 0)
        .sort((a, b) => b.value - a.value);

      const formattedLabel = formatSecondsToTime(Number(label));

      return (
        <div className="bg-gray-900/95 border border-gray-700 rounded-lg p-3 text-xs text-white min-w-[200px] shadow-lg">
          <p className="font-medium text-sm mb-2">
            {t("xtm.time", "Time")}: {formattedLabel}
          </p>
          <div className="space-y-1">
            {entries.map(({ emotion, value, color }) => (
              <div
                key={emotion}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="capitalize text-gray-200">{emotion}</span>
                </div>
                <span className="font-semibold text-white">
                  {value.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    },
    [selectedEmotions, t]
  );

  const orderedEmotions = useMemo(() => {
    if (!chartData.length || !selectedEmotions.length) return selectedEmotions;
    const averages = selectedEmotions.map((emotion) => {
      let sum = 0;
      let count = 0;
      chartData.forEach((point) => {
        const v = Number(point[emotion]);
        if (Number.isFinite(v)) {
          sum += v;
          count++;
        }
      });
      return { emotion, avg: count ? sum / count : 0 };
    });
    return averages.sort((a, b) => b.avg - a.avg).map((e) => e.emotion);
  }, [chartData, selectedEmotions]);

  const toggleCategory = useCallback(
    (category: string) => {
      const categoryEmotions = EMOTION_CATEGORIES[category];
      if (!categoryEmotions) return;

      setSelectedEmotions((prev) => {
        // Find which emotions from this category are currently available in the chart data
        const availableCategoryEmotions = categoryEmotions.filter((e) =>
          emotions.includes(e)
        );

        if (availableCategoryEmotions.length === 0) return prev;

        // Check if all available emotions in this category are currently selected
        const allSelected = availableCategoryEmotions.every((e) =>
          prev.includes(e)
        );

        if (allSelected) {
          // Deselect all
          const newSelection = prev.filter(
            (e) => !availableCategoryEmotions.includes(e)
          );
          // Prevent empty selection if needed, consistent with toggleEmotion
          if (newSelection.length === 0 && emotions.length > 0) {
            return prev;
          }
          return newSelection;
        } else {
          // Select all
          const toAdd = availableCategoryEmotions.filter(
            (e) => !prev.includes(e)
          );
          return [...prev, ...toAdd];
        }
      });
    },
    [emotions, EMOTION_CATEGORIES]
  );

  return (
    <div className="w-full">
      <div className={`mb-4 sm:mb-6 px-2 sm:px-0 ${isMobile ? "-mx-2" : ""}`}>
        <div className="mb-4">
          <span className="text-sm text-gray-400 block mb-2">
            {t("common.filterByCategory", "Filter by category:")}
          </span>
          <div
            className={`flex w-full gap-2 sm:gap-3 text-xs sm:text-sm ${
              isMobile ? "flex-nowrap overflow-x-auto pb-2" : "flex-wrap"
            }`}
          >
            {Object.keys(EMOTION_CATEGORIES).map((category) => {
              const categoryEmotions = EMOTION_CATEGORIES[category];
              const availableCategoryEmotions = categoryEmotions.filter((e) =>
                emotions.includes(e)
              );
              const isAvailable = availableCategoryEmotions.length > 0;

              // Determine state: all selected, some selected, none selected
              const selectedCount = availableCategoryEmotions.filter((e) =>
                selectedEmotions.includes(e)
              ).length;
              const isAllSelected =
                isAvailable &&
                selectedCount === availableCategoryEmotions.length;
              const isSomeSelected =
                isAvailable && selectedCount > 0 && !isAllSelected;

              return (
                <button
                  key={category}
                  onClick={() => toggleCategory(category)}
                  disabled={!isAvailable}
                  className={`flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-full transition-all border-2 ${
                    !isAvailable
                      ? "bg-gray-800/20 border-gray-800/20 text-gray-600 cursor-not-allowed"
                      : isAllSelected
                      ? "bg-blue-600/20 border-blue-500 text-blue-100 shadow-md"
                      : isSomeSelected
                      ? "bg-blue-900/20 border-blue-500/50 text-blue-200"
                      : "bg-gray-800/30 border-gray-700/50 text-gray-400 hover:border-gray-600"
                  }`}
                >
                  <span className="whitespace-nowrap capitalize">
                    {category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-gray-400">
            {t("common.filterByEmotions", "Filter by emotions:")}
          </span>
          <button
            onClick={() => setSelectedEmotions(emotions)}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            {t("common.filterButtons.select", "Select All")}
          </button>
          <button
            onClick={() => {
              if (selectedEmotions.length > 1) {
                setSelectedEmotions([emotions[0]]);
              }
            }}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            {t("common.filterButtons.clear", "Clear All")}
          </button>
        </div>
        <div
          className={`flex w-full gap-3 sm:gap-3 mt-2 sm:mt-3 text-xs sm:text-sm ${
            isMobile ? "flex-nowrap overflow-x-auto pb-2" : "flex-wrap"
          }`}
        >
          {emotions.map((emotion) => {
            const isSelected = selectedEmotions.includes(emotion);
            return (
              <button
                key={emotion}
                onClick={() => toggleEmotion(emotion)}
                className={`flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-full transition-all ${
                  isSelected
                    ? "bg-gray-700/50 border-2 border-gray-600 shadow-md"
                    : "bg-gray-800/30 border-2 border-gray-700/50 opacity-40 hover:opacity-70"
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{
                    backgroundColor: getEmotionColor(emotion),
                    opacity: isSelected ? 1 : 0.5,
                  }}
                />
                <span
                  className={`whitespace-nowrap capitalize ${
                    isSelected ? "text-gray-200" : "text-gray-500"
                  }`}
                >
                  {emotion}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={`w-full ${isMobile ? "overflow-x-auto" : ""}`}>
        <div
          className={isMobile ? "min-w-[640px]" : "w-full"}
          style={{ height: `${chartHeight}px` }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={filteredChartData}
              margin={{
                bottom: 20,
                right: 30,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#4B5563"
                strokeOpacity={0.5}
                vertical={false}
              />

              <XAxis
                dataKey="seconds"
                type="number"
                domain={[0, "dataMax"]}
                ticks={ticks}
                tickLine={false}
                axisLine={{ stroke: "#6B7280", strokeWidth: 1 }}
                tick={{
                  fill: "#D1D5DB",
                  fontSize: isMobile ? 10 : 12,
                }}
                label={{
                  value: t(
                    "workflows.conversationAnalysis.sections.2.2.chart.axes.horizontal",
                    "Timestamp"
                  ),
                  fill: "#9CA3AF",
                  style: { textAnchor: "middle" },
                  position: "insideBottom",
                  offset: -20,
                  fontSize: 13,
                }}
                tickMargin={8}
                tickFormatter={formatSecondsToTime}
              />

              <YAxis
                width={60}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
                tick={{
                  fill: "#D1D5DB",
                  fontSize: isMobile ? 10 : 12,
                }}
                axisLine={{ stroke: "#6B7280", strokeWidth: 1 }}
                tickLine={{ stroke: "#6B7280" }}
                label={{
                  value: `${t(
                    "workflows.conversationAnalysis.sections.2.2.chart.axes.vertical",
                    "Confidence"
                  )}%`,
                  angle: -90,
                  position: "insideLeft",
                  fill: "#9CA3AF",
                  style: { textAnchor: "middle" },
                  offset: 10,
                  fontSize: 13,
                }}
              />

              <Tooltip
                content={renderTooltip}
                wrapperStyle={{ outline: "none" }}
                cursor={{ stroke: "#9CA3AF", strokeDasharray: "3 3" }}
              />

              {(orderedEmotions || selectedEmotions).map((emotion) => {
                const color = getEmotionColor(emotion);
                return (
                  <Area
                    key={emotion}
                    type="monotone"
                    dataKey={emotion}
                    stroke={color}
                    fill={color}
                    fillOpacity={0.25}
                    strokeWidth={isMobile ? 1.5 : 2}
                    style={{ mixBlendMode: "multiply" }}
                    activeDot={{ r: 4 }}
                    isAnimationActive={!isMobile}
                    name={emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                  />
                );
              })}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
