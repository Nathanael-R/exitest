import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEmotionalPatterns } from "@/data/hooks/useTherapy";
import { Loader, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TherapyStateCard } from "./TherapyStateCard";

interface EmotionalMapItem {
  minute: string;
  emotion: string;
  intensity: number;
}

// Types come from API; local helpers operate on EmotionalMapItem

interface EmotionalPatternsChartProps {
  conversationId: string;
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

const getColorForEmotion = (emotion: string, index: number) => {
  const emotionToColor: Record<string, string> = {
    happy: "#FF4D6D", 
    sad: "#4A9EFF", 
    angry: "#00D084", 
    surprised: "#FFD93D",
  };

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
// Note: unused helper removed after refactor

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
    const timeData: { [key: string]: number | string } = {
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
          timeData[emotion] = emotionData.get(minutes) ?? 0;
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
  const { data, isLoading, isError, error, refetch, isFetching } =
    useEmotionalPatterns(conversationId);
  const { t } = useTranslation();
  const isRetrying = !isLoading && isFetching;
  const actionIcon = isRetrying ? (
    <Loader className="h-4 w-4 animate-spin" aria-hidden="true" />
  ) : (
    <RefreshCcw className="h-4 w-4" aria-hidden="true" />
  );
  const retryLabel = isRetrying
    ? t("common.retrying", "Retrying...")
    : t("common.retry", "Try again");
  const refreshLabel = isRetrying
    ? t("common.refreshing", "Refreshing...")
    : t("common.refresh", "Refresh data");
  const errorMessage = String((error as Error)?.message ?? t("common.error"));
  const titleText = `7.2 – ${t("workflows.therapy.sections.second.title")}`;
  const subtitleText = t("workflows.therapy.sections.second.subtitle");

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.second.loadingMessage",
          "Preparing the emotional pattern lines."
        )}
        details={t(
          "workflows.therapy.sections.second.loadingDetails",
          "We’re mapping each emotion across the session transcript."
        )}
      />
    );
  }

  if (isError) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.second.errorState.title",
          "We couldn't load the emotional patterns"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.second.errorBody",
                "Something interrupted the emotional pattern request. Please try again."
              )}
            </span>
            {errorMessage ? (
              <span className="mt-3 block rounded-md bg-red-950/30 px-3 py-2 text-xs text-red-100/80">
                {errorMessage}
              </span>
            ) : null}
          </>
        }
        actionLabel={retryLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  const emotionalMap = Array.isArray(data?.[0]?.emotionalMap)
    ? (data?.[0]?.emotionalMap as EmotionalMapItem[])
    : undefined;

  if (!emotionalMap || emotionalMap.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.second.emptyState",
          "No emotional data is available for this session yet."
        )}
        details={t(
          "workflows.therapy.sections.second.emptyAction",
          "Refresh or rerun the simulation to capture emotional patterns."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  const emotions = extractEmotions(emotionalMap);
  const chartData = prepareChartData(emotionalMap);

  // If no emotions found after processing
  if (emotions.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.second.noEmotionData",
          "No valid emotion data was found in the session."
        )}
        details={t(
          "workflows.therapy.sections.second.noEmotionAction",
          "Once more emotion cues are detected, you’ll see them mapped here."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 mb-6">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl text-white">
          7.2 – {t('workflows.therapy.sections.second.title')}
        </CardTitle>
        <p className="text-sm text-gray-400">
          {t('workflows.therapy.sections.second.subtitle')}
        </p>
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
                        {t("xtm.time", "Time")}: {label}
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
