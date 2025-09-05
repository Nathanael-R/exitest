"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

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

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: TooltipPayload[]; label?: string }) => {
  if (!active || !payload || payload.length === 0) return null;
  
  // Process payload to group by emotion and get max confidence
  const emotionMap = payload.reduce<Record<string, {confidence: number, color: string}>>((acc, entry) => {
    if (!entry.dataKey || entry.dataKey === 'time' || !entry.value) return acc;
    
    const emotion = String(entry.dataKey);
    const confidence = Number(entry.value) || 0;
    
    if (confidence > 0) {
      if (!acc[emotion] || confidence > acc[emotion].confidence) {
        acc[emotion] = {
          confidence,
          color: entry.color || getEmotionColor(emotion)
        };
      }
    }
    return acc;
  }, {});

  // Convert to array and sort by confidence (descending)
  const sortedEntries = Object.entries(emotionMap)
    .map(([emotion, {confidence, color}]) => ({
      emotion,
      confidence,
      color,
      percentage: Math.round(confidence * 1000) / 10 // Convert to percentage with 1 decimal
    }))
    .sort((a, b) => b.confidence - a.confidence);

  if (sortedEntries.length === 0) return null;

  return (
    <div className="bg-gray-800 border border-gray-600 p-2 sm:p-3 rounded-lg shadow-lg text-xs sm:text-sm min-w-[180px]">
      <p className="text-white font-medium mb-1">Emotional state at {label}</p>
      {sortedEntries.map(({ emotion, confidence, color, percentage }) => (
        <div
          key={emotion}
          className="flex justify-between items-center py-1"
        >
          <div className="flex items-center">
            <div
              className="w-2 h-2 rounded-full mr-2 flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="capitalize">{emotion}</span>
          </div>
          <span className="font-medium ml-2">
            {percentage}%
          </span>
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
    if (!timeMap[time].emotions[emotion] || confidence > timeMap[time].emotions[emotion]) {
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
  const totalConfidence = Object.values(emotionTotals).reduce((sum, val) => sum + val, 0);
  const overall: Record<string, number> = {};

  emotions.forEach((emotion) => {
    overall[emotion] = totalConfidence > 0
      ? parseFloat(((emotionTotals[emotion] / totalConfidence) * 100).toFixed(1))
      : 0;
  });

  // Process each timestamp to create chart data
  const chartData: DataPoint[] = [];
  
  // Sort timestamps chronologically
  const sortedTimes = Object.entries(timeMap)
    .sort(([timeA], [timeB]) => timeA.localeCompare(timeB));

  // Process each time point
  sortedTimes.forEach(([time, timePoint]) => {
    const point: DataPoint = { time };
    const emotionsAtTime = timePoint.emotions;
    
    // Calculate total confidence at this timestamp
    const totalAtTime = Object.values(emotionsAtTime).reduce((sum, val) => sum + val, 0);
    
    // Set values for each emotion (0 if not present at this time)
    emotions.forEach(emotion => {
      const value = emotionsAtTime[emotion] || 0;
      // Store the raw confidence value (0-1 scale)
      point[emotion] = parseFloat(value.toFixed(4));
    });
    
    chartData.push(point);
  });

  return { chartData, emotions, overall };
}

export default function EmotionalHighlightsChart({
  data = [],
  sessionDuration = "04:00",
}: {
  data: EmotionalDataPoint[];
  sessionDuration?: string;
}) {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Process the data
  const { chartData, emotions, overall } = useMemo(
    () => processData(data),
    [data]
  );

  if (!isMounted) {
    return null;
  }

  if (emotions.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <p className="text-gray-500">No emotional data available</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            {emotions.map((emotion) => (
              <linearGradient
                key={emotion}
                id={`color${emotion}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={getEmotionColor(emotion)}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={getEmotionColor(emotion)}
                  stopOpacity={0.1}
                />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
          <XAxis
            dataKey="time"
            tick={{ fill: "#9CA3AF", fontSize: isMobile ? 10 : 12 }}
            tickLine={{ stroke: "#6B7280" }}
            axisLine={{ stroke: "#6B7280" }}
          />
          <YAxis
            width={isMobile ? 30 : 40}
            domain={[0, 1]}
            tickFormatter={(value) => `${Math.round(value * 100)}%`}
            tick={{
              fill: "#D1D5DB",
              fontSize: isMobile ? 10 : 12,
            }}
            axisLine={{ stroke: "#6B7280", strokeWidth: 1 }}
            tickLine={{ stroke: "#6B7280" }}
            label={{
              value: "Emotional mix (%)",
              angle: -90,
              position: "insideLeft",
              fill: "#9CA3AF",
              style: { textAnchor: "middle" },
              offset: 10,
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          {emotions.map((emotion) => (
            <Area
              key={emotion}
              type="monotone"
              dataKey={emotion}
              stackId="1"
              stroke={getEmotionColor(emotion)}
              fillOpacity={1}
              fill={`url(#color${emotion})`}
              name={emotion}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {emotions.map((emotion) => (
          <div
            key={emotion}
            className="flex items-center text-xs sm:text-sm"
          >
            <span
              className="inline-block w-3 h-3 rounded-full mr-1"
              style={{ backgroundColor: getEmotionColor(emotion) }}
            />
            <span className="capitalize">{emotion}</span>
            <span className="ml-1 text-gray-400">
              ({overall[emotion]}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
