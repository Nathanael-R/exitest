"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useTranslation } from "react-i18next";

interface EmotionalDataItem {
  timestamp: string;
  emotional_state: string;
  confidence: number;
}

interface EmotionalHighlightsChartProps {
  data: EmotionalDataItem[];
  loading?: boolean;
  error?: string | null;
}

type EmotionCount = {
  [key: string]: {
    count: number;
    totalConfidence: number;
  };
};

// Default empty data structure
const defaultData: Array<{ subject: string; A: number; fullMark?: number }> =
  [];

export function EmotionalObservastion({
  
  data,
  loading,
  error,
}: EmotionalHighlightsChartProps) {
  const { t } = useTranslation();
  // Process emotional data to count occurrences and average confidence
  const processEmotionalData = (emotions: EmotionalDataItem[]) => {
    const emotionData: EmotionCount = {};

    // Process all emotions from the data
    emotions.forEach((item) => {
      const emotion = item.emotional_state?.toLowerCase();
      if (emotion) {
        if (!emotionData[emotion]) {
          emotionData[emotion] = { count: 0, totalConfidence: 0 };
        }
        emotionData[emotion].count += 1;
        emotionData[emotion].totalConfidence += item.confidence;
      }
    });

    // Calculate average confidence for each emotion and prepare chart data
    const result = Object.entries(emotionData).map(
      ([emotion, { count, totalConfidence }]) => ({
        subject: emotion.charAt(0).toUpperCase() + emotion.slice(1),
        A: count > 0 ? Math.round((totalConfidence / count) * 100) : 0,
        fullMark: 100,
      })
    );

    // Sort by count in descending order to show most frequent emotions first
    return result.sort((a, b) => b.A - a.A);
  };

  // Prepare chart data
  const chartData =
    Array.isArray(data) && data.length > 0
      ? processEmotionalData(data)
      : defaultData;

  if (loading) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">{t("observation.titles.emotionalObservation", "Emotional Observation")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-gray-400">
            {t("observation.loading.emotionalData", "Loading emotional data...")}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !data || data.length === 0) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">{t("observation.titles.emotionalObservation", "Emotional Observation")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex flex-col items-center justify-center">
            <div className="text-red-400 mb-2">
              {error || t("observation.empty.noEmotionalData", 'No emotional data available')}
            </div>
            <div className="text-sm text-gray-400">
              {t("observation.hint.checkBackLater", "Please check back later or refresh the page")}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Custom tick formatter for the radar chart
  const renderPolarAngleAxisTick = ({ x, y, payload, cx, cy, ...rest }: { x: number; y: number; payload: { value: string | number }; cx: number; cy: number }) => {
    return (
      <text
        {...rest}
        x={x + (x - cx) / 10}
        y={y + (y - cy) / 10}
        fill="#9CA3AF"
        textAnchor="middle"
        fontSize={10}
        className="text-xs"
      >
        {payload.value}
      </text>
    );
  };

  // Custom radial axis tick with percentage
  const renderPolarRadiusAxisTick = (props: { x: number; y: number; payload: { value: number }; cx: number; cy: number }) => {
    const { x, y, payload, cx, cy, ...rest } = props;
    
    return (
      <text
        {...rest}
        x={x + (x - cx) / 10}
        y={y + (y - cy) / 10}
        fill="#9CA3AF"
        textAnchor="middle"
        fontSize={10}
        className="text-xs"
      >
        {payload.value === 100 ? '100' : `${payload.value}`}
      </text>
    );
  };

  // Custom tooltip
  type TooltipPayload = Array<{ value: number; payload: { subject: string } }>;
  type CustomTooltipProps = { active?: boolean; payload?: TooltipPayload };
  const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-gray-900/90 backdrop-blur-xs text-white text-xs p-2 rounded border border-white/10">
        <p className="font-medium">{payload[0].payload.subject}</p>
        <p>{`${payload[0].value}%`}</p>
      </div>
    );
  };

  return (
    
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid stroke="#ffffff90" gridType="circle" />
              <PolarAngleAxis
                dataKey="subject"
                tick={renderPolarAngleAxisTick}
              />
              <PolarRadiusAxis
                angle={60}
                domain={[0, 100]}
                tick={renderPolarRadiusAxisTick}
                axisLine={{ stroke: '#374151' }}
              />
              <Radar
                name="Confidence"
                dataKey="A"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.3}
                strokeWidth={2}
                dot={{
                  fill: '#3B82F6',
                  stroke: '#fff',
                  strokeWidth: 1,
                  r: 4,
                }}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      
  );
}
