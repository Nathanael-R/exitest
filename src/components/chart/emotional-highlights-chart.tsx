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

  const { chartData, emotions, maxSeconds } = useMemo(
    () => processData(data),
    [data]
  );

  const ticks = useMemo(() => {
    const t = [];
    for (let i = 0; i <= maxSeconds; i += 30) {
      t.push(i);
    }
    return t;
  }, [maxSeconds]);

  const renderTooltip = useCallback(
    ({ active, label, payload }: TooltipProps<number, string>) => {
      if (!active || !payload?.length) return null;
      const point = payload[0]?.payload as DataPoint | undefined;
      if (!point) return null;

      const entries = emotions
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
    [emotions, t]
  );

  const orderedEmotions = useMemo(() => {
    if (!chartData.length || !emotions.length) return emotions;
    const averages = emotions.map((emotion) => {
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
  }, [chartData, emotions]);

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

              {(orderedEmotions || emotions).map((emotion) => {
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
