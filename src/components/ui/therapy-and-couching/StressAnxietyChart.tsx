"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
interface StressAnxietyData {
  _id: string;
  conversationId: string;
  analysisTimeline: {
    timestamp: string;
    anxiety: number;
    stress: number;
    defensive_behaviour: number;
  }[];
  recommendation: string;
  chart_insight: string;
}

interface StressAnxietyChartProps {
  conversationId: string;
}

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface ApiState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

export function StressAnxietyChart({
  conversationId,
}: StressAnxietyChartProps) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [apiState, setApiState] = useState<ApiState<StressAnxietyData>>({
    data: null,
    status: "idle",
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!conversationId) return;

      setApiState((prev) => ({ ...prev, status: "loading" }));

      try {
        const apiUrl =
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/408247a3-4593-48a5-9a02-4ad730648f86";
        // console.log("Fetching data from:", apiUrl)
        // console.log("Request payload:", { conversationId })

        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ conversationId }),
        });

        // console.log("Response status:", response.status, response.statusText)

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Error response:", errorText);
          throw new Error(
            `HTTP error! status: ${response.status} - ${response.statusText}\n${errorText}`
          );
        }

        // First, get the response as text
        const responseText = await response.text();
        // console.log("Raw response:", responseText)

        // Then try to parse it as JSON
        let data;
        try {
          data = responseText ? JSON.parse(responseText) : null;
        } catch (error) {
          const parseError = error as Error;
          console.error("Failed to parse JSON:", parseError);
          throw new Error(
            `Invalid JSON response: ${
              parseError.message
            }\nResponse: ${responseText.substring(0, 200)}...`
          );
        }

        if (!data) {
          throw new Error("Empty response from server");
        }

        // console.log("Parsed data:", data)
        setApiState({ data, status: "succeeded", error: null });
      } catch (error) {
        console.error("Error in fetchData:", error);
        setApiState({
          data: null,
          status: "failed",
          error:
            error instanceof Error ? error.message : "Unknown error occurred",
        });
      }
    };

    fetchData();
  }, [conversationId]);

  // Format timestamp to show MM:SS
  const formatTimestamp = (timestamp: string) => {
    if (!timestamp) return "";

    // Handle different timestamp formats
    const parts = timestamp.split(":");
    // If we have at least minutes and seconds (MM:SS or HH:MM:SS)
    if (parts.length >= 2) {
      // If it's in HH:MM:SS format, take the last two parts
      if (parts.length === 3) {
        return `${parts[1]}:${parts[2]}`;
      }
      // If it's already in MM:SS format
      return timestamp;
    }

    // Fallback to original timestamp if format is unexpected
    return timestamp;
  };

  // Transform the data to match the chart's expected format
  const chartData =
    apiState.data?.analysisTimeline?.map((item) => ({
      time: formatTimestamp(item.timestamp),
      fullTime: item.timestamp, // Keep full timestamp for tooltip
      stress: item.stress,
      anxiety: item.anxiety,
      defensive: item.defensive_behaviour,
    })) || [];

  // Ensure we always show the first and last tick, and some in between
  const getVisibleTicks = (data: typeof chartData) => {
    if (data.length <= 5) return data.map((d) => d.time);

    const ticks = [];
    const step = Math.ceil(data.length / 5); // Show ~5 ticks

    // Always include first point
    ticks.push(data[0].time);

    // Add some middle points
    for (let i = step; i < data.length - 1; i += step) {
      ticks.push(data[i].time);
    }

    // Always include last point
    if (data.length > 1) {
      ticks.push(data[data.length - 1].time);
    }

    return ticks;
  };

  if (apiState.status === "loading") {
    return (
      <div className="text-center py-8">Loading stress and anxiety data...</div>
    );
  }

  if (apiState.status === "failed") {
    return (
      <div className="text-center py-8 text-red-500">
        Error loading stress and anxiety data: {apiState.error}
      </div>
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 mb-6">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <CardTitle className="text-white text-lg md:text-xl">
              7.1 – Detection of Stress, Anxiety, or Defensive Behavior
            </CardTitle>
            <div className="flex flex-wrap gap-2 md:gap-4 text-xs md:text-sm">
              <span className="flex items-center text-white gap-1 md:gap-2">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full"></div>
                <span>Stress</span>
              </span>
              <span className="flex items-center text-white gap-1 md:gap-2">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-yellow-500 rounded-full"></div>
                <span>Anxiety</span>
              </span>
              <span className="flex items-center text-white gap-1 md:gap-2">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full"></div>
                <span>Defensive behavior</span>
              </span>
            </div>
          </div>

            {/* Right Section (Filter + View More Info) */}
            <div className="flex items-center gap-4">
            <Dialog open={isSummaryOpen} onOpenChange={setIsSummaryOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white text-sm text-dark hover:text-gray-600 hover:bg-white"
                  onClick={() => setIsSummaryOpen(true)}
                >
                  View Summary
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white/5 backdrop-blur-md border border-white/20 max-w-2xl max-h-[90vh] flex flex-col">
                <DialogHeader>
                  <DialogTitle className="text-white text-lg font-semibold">
                    Session Summary
                  </DialogTitle>
                  <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <X className="h-4 w-4 text-white" />
                    <span className="sr-only">Close</span>
                  </DialogClose>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto px-1 py-2 -mx-2 space-y-6">
                  {apiState.data?.chart_insight && (
                    <div className="px-3">
                      <h3 className="text-white font-medium mb-2">Chart Insight</h3>
                      <div className="text-white/90 leading-relaxed whitespace-pre-line bg-white/5 p-4 rounded-lg border border-white/10">
                        {apiState.data.chart_insight}
                      </div>
                    </div>
                  )}
                  {apiState.data?.recommendation && (
                    <div className="px-3">
                      <h3 className="text-white font-medium mb-2">Recommendation</h3>
                      <div className="text-white/90 leading-relaxed whitespace-pre-line bg-white/5 p-4 rounded-lg border border-white/10">
                        {apiState.data.recommendation}
                      </div>
                    </div>
                  )}
                  {!apiState.data?.chart_insight && !apiState.data?.recommendation && (
                    <p className="text-gray-400 italic px-3">No insights available</p>
                  )}
                </div>

                <DialogFooter className="mt-4">
                  <Button
                    onClick={() => setIsSummaryOpen(false)}
                    variant="outline"
                    className="bg-white text-dark hover:bg-gray-100"
                  >
                    Close
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full ">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 14, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 10 }}
                tickMargin={8}
                minTickGap={10} // Reduced from 30 to fit more ticks
                interval={0} // Show all ticks
                ticks={getVisibleTicks(chartData)}
              />
              <YAxis
                domain={[0, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 10 }}
                label={{
                  value: "Intensity (%)",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#9CA3AF",
                  fontSize: 12,
                  textAnchor: "middle",
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(17, 24, 39, 0.95)",
                  borderColor: "rgba(255, 255, 255, 0.15)",
                  borderRadius: "0.5rem",
                  fontSize: "12px",
                  padding: "8px 12px",
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                }}
                labelStyle={{
                  color: "#E5E7EB",
                  fontWeight: 500,
                  marginBottom: "4px",
                }}
                labelFormatter={(label, payload) => {
                  if (!payload || payload.length === 0) return label;
                  const fullTime = payload[0]?.payload?.fullTime || label;
                  return `Time: ${fullTime}`;
                }}
                formatter={(value: number, name: string) => {
                  const formattedValue = `${Math.round(value)}%`;
                  return [formattedValue, name];
                }}
              />
              <Area
                type="monotone"
                dataKey="defensive"
                name="Defensive Behavior"
                stroke="#22c55e"
                fill="#22c55e"
                fillOpacity={0.2}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Area
                type="monotone"
                dataKey="anxiety"
                name="Anxiety"
                stroke="#eab308"
                fill="#F1E15B33"
                fillOpacity={0.2}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Area
                type="monotone"
                dataKey="stress"
                name="Stress"
                stroke="#ef4444"
                fill="#e2e910"
                fillOpacity={0.2}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {/* {apiState.data?.recommendation && (
          <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <h4 className="font-medium text-white mb-2">Recommendation</h4>
            <p className="text-sm text-gray-300">{apiState.data.recommendation}</p>
          </div>
        )} */}
      </CardContent>
    </Card>
  );
}
