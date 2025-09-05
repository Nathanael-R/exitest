"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface DetectionItem {
  detection: string;
  timestamp: string;
  suggestion: string;
  score: number;
}

interface ApiResponse {
  _id: string;
  conversationId: string;
  output: DetectionItem[];
}

export const DetectionUncertainty = ({
  conversationId,
}: {
  conversationId: string;
}) => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!conversationId) return;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/8df97896-0b37-4a64-af3e-6dda97bfcd03",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const responseText = await response.text();
        if (!responseText.trim()) {
          throw new Error('Empty response received from server');
        }

        let result;
        try {
          result = JSON.parse(responseText);
        } catch (parseError) {
          console.error('Failed to parse JSON response:', responseText);
          throw new Error('Invalid JSON response from server');
        }

        // Validate response structure
        if (!result || !Array.isArray(result.output)) {
          console.error('Invalid response structure:', result);
          throw new Error('Invalid response format from server - expected output array');
        }

        setData(result);
      } catch (err) {
        console.error("Error fetching detection data:", err);
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [conversationId]);

  if (loading) {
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

  if (error) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-red-400">
          Error loading detection data: {error}
        </CardContent>
      </Card>
    );
  }

  if (!data?.output?.length) {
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

  // Custom tick formatter to add percentage sign
  const renderPolarAngleAxisTick = ({ x, y, payload, cx, cy, ...rest }: any) => {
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
  const renderPolarRadiusAxisTick = (props: any) => {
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
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-gray-900/90 backdrop-blur-sm text-white text-xs p-2 rounded border border-white/10">
        <p className="font-medium">{payload[0].payload.emotion}</p>
        <p>{`${payload[0].value}%`}</p>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      {/* Detection Table - Full width on mobile, 8/12 on larger screens */}
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden lg:col-span-8">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-white text-lg sm:text-xl">
            8.3 – Detection of Uncertainty, Aggression, or Low Confidence
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            {/* Desktop Table */}
            <div className="hidden sm:block  h-[300px] md:h-[300px] lg:h-[350px] xl:h-[300px]">
              <div className="h-full overflow-y-auto overflow-x-auto pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs sm:text-sm">
                        Timestamp
                      </th>
                      <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs sm:text-sm">
                        Score
                      </th>
                      <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs sm:text-sm">
                        Detection
                      </th>
                      <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs sm:text-sm">
                        Suggestion
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.output.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-3 px-4 text-gray-300 text-xs sm:text-sm">
                          {item.timestamp}
                        </td>
                        <td className="py-3 px-4 text-white text-xs sm:text-sm">
                          <span className="py-3 px-4 text-white text-xs sm:text-sm">
                            {item.score}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="py-3 px-4 text-gray-300 text-xs sm:text-sm">
                            {item.detection}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-300 text-xs sm:text-sm">
                          {item.suggestion}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="sm:hidden space-y-3 p-4">
              {data.output.map((item, index) => (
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
