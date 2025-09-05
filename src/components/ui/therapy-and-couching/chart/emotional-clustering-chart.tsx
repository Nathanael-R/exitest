"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

export interface TopicCluster {
  topic: string;
  avgIntensity: number;
  emotion: string;
  dominant: boolean;
}

export interface EmotionalClusteringData {
  conversationId: string;
  topicClusters: TopicCluster[];
  recommendation: string;
  _id?: string;
  id?: string;
}

interface EmotionalClusteringChartProps {
  clusterData: EmotionalClusteringData | null;
}

const emotionColors: Record<string, string> = {
  joy: "#22C55E", // Green for Joy
  sadness: "#EC4899", // Pink for Sadness
  anger: "#F59E0B", // Yellow/Orange for Anger
  fear: "#8B5CF6",
  surprise: "#06B6D4",
  disgust: "#84CC16",
  neutral: "#6B7280",
};

// Default data in case none is provided
const defaultData: EmotionalClusteringData = {
  conversationId: "",
  topicClusters: [
    {
      topic: "daily survival and work stress",
      avgIntensity: 0.75,
      emotion: "sadness",
      dominant: true,
    },
  ],
  recommendation:
    "Begin the next session by gently revisiting the topic of daily survival and work stress, using grounding and breathing exercises to support emotional regulation before exploring deeper concerns.",
};

export function EmotionalClusteringChart({
  clusterData = defaultData,
}: EmotionalClusteringChartProps) {
  const data = clusterData?.topicClusters || [];
  const recommendation = clusterData?.recommendation || "";

  const sortedData = [...data]
    .sort((a, b) => b.avgIntensity - a.avgIntensity)
    .slice(0, 5)
    .map((item) => ({
      ...item,
      intensityValue: item.avgIntensity * 8,
    }));

  return (
    <div className="">
      <div className="">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 20 }}
            barCategoryGap={20}
          >
            <CartesianGrid
              strokeDasharray="2 2"
              stroke="#4B5563"
              horizontal={false}
              vertical={true}
            />
            <XAxis
              type="number"
              domain={[0, 8]}
              ticks={[0, 2, 4, 6, 8]}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              axisLine={{ stroke: "#4B5563" }}
              tickLine={{ stroke: "#4B5563" }}
            />
            <YAxis
              dataKey="topic"
              type="category"
              width={110}
              tick={{ fill: "#FFFFFF", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value: number) => [value.toFixed(1), "Intensity"]}
              labelFormatter={(label) => `${label}`}
              contentStyle={{
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "0.375rem",
                padding: "0.75rem",
                color: "#FFFFFF",
              }}
              itemStyle={{ color: "#FFFFFF" }}
              labelStyle={{ color: "#D1D5DB", fontWeight: 500 }}
            />
            <Legend
              layout="horizontal"
              align="left"
              verticalAlign="bottom"
              iconType="circle"
              payload={Object.keys(emotionColors).map((emotion) => ({
                value: emotion.charAt(0).toUpperCase() + emotion.slice(1), // Capitalized
                type: "circle",
                color: emotionColors[emotion],
              }))}
              wrapperStyle={{
                paddingLeft: "10px",
                color: "#FFFFFF",
                fontSize: "12px",
              }}
            />

            <Bar
              dataKey="intensityValue"
              name="Intensity"
              radius={[0, 4, 4, 0]}
              barSize={24}
            >
              {sortedData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={emotionColors[entry.emotion.toLowerCase()] || "#6B7280"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* {recommendation && (
        <div className="mt-6 p-4 bg-gray-800 border border-gray-600 rounded-lg">
          <h4 className="text-sm font-medium text-amber-400 mb-2">Therapist Recommendation</h4>
          <p className="text-sm text-gray-200">{recommendation}</p>
        </div>
      )} */}
    </div>
  );
}
