"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useMemo } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
// Types are provided via fetcher module hook

import { useDetectionUncertainty } from "@/data/hooks/useTraining";
import { TickItemTextProps } from "recharts/types/polar/PolarAngleAxis";
// (response type imported via hook if needed)

export const DetectionUncertainty = ({
  conversationId,
}: {
  conversationId: string;
}) => {
  const { data, isLoading, isError, error } = useDetectionUncertainty(conversationId);
  const output = useMemo(() => data?.output ?? [], [data]);

  if (isLoading) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="flex items-center justify-center h-32">
          <div className="animate-pulse text-gray-400">
            Loading detection data...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-red-400">
          Error loading detection data: {String((error as Error)?.message || error)}
        </CardContent>
      </Card>
    );
  }

  if (!output.length) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-gray-400">
          No detection data available for this session.
        </CardContent>
      </Card>
    );
  }
  // Prepare data for radar chart
  const radarData = [
    { emotion: 'Uncertainty', value: 75 },
    { emotion: 'Confidence', value: 25 },
  ];

  const renderPolarAngleAxisTick = (props: TickItemTextProps) => {
    const { x, y, payload, cx, cy, ...rest } = props;
    // Ensure x, y, cx, cy are numbers
    const xNum = typeof x === "number" ? x : 0;
    const yNum = typeof y === "number" ? y : 0;
    const cxNum = typeof cx === "number" ? cx : 0;
    const cyNum = typeof cy === "number" ? cy : 0;

    return (
      <text
        {...rest}
        x={xNum + (xNum - cxNum) / 10}
        y={yNum + (yNum - cyNum) / 10}
        fill="#9CA3AF"
        textAnchor="middle"
        fontSize={10}
        className="text-xs"
      >
        {payload?.value}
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
  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value?: number; payload?: { emotion: string } }[] }) => {
    if (!active || !payload || !payload.length) return null;

    const first = payload[0];
    return (
      <div className="bg-gray-900/90 backdrop-blur-xs text-white text-xs p-2 rounded border border-white/10">
        <p className="font-medium">{first?.payload?.emotion ?? '—'}</p>
        <p>{first?.value != null ? `${first.value}%` : '—'}</p>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden lg:col-span-8">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-white text-lg sm:text-xl">
            8.3 – Detection of Uncertainty, Aggression, or Low Confidence
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="hidden sm:block  h-[300px]  p-4">
              {(() => {
                const columns: InfoTableColumn<{
                  timestamp: string;
                  score: number;
                  detection: string;
                  suggestion: string;
                }, "timestamp" | "score" | "detection" | "suggestion">[] = [
                  { header: "Timestamp", accessor: "timestamp" },
                  { header: "Score", accessor: "score" },
                  { header: "Detection", accessor: "detection" },
                  { header: "Suggestion", accessor: "suggestion" },
                ];

                const rows = output.map((item) => ({
                  timestamp: item.timestamp,
                  score: item.score,
                  detection: item.detection,
                  suggestion: item.suggestion,
                }));

                return <InfoTable columns={columns} data={rows} className="bg-white/5 h-full" />;
              })()}
            </div>

            <div className="sm:hidden space-y-3 p-4">
              {output.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 rounded-lg p-4 border border-white/10"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-gray-300">
                      {item.timestamp}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.score > 0.7 ? 'bg-red-900/50 text-red-200' :
                      item.score > 0.4 ? 'bg-yellow-900/50 text-yellow-200' :
                      'bg-green-900/50 text-green-200'
                    }`}>
                      {item.detection}
                    </span>
                  </div>
                  <div className="mt-2">
                    <p className="text-xs text-gray-400">{item.suggestion}</p>
                    <p className="text-sm text-gray-300 mt-2">
                      Score: {item.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Radar Chart - Full width on mobile, 4/12 on larger screens */}
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden lg:col-span-4">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-white text-lg sm:text-xl">
            Detection Summary
          </CardTitle>
        </CardHeader>
        <CardContent className=" pt-0 px-0 p-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#374151" gridType="circle" />
                <PolarAngleAxis
                  dataKey="emotion"
                  tick={renderPolarAngleAxisTick}
                  tickLine={false}
                  axisLineType="circle"
                />
                <PolarRadiusAxis
                  angle={60}
                  domain={[0, 100]}
                  tickCount={6}
                  tick={renderPolarRadiusAxisTick}
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                  type="number"
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Radar
                  name="Detection"
                  dataKey="value"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                  dot={{
                    fill: "#3B82F6",
                    strokeWidth: 2,
                    r: 3,
                  }}
                  activeDot={{
                    fill: "#3B82F6",
                    stroke: "#fff",
                    strokeWidth: 2,
                    r: 4,
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="  backdrop-blur-md bg-white/20 ">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700"></div>
                </div>
              </div>

              <div className=" flex justify-center p-4 ">
                <div className="flex items-center">
                  <div>
                    <h3 className="text-sm font-semibold text-white text-center">

                    Verbal hesitation and Closed body posture                    </h3>
                  </div>
                </div>
              </div>
            </div>
          {/* <p className="text-xs text-gray-400 mt-2 text-center sm:text-left">
            Detection confidence levels across different metrics
          </p> */}
        </CardContent>
      </Card>
    </div>
  );
};
