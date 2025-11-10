import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEmotionalIntensity } from "@/data/hooks/useTherapy";
import { Loader, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { EmotionalIntensityTopic } from "@/data/fetchers/therapy-fetchers";
import { TherapyStateCard } from "./TherapyStateCard";

interface EmotionalIntensityChartProps {
  conversationId: string;
}

const COLORS = [
  { stroke: "#EF4444", fill: "#EF4444" }, // Red
  { stroke: "#3B82F6", fill: "#3B82F6" }, // Blue
  { stroke: "#10B981", fill: "#10B981" }, // Green
];

export function EmotionalIntensityChart({
  conversationId,
}: EmotionalIntensityChartProps) {
  const { t } = useTranslation();
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEmotionalIntensity(conversationId);

  const topicClusters = data?.[0]?.topicClusters ?? [];
  const recommendation = data?.[0]?.recommendation ?? "";
  const errorMessage = isError
    ? error instanceof Error
      ? error.message
      : t("common.error")
    : null;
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
  const titleText = `7.5 – ${t("workflows.therapy.sections.sixth.title")}`;

  // Custom tick formatter to add percentage sign
  interface PolarTickProps {
    x: number;
    y: number;
    cx: number;
    cy: number;
    payload: { value: string | number };
    [key: string]: unknown;
  }

  const renderPolarAngleAxisTick = ({
    x,
    y,
    payload,
    cx,
    cy,
    ...rest
  }: PolarTickProps) => {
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
  const renderPolarRadiusAxisTick = (props: PolarTickProps) => {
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
        {payload.value === 100 ? "100" : `${payload.value}`}
      </text>
    );
  };

  // Custom tooltip
  interface TooltipPayloadItem {
    value: number;
    payload: { emotion: string };
  }

  interface TooltipProps {
    active?: boolean;
    payload?: TooltipPayloadItem[];
  }

  const CustomTooltip = ({ active, payload }: TooltipProps) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-gray-900/90 backdrop-blur-xs text-white text-xs p-2 rounded border border-white/10">
        <p className="font-medium">{payload[0].payload.emotion}</p>
        <p>{`${payload[0].value}%`}</p>
      </div>
    );
  };

  // Transform data for radar chart
  const getRadarData = (topic: EmotionalIntensityTopic) => {
    return [
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.sad"),
        value: Number(topic.sad),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.excited"),
        value: Number(topic.excited),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.confused"),
        value: Number(topic.confused),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.disappointed"),
        value: Number(topic.disappointed),
      },
      {
        emotion: t("workflows.therapy.sections.sixth.emotions.scared"),
        value: Number(topic.scared),
      },
    ];
  };

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.sixth.loadingMessage",
          "Mapping emotional intensity clusters."
        )}
        details={t(
          "workflows.therapy.sections.sixth.loadingDetails",
          "We’re stitching together each topic’s emotional profile."
        )}
      />
    );
  }

  if (isError) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.sixth.errorTitle",
          "We couldn’t load the emotional intensity map"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.sixth.errorBody",
                "The emotional intensity service paused unexpectedly. Try again to rebuild the radar."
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

  if (topicClusters.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.sixth.emptyState",
          "We didn’t detect any topic clusters for this session."
        )}
        details={t(
          "workflows.therapy.sections.sixth.emptyAction",
          "Refresh or rerun analysis to populate the radar chart."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">
          7.5 – {t("workflows.therapy.sections.sixth.title")}
        </CardTitle>
        <CardDescription className="text-white/80">
          {t("admin.xtm.selection.sections.7.5.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {topicClusters.map((topic, index) => (
            <div key={index} className="text-center">
              <div className=" bg-white/10 border mb-3 border-white/10 rounded-xl p-3">
                <h3 className="text-lg font-medium text-white ">
                  {t("workflows.therapy.sections.sixth.topic")} {index + 1}:{" "}
                  {topic.topic}
                </h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={getRadarData(topic)}>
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
                      name={topic.topic}
                      dataKey="value"
                      stroke={COLORS[index % COLORS.length].stroke}
                      fill={COLORS[index % COLORS.length].fill}
                      fillOpacity={0.2}
                      strokeWidth={2}
                      dot={{
                        fill: COLORS[index % COLORS.length].stroke,
                        strokeWidth: 2,
                        r: 3,
                      }}
                      activeDot={{
                        fill: COLORS[index % COLORS.length].stroke,
                        stroke: "#fff",
                        strokeWidth: 2,
                        r: 4,
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>

        {recommendation && (
          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <h4 className="text-sm font-medium text-blue-400 mb-2">
              {t(
                "workflows.therapy.sections.sixth.recommendationTitle",
                "Recommendation"
              )}
            </h4>
            <p className="text-sm text-gray-300">{recommendation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
