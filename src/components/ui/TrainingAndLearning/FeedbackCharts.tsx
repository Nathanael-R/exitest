"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

interface LineTooltipEntry { name: string; value: number; color: string }
const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: LineTooltipEntry[]; label?: string }) => {
  if (active && payload && payload.length && label) {
    return (
      <div className="bg-gray-800/95 backdrop-blur-md p-3 rounded-lg border border-white/10 text-sm">
        <p className="text-gray-300 mb-1">Time: {label}</p>
        {payload.map((entry, index) => (
          <p key={`tooltip-${index}`} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const feedbackData = [
  { time: "00:00", posture: 80, tone: 30, expression: 25 },
  { time: "01:00", posture: 85, tone: 45, expression: 30 },
  { time: "02:00", posture: 60, tone: 65, expression: 35 },
  { time: "03:00", posture: 75, tone: 55, expression: 40 },
  { time: "04:00", posture: 70, tone: 50, expression: 45 },
];

// Removed unused static salesData constant

export const RealTimeFeedbackChart = () => (
  <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden mb-6">
    <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
      <CardTitle className="text-white text-lg sm:text-xl">
        8.2 – Real-Time Feedback
      </CardTitle>
      <div className="flex flex-wrap gap-4 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full shrink-0"></div>
          <span className="text-sm text-gray-300 whitespace-nowrap">
            Posture
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full shrink-0"></div>
          <span className="text-sm text-gray-300 whitespace-nowrap">Tone</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full shrink-0"></div>
          <span className="text-sm text-gray-300 whitespace-nowrap">
            Expression
          </span>
        </div>
      </div>
    </CardHeader>
    <CardContent className="px-4 sm:px-6 pb-6 pt-0">
      <div className="h-64 sm:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={feedbackData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="time"
              stroke="#9CA3AF"
              fontSize={10}
              tickMargin={8}
              tickLine={false}
            />
            <YAxis
              stroke="#9CA3AF"
              fontSize={10}
              domain={[0, 100]}
              width={30}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "transparent" }}
              wrapperStyle={{
                background: "transparent",
                border: "none",
                boxShadow: "none",
              }}
            />
            <Line
              type="monotone"
              dataKey="posture"
              stroke="#10B981"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="tone"
              stroke="#F59E0B"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="expression"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
);
