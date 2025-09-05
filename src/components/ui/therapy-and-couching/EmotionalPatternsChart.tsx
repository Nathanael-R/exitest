"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { Button } from "@/components/ui/button";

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

interface EmotionalMapItem {
  minute: string;
  emotion: string;
  intensity: number;
}

interface EmotionalPatternsData {
  conversationId: string;
  summary: string;
  emotionalMap: EmotionalMapItem[];
  _id: string;
  id: string;
}

interface EmotionalPatternsChartProps {
  conversationId: string;
}

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface ApiState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

// Extract unique emotions from the emotional map
const extractEmotions = (
  emotionalMap: EmotionalMapItem[] | undefined | null
): string[] => {
  const emotions = new Set<string>();

  // Handle null/undefined or empty array
  if (
    !emotionalMap ||
    !Array.isArray(emotionalMap) ||
    emotionalMap.length === 0
  ) {
    return [];
  }

  // Safely process each item
  emotionalMap.forEach((item) => {
    if (item && item.emotion && typeof item.emotion === "string") {
      emotions.add(item.emotion.toLowerCase());
    }
  });

  return Array.from(emotions);
};

// Group emotions by type and calculate their intensity per time segment
const groupEmotionsByType = (emotionalMap: EmotionalMapItem[]) => {
  if (!emotionalMap?.length)
    return { emotions: [], timeSegments: [], emotionData: new Map() };

  // Get all unique emotions from the data
  const emotions = extractEmotions(emotionalMap);

  // Create time segments based on the data range
  const allMinutes = emotionalMap.map((item) => {
    const [hours, minutes] = item.minute.split(":").map(Number);
    return hours * 60 + minutes;
  });
  const minTime = Math.min(...allMinutes);
  const maxTime = Math.max(...allMinutes);

  // Create time segments every 5 minutes within the data range
  const timeSegments: string[] = [];
  for (
    let min = Math.floor(minTime / 60) * 60;
    min <= Math.ceil(maxTime / 60) * 60;
    min += 5
  ) {
    const hours = Math.floor(min / 60);
    const mins = min % 60;
    timeSegments.push(
      `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`
    );
  }

  // Create a map of emotions with their data
  const emotionData = new Map<string, number[]>();

  // Initialize with zeros for all time segments
  emotions.forEach((emotion: string) => {
    emotionData.set(emotion, new Array(timeSegments.length).fill(0));
  });

  // Fill in the data from the emotional map
  emotionalMap.forEach((item) => {
    // Convert time to minutes since start (e.g., '00:18' -> 18)
    const [hours, minutes] = item.minute.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;

    // Find which 10-minute segment this time falls into (0-6 segments for 60 minutes)
    const timeIndex = Math.floor(totalMinutes / 10);

    if (timeIndex >= 0 && timeIndex < 7) {
      // Ensure it's within our 7 segments (0-6)
      // Map similar emotions to our standard set
      let emotion = item.emotion;
      if (
        emotion.toLowerCase().includes("happy") ||
        emotion.toLowerCase().includes("positive")
      ) {
        emotion = "Happy";
      } else if (
        emotion.toLowerCase().includes("sad") ||
        emotion.toLowerCase().includes("contemplation")
      ) {
        emotion = "Sad";
      } else if (
        emotion.toLowerCase().includes("confus") ||
        emotion.toLowerCase().includes("surprise")
      ) {
        emotion = "Surprised";
      } else if (
        emotion.toLowerCase().includes("angry") ||
        emotion.toLowerCase().includes("distress") ||
        emotion.toLowerCase().includes("frustration")
      ) {
        emotion = "Angry";
      }

      const currentData = emotionData.get(emotion) || [];
      // Only update if this intensity is higher than what's already there
      if (Math.round(item.intensity * 100) > (currentData[timeIndex] || 0)) {
        currentData[timeIndex] = Math.round(item.intensity * 100);
        emotionData.set(emotion, currentData);
      }
    }
  });

  // Convert to the expected format
  return Array.from(emotionData.entries()).map(([emotion, data], index) => {
    // Ensure we have enough data points
    const paddedData = Array(timeSegments.length)
      .fill(0)
      .map((_, i) => data[i] || 0);

    return {
      emotion,
      data: paddedData,
      color: getColorForEmotion(emotion, index),
    };
  });
};

// Get color for each emotion (using a light, pastel color scheme)
const getColorForEmotion = (emotion: string, index: number) => {
  // Map specific emotions to match the image colors exactly
  const emotionToColor: Record<string, string> = {
    happy: "#FF4D6D", // Red/pink as shown in image
    sad: "#4A9EFF", // Blue as shown in image
    angry: "#00D084", // Green as shown in image
    surprised: "#FFD93D", // Yellow as shown in image
    fear: "#8B5CF6",
    disgust: "#EC4899",
    neutral: "#6B7280",
    contempt: "#F97316",
    "positive shift": "#FF4D6D",
    "potential distress": "#00D084",
    "confusion / surprise": "#FFD93D",
    contemplation: "#4A9EFF",
  };

  // Try to match the emotion name first, then fall back to index-based colors
  const lowerEmotion = emotion.toLowerCase();
  return (
    emotionToColor[lowerEmotion] ||
    [
      "#FF4D6D", // Red/pink for Happy
      "#4A9EFF", // Blue for Sad
      "#00D084", // Green for Angry
      "#FFD93D", // Yellow for Surprised
      "#8B5CF6",
      "#EC4899",
      "#F97316",
      "#14B8A6",
    ][index % 8] ||
    "#6B7280"
  );
};

// Get bar color based on intensity
const getBarColor = (intensity: number, index: number) => {
  return getColorForEmotion("", index);
};

// Helper function to parse time string to minutes
const parseTimeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

// Helper function to format minutes to time string
const formatMinutesToTime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, "0")}:${mins
    .toString()
    .padStart(2, "0")}`;
};

const prepareChartData = (emotionalMap: EmotionalMapItem[]) => {
  if (!emotionalMap?.length) return [];

  // Normalize data
  const dataWithMinutes = emotionalMap.map((item) => ({
    ...item,
    minutes: parseTimeToMinutes(item.minute),
    emotion: item.emotion.toLowerCase(),
    intensity: Math.round(item.intensity * 100),
  }));

  // Get all unique emotions and time points
  const emotions = [...new Set(dataWithMinutes.map((item) => item.emotion))];
  const timePoints = [
    ...new Set(dataWithMinutes.map((item) => item.minutes)),
  ].sort((a, b) => a - b);

  // If we have less than 2 time points, duplicate the only point to create a line
  if (timePoints.length === 1) {
    timePoints.push(timePoints[0] + 5); // Add a point 5 minutes later
  }

  // Create a map for quick lookup with proper typing
  type EmotionMap = Map<number, number>; // minutes -> intensity
  const emotionMap = new Map<string, EmotionMap>();

  dataWithMinutes.forEach((item) => {
    if (!emotionMap.has(item.emotion)) {
      emotionMap.set(item.emotion, new Map());
    }
    const emotionMinutes = emotionMap.get(item.emotion);
    if (emotionMinutes) {
      emotionMinutes.set(item.minutes, item.intensity);
    }
  });

  // Build chart data with all time points
  const chartData = timePoints.map((minutes) => {
    // Initialize with all emotions set to 0
    const timeData: Record<string, any> = {
      time: formatMinutesToTime(minutes),
      minutes,
    };

    // Initialize all emotions to 0 first
    emotions.forEach((emotion) => {
      timeData[emotion] = 0;
    });

    // For each emotion, set its intensity at this time point
    emotions.forEach((emotion) => {
      const emotionData = emotionMap.get(emotion);
      if (emotionData) {
        // If we have data for this emotion at this exact time, use it
        if (emotionData.has(minutes)) {
          timeData[emotion] = emotionData.get(minutes);
        }
        // Otherwise, find the closest previous data point
        else {
          const prevTimes = Array.from(emotionData.keys())
            .filter((t) => t <= minutes)
            .sort((a, b) => b - a); // Sort descending to get the closest previous time

          if (prevTimes.length > 0) {
            timeData[emotion] = emotionData.get(prevTimes[0]) || 0;
          }
        }
      }
    });

    return timeData;
  });

  return chartData;
};

export function EmotionalPatternsChart({
  conversationId,
}: EmotionalPatternsChartProps) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [apiState, setApiState] = useState<ApiState<EmotionalPatternsData>>({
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
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/9364d713-8c1f-40c1-a4f6-b337b627044b";
        // console.log("Fetching emotional patterns from:", apiUrl)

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

        const responseText = await response.text();
        // console.log("Raw response:", responseText)

        let data;
        try {
          data = responseText ? JSON.parse(responseText) : null;
        } catch (error) {
          console.error("Failed to parse JSON:", error);
          throw new Error(
            `Invalid JSON response: ${
              error instanceof Error ? error.message : "Unknown error"
            }`
          );
        }

        if (!data) {
          throw new Error("Empty response from server");
        }

        // console.log("Parsed emotional patterns data:", data)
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


  
  
  if (apiState.status === "loading") {
    return (
      <div className="text-center py-8">Loading emotional patterns data...</div>
    );
  }

  if (apiState.status === "failed") {
    return (
      <div className="text-center py-8 text-red-500">
        Error loading emotional patterns: {apiState.error}
      </div>
    );
  }

  if (
    !apiState.data ||
    !apiState.data.emotionalMap ||
    !Array.isArray(apiState.data.emotionalMap)
  ) {
    return (
      <div className="text-center py-8 text-yellow-500">
        No emotional data available for this session.
      </div>
    );
  }

  const emotions = extractEmotions(apiState.data.emotionalMap);
  const chartData = prepareChartData(apiState.data.emotionalMap);

  // If no emotions found after processing
  if (emotions.length === 0) {
    return (
      <div className="text-center py-8 text-yellow-500">
        No valid emotion data found in the session.
      </div>
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 mb-6">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <CardTitle className="text-lg md:text-xl text-white">
              7.2 – Mapping Emotional Patterns Throughout a Session
            </CardTitle>
            <p className="text-sm text-gray-400">
              Tracks emotional intensity and type over time to reveal recurring
              patterns, escalation points, and moments of relief.
            </p>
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

                <div className="flex-1 overflow-y-auto px-1 py-2 -mx-2">
                  <div className="px-3">
                    {apiState.data?.summary ? (
                      <div className="text-white/90 leading-relaxed whitespace-pre-line">
                        {apiState.data.summary}
                      </div>
                    ) : (
                      <p className="text-gray-400 italic">No summary available</p>
                    )}
                  </div>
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
        <div className="flex flex-wrap gap-4 text-sm mt-4">
          {emotions.map((emotion, index) => (
            <div key={emotion} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: getColorForEmotion(emotion, index),
                }}
              />
              <span className="text-white text-sm capitalize">
                {emotion.replace(/([a-z])([A-Z])/g, "$1 $").toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="2 2"
                stroke="rgba(255, 255, 255, 0.2)"
                vertical={false}
              />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 12 }}
                tickMargin={8}
                minTickGap={30}
                interval="preserveStartEnd"
                ticks={(() => {
                  // Show approximately 6 ticks on the x-axis
                  const tickCount = Math.min(6, chartData.length);
                  const step = Math.max(
                    1,
                    Math.floor(chartData.length / tickCount)
                  );
                  return chartData
                    .filter(
                      (_, i) => i % step === 0 || i === chartData.length - 1
                    )
                    .map((item) => item.time);
                })()}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 12 }}
                tickMargin={8}
                domain={[0, 100]}
                label={{
                  value: "Intensity (%)",
                  angle: -90,
                  position: "insideLeft",
                  style: {
                    textAnchor: "middle",
                    fill: "rgba(255, 255, 255, 0.6)",
                    fontSize: 12,
                  },
                  offset: -10,
                }}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload || !payload.length) return null;

                  return (
                    <div className="bg-gray-800 p-4 border border-gray-700 rounded-lg shadow-lg">
                      <p className="font-medium text-white mb-2">
                        Time: {label}
                      </p>
                      <div className="space-y-1">
                        {payload.map((entry, index) => (
                          <div
                            key={`item-${index}`}
                            className="flex items-center"
                          >
                            <div
                              className="w-3 h-3 rounded-full mr-2"
                              style={{ backgroundColor: entry.color }}
                            />
                            <span className="text-sm text-white">
                              {entry.name}:{" "}
                              <span className="font-medium">
                                {entry.value}%
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }}
              />
              {emotions.map((emotion, index) => {
                const color = getColorForEmotion(emotion, index);
                return (
                  <Line
                    key={emotion}
                    type="monotone"
                    dataKey={emotion}
                    name={emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                    stroke={color}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{
                      r: 4,
                      fill: color,
                      stroke: "#fff",
                      strokeWidth: 1.5,
                    }}
                    connectNulls={true}
                    isAnimationActive={true}
                    animationDuration={1500}
                    animationEasing="ease-out"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray=""
                    strokeDashoffset={0}
                    strokeOpacity={1}
                    strokeMiterlimit={4}
                  />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
