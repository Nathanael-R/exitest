import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import type { TooltipProps } from "recharts";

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

interface EmotionalDataPoint {
  confidence: number;
  emotional_state: string | null;
  timestamp: string;
}

interface DataPoint {
  time: string;
  [key: string]: number | string;
}

function processData(inputData: EmotionalDataPoint[]): {
  chartData: DataPoint[];
  emotions: string[];
  overall: Record<string, number>;
} {
  interface TimePoint {
    emotions: Record<string, number>;
  }
  const timeMap: Record<string, TimePoint> = {};
  const emotionTotals: Record<string, number> = {};

  inputData.forEach((item) => {
    if (!item || item.emotional_state === null || "body_lang_context" in item) {
      return;
    }

    const emotion = String(item.emotional_state).trim().toLowerCase();
    if (!emotion) return;

    const confidence = Math.max(0, Math.min(Number(item.confidence) || 0, 1));
    const time = String(item.timestamp);

    if (!timeMap[time]) {
      timeMap[time] = { emotions: {} };
    }

    if (
      !timeMap[time].emotions[emotion] ||
      confidence > timeMap[time].emotions[emotion]
    ) {
      timeMap[time].emotions[emotion] = confidence;
    }

    // Track total confidence for each emotion across all timestamps
    emotionTotals[emotion] = (emotionTotals[emotion] || 0) + confidence;
  });

  // Get all unique emotions
  const emotions = Object.keys(emotionTotals);
  if (emotions.length === 0) {
    return { chartData: [], emotions: [], overall: {} };
  }

  // Calculate overall percentages based on raw confidence values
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

  // Process each timestamp to create chart data
  const chartData: DataPoint[] = [];

  // Sort timestamps chronologically
  const sortedTimes = Object.entries(timeMap).sort(([timeA], [timeB]) =>
    timeA.localeCompare(timeB)
  );

  // Process each time point
  // Process each time point
  sortedTimes.forEach(([time, timePoint]) => {
    const point: DataPoint = { time };
    const emotionsAtTime = timePoint.emotions;

    // Sum of all emotions at this timestamp
    // const totalAtTime = Object.values(emotionsAtTime).reduce(
    //   (sum, val) => sum + val,
    //   0
    // );

    emotions.forEach((emotion) => {
      const raw = emotionsAtTime[emotion] || 0;
      //const normalized = totalAtTime > 0 ? raw / totalAtTime : 0;
      // point[emotion] = parseFloat(normalized.toFixed(4));
      point[emotion] = parseFloat((raw * 100).toFixed(1));
    });

    chartData.push(point);
  });

  return { chartData, emotions, overall };
}

export function EmotionalHighlightsChart({
  data = [],
}: {
  data: EmotionalDataPoint[];
  sessionDuration?: string;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [chartHeight, setChartHeight] = useState(250);
  const { t } = useTranslation();
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
      setChartHeight(window.innerWidth < 640 ? 200 : 300);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Format time to show only minutes and seconds
  const formatTimeTick = (time: string) => {
    const timeParts = time.split(":");
    if (timeParts.length >= 2) {
      return `${timeParts[timeParts.length - 2]}:${
        timeParts[timeParts.length - 1]
      }`;
    }
    return time;
  };

  const { chartData, emotions } = useMemo(() => processData(data), [data]);

  // Use chartData length for tick interval, not raw data length
  const getXAxisInterval = () => {
    const len = chartData.length || 1;
    const maxTicks = isMobile ? 4 : 8;
    const interval = Math.ceil(len / maxTicks);
    return Math.max(interval - 1, 0);
  };

  const renderTooltip = useCallback(
    ({ active, label, payload }: TooltipProps<number, string>) => {
      if (!active || !payload?.length) return null;

      const entries = payload
        .map((entry) => {
          if (!entry) return null;
          const value = Number(entry.value ?? 0);
          const emotionKey =
            typeof entry.dataKey === "string"
              ? entry.dataKey
              : String(entry.dataKey ?? "");
          return value > 0
            ? {
                emotion: emotionKey,
                value,
                color: entry.color ?? getEmotionColor(emotionKey),
              }
            : null;
        })
        .filter((entry): entry is { emotion: string; value: number; color: string } =>
          Boolean(entry && entry.emotion)
        )
        .sort((a, b) => b.value - a.value);

      if (!entries.length) {
        return (
          <div className="bg-gray-900/90 text-gray-200 text-xs px-3 py-2 rounded-md border border-gray-700">
            {t("common.noData", "No data")}
          </div>
        );
      }

      const formattedLabel =
        typeof label === "string" ? formatTimeTick(label) : label ?? "";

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
    [t]
  );

  return (
    <div className="w-full">
      <div className={`mb-4 sm:mb-6 px-2 sm:px-0 ${isMobile ? "-mx-2" : ""}`}>
        <div
          className={`flex w-full gap-3 sm:gap-6 mt-2 sm:mt-4 text-xs sm:text-sm ${
            isMobile ? "flex-nowrap overflow-x-auto pb-2" : "flex-wrap"
          }`}
        >
          {emotions.map((emotion) => (
            <div key={emotion} className="flex items-center gap-2 shrink-0">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: getEmotionColor(emotion) }}
              />
              <span className="text-gray-300 whitespace-nowrap capitalize">
                {emotion}
                {/* {Number.isFinite(overall[emotion]) && (
                  <span className="text-gray-400"> · {overall[emotion]}%</span>
                )} */}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={`w-full ${isMobile ? "overflow-x-auto" : ""}`}>
        <div
          className={isMobile ? "min-w-[640px]" : "w-full"}
          style={{ height: `${chartHeight}px` }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{
                bottom: 20,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#4B5563"
                strokeOpacity={0.5}
                vertical={false}
              />

              <XAxis
                dataKey="time"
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
                interval={getXAxisInterval()}
                minTickGap={isMobile ? 30 : 10}
                tickFormatter={formatTimeTick}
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

              {emotions.map((emotion) => {
                const color = getEmotionColor(emotion);
                return (
                  <Area
                    key={emotion}
                    type="basis"
                    dataKey={emotion}
                    stroke={color}
                    fill={color}
                    fillOpacity={0.3}
                    strokeWidth={isMobile ? 1.5 : 2}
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
