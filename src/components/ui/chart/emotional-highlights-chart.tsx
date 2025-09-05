"use client";

import React from "react";
import { useState, useEffect, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Import ReactNode for type safety
import type { ReactNode } from "react";

// Default colors for specific emotions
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

// Fallback color generator for any unexpected emotions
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

interface TooltipPayload {
  dataKey: string;
  value: number;
  color: string;
  payload: DataPoint;
}

interface ProcessedEmotion {
  emotion: string;
  confidence: number;
  color: string;
  percentage: number;
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
}) => {
  if (!active || !payload || payload.length === 0) return null;

  // Process payload to group by emotion and get max confidence
  const emotionMap = payload.reduce<
    Record<string, { confidence: number; color: string }>
  >((acc, entry) => {
    if (!entry.dataKey || entry.dataKey === "time" || !entry.value) return acc;

    const emotion = String(entry.dataKey);
    const confidence = Number(entry.value) || 0;

    if (confidence > 0) {
      if (!acc[emotion] || confidence > acc[emotion].confidence) {
        acc[emotion] = {
          confidence,
          color: entry.color || getEmotionColor(emotion),
        };
      }
    }
    return acc;
  }, {});

  // Convert to array and sort by confidence (descending)
  const sortedEntries = Object.entries(emotionMap)
    .map(([emotion, { confidence, color }]) => ({
      emotion,
      confidence,
      color,
      percentage: Math.round(confidence * 10) / 10, // keep one decimal place
    }))
    .sort((a, b) => b.confidence - a.confidence);

  if (sortedEntries.length === 0) return null;

  return (
    <div className="bg-gray-800 border border-gray-600 p-2 sm:p-3 rounded-lg shadow-lg text-xs sm:text-sm min-w-[180px]">
      <p className="text-white font-medium mb-1">Emotional state at {label}</p>
      {sortedEntries.map(({ emotion, confidence, color, percentage }) => (
        <div key={emotion} className="flex justify-between items-center py-1">
          <div className="flex items-center">
            <div
              className="w-2 h-2 rounded-full mr-2 flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="capitalize">{emotion}</span>
          </div>
          <span className="font-medium ml-2">{percentage}%</span>
        </div>
      ))}
    </div>
  );
};

// Process emotional data with proper normalization
function processData(inputData: EmotionalDataPoint[]): {
  chartData: DataPoint[];
  emotions: string[];
  overall: Record<string, number>;
} {
  // First, group data by timestamp
  interface TimePoint {
    emotions: Record<string, number>;
  }
  const timeMap: Record<string, TimePoint> = {};
  const emotionTotals: Record<string, number> = {};

  // Process each data point
  inputData.forEach((item) => {
    // Skip invalid or body language entries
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

    // Keep track of the highest confidence for each emotion at this timestamp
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
    const totalAtTime = Object.values(emotionsAtTime).reduce(
      (sum, val) => sum + val,
      0
    );

    emotions.forEach((emotion) => {
      const raw = emotionsAtTime[emotion] || 0;
      const normalized = totalAtTime > 0 ? raw / totalAtTime : 0;
      // point[emotion] = parseFloat(normalized.toFixed(4));
      point[emotion] = parseFloat((raw * 100).toFixed(1));
    });

    chartData.push(point);
  });

  return { chartData, emotions, overall };
}

export function EmotionalHighlightsChart({
  data = [],
  sessionDuration = "04:00",
}: {
  data: EmotionalDataPoint[];
  sessionDuration?: string;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [chartHeight, setChartHeight] = useState(250);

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

  const { chartData, emotions, overall } = useMemo(
    () => processData(data),
    [data]
  );

  // Use chartData length for tick interval, not raw data length
  const getXAxisInterval = () => {
    const len = chartData.length || 1;
    const maxTicks = isMobile ? 4 : 8;
    const interval = Math.ceil(len / maxTicks);
    return Math.max(interval - 1, 0);
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Legend + overall distribution (optional) */}
      <div className="mb-4 sm:mb-6 px-2 sm:px-0">
        <div className="flex flex-wrap gap-3 sm:gap-6 mt-2 sm:mt-4 text-xs sm:text-sm">
          {emotions.map((emotion) => (
            <div key={emotion} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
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

      <div className="w-full" style={{ height: `${chartHeight}px` }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: isMobile ? 5 : 30,
              left: isMobile ? -10 : 0,
              bottom: 0,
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
              tickMargin={8}
              interval={getXAxisInterval()}
              minTickGap={isMobile ? 30 : 10}
              tickFormatter={formatTimeTick}
            />

            <YAxis
              width={isMobile ? 30 : 40}
              domain={[0, 100]} // instead of [0, 1]
              tickFormatter={(value) => `${value}%`} // no need to multiply
              tick={{
                fill: "#D1D5DB",
                fontSize: isMobile ? 10 : 12,
              }}
              axisLine={{ stroke: "#6B7280", strokeWidth: 1 }}
              tickLine={{ stroke: "#6B7280" }}
              label={{
                value: "Confidence (%)",
                angle: -90,
                position: "insideLeft",
                fill: "#9CA3AF",
                style: { textAnchor: "middle" },
                offset: 10,
              }}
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
                  fillOpacity={0.3} // use lighter fill since overlaps happen
                  strokeWidth={isMobile ? 1.5 : 2}
                  isAnimationActive={!isMobile}
                  name={emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                />
              );
            })}

            <Tooltip
              content={<CustomTooltip />}
              wrapperStyle={{ zIndex: 100 }}
              cursor={{ stroke: "#4B5563", strokeDasharray: "3 3" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
