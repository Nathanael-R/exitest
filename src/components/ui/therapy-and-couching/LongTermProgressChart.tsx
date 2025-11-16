import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLongTermProgress } from "@/data/hooks/useTherapy";
import { TherapyStateCard } from "./TherapyStateCard";
import { Loader, RefreshCcw } from "lucide-react";
import dayjs from "dayjs";
import localizedFormat from "dayjs/plugin/localizedFormat";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "dayjs/locale/es";
import "dayjs/locale/de";

dayjs.extend(localizedFormat);

interface SessionData {
  conversationId: string;
  user_id: string;
  date: string;
  emotionCounts: Record<string, number>;
  peakEmotion: {
    emotion: string;
    confidence: number;
  };
  avgConfidence: number;
}

interface ChartDataPoint {
  time: number;
  date: string;
  conversationId: string;
  totalEmotions: number;
  peakEmotion: string;
  peakConfidence: number;
  avgConfidence: number;
  [key: string]: number | string;
}

import { useTranslation } from "react-i18next";

interface LongTermProgressChartProps {
  conversationId: string;
  sessionNumber?: number | null;
}

const BASE_CHART_FIELDS = new Set([
  "time",
  "date",
  "conversationId",
  "totalEmotions",
  "peakEmotion",
  "peakConfidence",
  "avgConfidence",
]);

const DEFAULT_COLORS = {
  happy: "#22c55e",
  neutral: "#a3a3a3",
  confused: "#f43f5e",
  frustrated: "#ef4444",
  concerned: "#eab308",
  engaged: "#3b82f6",
  skeptical: "#8b5cf6",
  decisive: "#14b8a6",
  enthusiastic: "#f97316",
  angry: "#dc2626",
  surprised: "#8b5cf6",
  curious: "#06b6d4",
  hesitant: "#a3a3a3",
  pensive: "#a3a3a3",
  overwhelmed: "#d946ef",
  avgConfidence: "#ffffff",
} as const;

const getEmotionColor = (emotion: string): string => {
  if (emotion in DEFAULT_COLORS) {
    return DEFAULT_COLORS[emotion as keyof typeof DEFAULT_COLORS];
  }
  const colors = [
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#14b8a6",
    "#6366f1",
    "#f97316",
    "#06b6d4",
    "#a855f7",
  ];
  let hash = 0;
  for (let i = 0; i < emotion.length; i++) {
    hash = (hash << 5) - hash + emotion.charCodeAt(i);
    hash = hash & hash;
  }
  return colors[Math.abs(hash) % colors.length];
};

const getContrastingTextColor = (hexColor: string) => {
  const sanitized = hexColor.replace("#", "");
  if (sanitized.length !== 6) return "#111827";

  const r = parseInt(sanitized.substring(0, 2), 16);
  const g = parseInt(sanitized.substring(2, 4), 16);
  const b = parseInt(sanitized.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.6 ? "#111827" : "#F9FAFB";
};

const SESSION_OPTIONS: number[] = [1, 2, 3, 5, 7, 10];
const DEFAULT_MAX_SESSION_OPTION = SESSION_OPTIONS[SESSION_OPTIONS.length - 1];

const toNumber = (input?: number | string) => {
  if (typeof input === "number") return input;
  if (typeof input === "string") {
    const parsed = Number(input);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

const dedupeEntriesByPercentage = <T extends { value: number }>(
  entries: T[]
): T[] => {
  const seen = new Set<number>();
  const unique: T[] = [];

  entries.forEach((entry) => {
    const percentage = Math.round(entry.value);
    if (!seen.has(percentage)) {
      seen.add(percentage);
      unique.push(entry);
    }
  });

  return unique;
};

const parseDateLikeValue = (input: unknown): Date | null => {
  if (input === null || input === undefined) return null;

  if (input instanceof Date && !Number.isNaN(input.getTime())) {
    return input;
  }

  const raw = typeof input === "number" ? String(input) : String(input).trim();
  if (!raw) return null;

  const numeric = Number(raw);
  if (Number.isFinite(numeric)) {
    const needsSecondsConversion = raw.length <= 12 || raw.includes(".");
    const milliseconds = needsSecondsConversion ? numeric * 1000 : numeric;
    const date = new Date(milliseconds);
    if (!Number.isNaN(date.getTime())) {
      return date;
    }
  }

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const SUPPORTED_DAYJS_LOCALES = new Set(["en", "es", "de"]);

const resolveDayjsLocale = (language?: string): string => {
  if (!language) return "en";
  const normalized = language.toLowerCase();
  if (SUPPORTED_DAYJS_LOCALES.has(normalized)) return normalized;
  const short = normalized.split("-")[0];
  if (SUPPORTED_DAYJS_LOCALES.has(short)) return short;
  return "en";
};

const formatTooltipDate = (input: unknown, locale: string): string => {
  const date = parseDateLikeValue(input);
  if (!date) {
    return typeof input === "string" ? input : "";
  }
  return dayjs(date).locale(locale).format("LLL");
};

export function LongTermProgressChart({
  conversationId,
  sessionNumber = 4,
}: LongTermProgressChartProps) {
  // State for user-controlled filters
  const [selectedEmotion, setSelectedEmotion] = useState<string>("all");
  const [hasUserSelectedSessions, setHasUserSelectedSessions] = useState(false);
  const parsedSessionProp = Number(sessionNumber ?? 0);
  const initialSessionCount = SESSION_OPTIONS.some(
    (option) => option === parsedSessionProp
  )
    ? parsedSessionProp
    : DEFAULT_MAX_SESSION_OPTION;
  const [selectedSessionCount, setSelectedSessionCount] =
    useState<number>(initialSessionCount);
  const {
    data: apiData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useLongTermProgress(conversationId, selectedSessionCount ?? 1);

  const { t, i18n } = useTranslation();
  const tooltipLocale = useMemo(
    () => resolveDayjsLocale(i18n.language),
    [i18n.language]
  );
  const titleText = `7.3 – ${t("workflows.therapy.sections.third.title")}`;
  const subtitleText = t("workflows.therapy.sections.third.subtitle");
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
  const errorMessage =
    error instanceof Error ? error.message : t("common.error");
  const currentSessionCount = useMemo(() => {
    const sessions = apiData?.[0]?.data;
    return Array.isArray(sessions) ? sessions.length : undefined;
  }, [apiData]);

  useEffect(() => {
    setHasUserSelectedSessions(false);
  }, [conversationId]);

  const sessionOptions = useMemo(() => {
    if (
      typeof currentSessionCount === "number" &&
      currentSessionCount > 0 &&
      currentSessionCount < DEFAULT_MAX_SESSION_OPTION
    ) {
      const options = SESSION_OPTIONS.filter(
        (option) => option < currentSessionCount
      );
      options.push(currentSessionCount);
      return Array.from(new Set(options)).sort((a, b) => a - b);
    }
    return [...SESSION_OPTIONS];
  }, [currentSessionCount]);

  useEffect(() => {
    if (hasUserSelectedSessions) {
      return;
    }

    if (typeof currentSessionCount === "undefined") {
      return;
    }

    if (sessionNumber != null) {
      const normalizedProp = Number(sessionNumber);
      if (!Number.isFinite(normalizedProp)) {
        return;
      }

      const normalizedTarget = sessionOptions.includes(normalizedProp)
        ? normalizedProp
        : sessionOptions[sessionOptions.length - 1] ??
          DEFAULT_MAX_SESSION_OPTION;

      if (normalizedTarget && normalizedTarget !== selectedSessionCount) {
        setSelectedSessionCount(normalizedTarget);
      }
    }
  }, [
    sessionNumber,
    sessionOptions,
    selectedSessionCount,
    hasUserSelectedSessions,
    currentSessionCount,
  ]);

  useEffect(() => {
    if (typeof currentSessionCount === "undefined") {
      return;
    }

    if (!sessionOptions.includes(selectedSessionCount)) {
      const fallback =
        sessionOptions[sessionOptions.length - 1] ?? DEFAULT_MAX_SESSION_OPTION;
      if (fallback && fallback !== selectedSessionCount) {
        setSelectedSessionCount(fallback);
      }
    }
  }, [sessionOptions, selectedSessionCount, currentSessionCount]);
  const mapSessionToChartData = (
    sessionData: SessionData[]
  ): ChartDataPoint[] => {
    if (!sessionData || !Array.isArray(sessionData)) {
      return [];
    }
    return sessionData
      .map((session, index) => {
        const emotionCounts = session.emotionCounts || {};

        const totalCount = Object.values(emotionCounts).reduce(
          (sum, count) => sum + Number(count || 0),
          0
        );

        const emotionPercentages = Object.entries(emotionCounts).reduce(
          (acc, [emotion, count]) => {
            const percentage =
              totalCount > 0
                ? Math.round((Number(count || 0) / totalCount) * 100)
                : 0;
            acc[emotion] = percentage;
            return acc;
          },
          {} as Record<string, number>
        );

        let peakEmotion = "";
        let peakConfidence = 0;
        Object.entries(emotionPercentages).forEach(([emotion, percentage]) => {
          if (percentage > peakConfidence) {
            peakEmotion = emotion;
            peakConfidence = percentage;
          }
        });

        return {
          time: index + 1,
          date: session.date || new Date().toISOString(),
          conversationId: session.conversationId,
          ...emotionPercentages,
          totalEmotions: totalCount,
          peakEmotion: session.peakEmotion?.emotion || peakEmotion,
          peakConfidence:
            Math.round((session.peakEmotion?.confidence || 0) * 100) ||
            peakConfidence,
          avgConfidence: Math.round((session.avgConfidence || 0) * 100),
        };
      })
      .filter(Boolean) as ChartDataPoint[];
  };

  // Derive chart data directly from API data and user selections
  const allData = useMemo<ChartDataPoint[]>(() => {
    const mapped = mapSessionToChartData(apiData?.[0]?.data ?? []);
    if (!mapped.length) return [];
    return mapped.slice(Math.max(0, mapped.length - selectedSessionCount));
  }, [apiData, selectedSessionCount]);

  const chartData = useMemo<ChartDataPoint[]>(() => {
    // Reindex the time after slicing
    return allData.map((item, index) => ({ ...item, time: index + 1 }));
  }, [allData]);

  const emotionKeys = useMemo(() => {
    if (!chartData.length) return [] as string[];

    const keys = new Set<string>();
    chartData.forEach((session) => {
      Object.entries(session).forEach(([key, value]) => {
        if (!BASE_CHART_FIELDS.has(key) && typeof value === "number") {
          keys.add(key);
        }
      });
    });

    return Array.from(keys);
  }, [chartData]);

  const sortedEmotionKeys = useMemo(() => {
    if (!emotionKeys.length || !chartData.length) return [] as string[];

    const averageForKey = (key: string) =>
      chartData.reduce((sum, session) => {
        const raw = session[key];
        return sum + (typeof raw === "number" ? Number(raw) : 0);
      }, 0) / chartData.length;

    return [...emotionKeys].sort((a, b) => averageForKey(a) - averageForKey(b));
  }, [emotionKeys, chartData]);

  // Derive a valid selected emotion for rendering, avoiding state sync
  const computedSelectedEmotion = useMemo(() => {
    return sortedEmotionKeys.includes(selectedEmotion)
      ? selectedEmotion
      : "all";
  }, [sortedEmotionKeys, selectedEmotion]);

  const visibleEmotionKeys = useMemo(() => {
    if (computedSelectedEmotion === "all") {
      return sortedEmotionKeys;
    }
    return sortedEmotionKeys.includes(computedSelectedEmotion)
      ? [computedSelectedEmotion]
      : [];
  }, [sortedEmotionKeys, computedSelectedEmotion]);

  const emotionColorMap = useMemo(() => {
    const map = new Map<string, string>();
    sortedEmotionKeys.forEach((key) => {
      map.set(key, getEmotionColor(key));
    });
    return map;
  }, [sortedEmotionKeys]);

  const { stackedChartData } = useMemo(() => {
    let maxSegments = 0;

    const processed = chartData.map((session) => {
      const baseEntries = visibleEmotionKeys
        .map((key) => ({
          key,
          value: Number(session[key] ?? 0),
        }))
        .filter((entry) => Number.isFinite(entry.value) && entry.value > 0);

      const sortedByValueDesc = [...baseEntries].sort(
        (a, b) => b.value - a.value
      );

      const relevantEntries =
        computedSelectedEmotion === "all"
          ? sortedByValueDesc // Include all emotions when "all" is selected
          : sortedByValueDesc.filter(
              (entry) => entry.key === computedSelectedEmotion
            );

      const sortedEntriesAsc = [...relevantEntries].sort(
        (a, b) => a.value - b.value
      );
      maxSegments = Math.max(maxSegments, sortedEntriesAsc.length);

      const segmentRecord: Record<string, number | string> = {
        __segmentCount: sortedEntriesAsc.length,
      };

      // Each bar starts from 0 and goes to its full value (overlapping bars)
      sortedEntriesAsc.forEach(({ key, value }, index) => {
        segmentRecord[`segment_${index}`] = value; // Each bar shows full value from 0
        segmentRecord[`segment_${index}_emotion`] = key;
      });

      return { ...session, ...segmentRecord };
    });

    const minimumSegments = computedSelectedEmotion === "all" ? 0 : 1;

    return {
      stackedChartData: processed,
      maxSegmentCount: Math.max(maxSegments, minimumSegments),
    };
  }, [chartData, visibleEmotionKeys, computedSelectedEmotion]);

  const formatEmotionKey = (key: string) => {
    const normalized = key.replace(/_/g, " ");
    const titled = normalized.replace(
      /\w\S*/g,
      (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );
    return t(`emotions.${key}`, titled);
  };

  // Custom bar shape to render overlapping bars
  const CustomOverlappingBar = (props: {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    payload?: ChartDataPoint;
    background?: { x?: number; y?: number; width?: number; height?: number };
  }) => {
    const { x = 0, width = 0, payload, background } = props;

    if (!payload) return null;

    const segmentCount = toNumber(payload.__segmentCount);
    if (segmentCount === 0) return null;

    const bars: React.ReactElement[] = [];
    const labels: React.ReactElement[] = [];

    // Use background to get the full chart area (y=0 position)
    // background.y is the Y position of 100%, background.y + background.height is Y position of 0%
    const chartTop = background?.y ?? 0;
    const chartHeight = background?.height ?? 0;
    const chartBottom = chartTop + chartHeight;

    // Render bars from LARGEST to SMALLEST (so smallest is on top and visible)
    for (let i = segmentCount - 1; i >= 0; i--) {
      const value = toNumber(payload[`segment_${i}`]);
      const rawEmotion = payload[`segment_${i}_emotion`];
      const emotionKey = typeof rawEmotion === "string" ? rawEmotion : "";

      if (value <= 0 || !emotionKey) continue;

      const color =
        emotionColorMap.get(emotionKey) ?? getEmotionColor(emotionKey);

      // Calculate bar height as percentage of total chart height
      const barHeight = (value / 100) * chartHeight;
      // Bar starts from the bottom (0%) and goes up
      const barY = chartBottom - barHeight;

      // Draw the bar
      bars.push(
        <rect
          key={`bar-${i}`}
          x={x}
          y={barY}
          width={width}
          height={barHeight}
          fill={color}
          rx={8}
          ry={8}
        />
      );

      // Add percentage label
      if (barHeight >= 4) {
        const textColor = getContrastingTextColor(color);
        const centerX = x + width / 2;
        const centerY = barY + barHeight / 2;
        const fontSize = Math.max(10, Math.min(12, barHeight * 0.5));

        labels.push(
          <text
            key={`label-${i}`}
            x={centerX}
            y={centerY}
            fill={textColor}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={fontSize}
            fontWeight={600}
          >
            {`${Math.round(value)}%`}
          </text>
        );
      }

      // Add emotion name label (only on the tallest bar or selected emotion)
      const isTopSegment = i === segmentCount - 1;
      const shouldShowName =
        (computedSelectedEmotion === "all" && isTopSegment) ||
        (computedSelectedEmotion !== "all" &&
          emotionKey === computedSelectedEmotion);

      if (shouldShowName && barHeight >= 16) {
        const textColor = getContrastingTextColor(color);
        const centerX = x + width / 2;
        const textY = Math.max(barY + 12, barY + barHeight * 0.35);

        labels.push(
          <text
            key={`emotion-${i}`}
            x={centerX}
            y={textY}
            fill={textColor}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={12}
            fontWeight={600}
          >
            {formatEmotionKey(emotionKey)}
          </text>
        );
      }
    }

    return (
      <g>
        {bars}
        {labels}
      </g>
    );
  };

  const allEmotionsLabel = t(
    "workflows.therapy.sections.third.filters.allEmotions",
    "All emotions"
  );
  const sessionsFilterLabel = t(
    "workflows.therapy.sections.third.filters.sessions",
    "Sessions"
  );

  const renderFilterControls = (options?: {
    centered?: boolean;
    className?: string;
  }) => {
    const centered = options?.centered ?? false;
    const extraClassName = options?.className ? ` ${options.className}` : "";

    return (
      <div
        className={`flex flex-wrap items-center gap-2${
          centered ? " justify-center" : ""
        }${extraClassName}`}
      >
        <Select
          value={String(selectedSessionCount)}
          onValueChange={(value) => {
            setHasUserSelectedSessions(true);
            setSelectedSessionCount(Number(value));
          }}
        >
          <SelectTrigger className="w-[140px] bg-white/10 border-white/20 text-white hover:bg-white/15">
            <SelectValue placeholder={`${sessionsFilterLabel}`} />
          </SelectTrigger>
          <SelectContent className="bg-slate-900/95 text-white border border-white/10 backdrop-blur-md">
            {sessionOptions.map((option) => (
              <SelectItem key={option} value={String(option)}>
                {t(
                  "workflows.therapy.sections.third.filters.lastSessions",
                  "Last {{count}} sessions",
                  { count: option }
                )}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={computedSelectedEmotion}
          onValueChange={setSelectedEmotion}
          disabled={!sortedEmotionKeys.length}
        >
          <SelectTrigger className="w-[160px] bg-white/10 border-white/20 text-white hover:bg-white/15">
            <SelectValue placeholder={allEmotionsLabel} />
          </SelectTrigger>
          <SelectContent className="bg-slate-900/95 text-white border border-white/10 backdrop-blur-md max-h-96 overflow-y-auto">
            <SelectItem value="all">{allEmotionsLabel}</SelectItem>
            {sortedEmotionKeys.map((key) => (
              <SelectItem key={key} value={key} className="capitalize">
                {formatEmotionKey(key)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  };

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: { payload?: ChartDataPoint }[];
    label?: number;
  }) => {
    if (active && payload && payload.length) {
      const dataPoint = chartData.find((d) => d.time === label);
      if (!dataPoint) return null;

      const tooltipKeys =
        computedSelectedEmotion === "all"
          ? sortedEmotionKeys
          : visibleEmotionKeys;

      const tooltipEntries = tooltipKeys
        .map((key) => ({
          key,
          value: Number(dataPoint[key] ?? 0),
        }))
        .filter((entry) => entry.value > 0)
        .sort((a, b) => b.value - a.value);

      const entries =
        computedSelectedEmotion === "all"
          ? dedupeEntriesByPercentage(tooltipEntries)
          : tooltipEntries;

      return (
        <div
          className="bg-gray-800 p-3 border border-gray-700 rounded-lg shadow-lg text-sm min-w-[200px] relative"
          style={{
            pointerEvents: "auto",
            maxWidth: "300px",
            transform: "translateX(-100%)",
            left: "100%",
            marginLeft: "10px",
          }}
        >
          <p className="font-medium text-white mb-2">
                    {t("student.sessionLabel", "Session")} {label} •{" "}
                    {formatTooltipDate(dataPoint.date, tooltipLocale)}
          </p>
          <div className="space-y-2 mb-3">
            {entries.length ? (
              entries.map(({ key, value }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: emotionColorMap.get(key) }}
                    />
                    <span className="text-gray-300 text-sm capitalize">
                      {formatEmotionKey(key)}
                    </span>
                  </div>
                  <span className="font-medium text-white text-sm">
                    {value}%
                  </span>
                </div>
              ))
            ) : (
              <span className="text-gray-400 text-sm">
                {t("common.noData", "No data")}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
            <span className="text-gray-400">
              {t(
                "workflows.therapy.sections.third.table.avgConfidence",
                "Avg confidence"
              )}
            </span>
            <span className="font-medium text-white">
              {dataPoint.avgConfidence}%
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  const ChartWrapper = ({
    children,
    filters,
  }: {
    children: ReactNode;
    filters?: ReactNode;
    legendKeys: string[];
  }) => (
    <Card className="backdrop-blur-md bg-white/10 border border-white/20 mb-6">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <CardTitle className="text-white text-lg">
              7.3 – {t("workflows.therapy.sections.third.title")}
            </CardTitle>
            <p className="text-sm text-gray-400 mt-1">
              {t("workflows.therapy.sections.third.subtitle")}
            </p>
          </div>

          <div className="flex items-center gap-4">{filters}</div>
        </div>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.third.loadingMessage",
          "Preparing your long-term emotional trends."
        )}
        details={t(
          "workflows.therapy.sections.third.loadingDetails",
          "We’re stitching together emotion highlights across recent sessions."
        )}
      />
    );
  }

  if (isError && allData.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.third.errorTitle",
          "We couldn’t load the long-term progress timeline"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.third.errorBody",
                "The progress history service paused unexpectedly. Try again to reload the trend chart."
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

  if (chartData.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.third.emptyState",
          "No long-term emotion data is available yet."
        )}
        details={t(
          "workflows.therapy.sections.third.emptyAction",
          "Run more sessions or refresh to populate this analysis."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  const minChartWidth = Math.max(chartData.length * 60, 300);

  return (
    <ChartWrapper
      filters={renderFilterControls()}
      legendKeys={sortedEmotionKeys}
    >
      <div className="h-[500px] w-full overflow-x-auto overflow-y-hidden px-2">
        <div style={{ minWidth: `${minChartWidth}px`, height: "100%" }}>
          <ResponsiveContainer width="100%" height="100%" className="relative">
            <BarChart
              data={stackedChartData}
              margin={{ top: 20, right: 10, left: 10, bottom: 40 }}
              layout="horizontal"
              barCategoryGap="20%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="time"
                stroke="#9CA3AF"
                fontSize={12}
                tick={{ fill: "#9CA3AF" }}
                tickLine={false}
                axisLine={{ stroke: "#374151" }}
                padding={{ left: 20, right: 20 }}
                label={{
                  value: t(
                    "workflows.therapy.sections.third.table.sessionsWithCount",
                    "Sessions (last {{count}})",
                    { count: selectedSessionCount }
                  ),
                  position: "insideBottom",
                  offset: -5,
                  fill: "#9CA3AF",
                }}
              />
              <YAxis
                stroke="#9CA3AF"
                fontSize={12}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}`}
                tick={{ fill: "#9CA3AF", fontSize: 10 }}
                width={30}
                allowDataOverflow={false}
                interval={0}
                label={{
                  value: `${t(
                    "workflows.therapy.sections.third.table.intensity",
                    "Intensity"
                  )} (%)`,
                  angle: -90,
                  position: "insideLeft",
                  fill: "#9CA3AF",
                  fontSize: 12,
                  style: { textAnchor: "middle" },
                  offset: -5,
                }}
                scale="linear"
                type="number"
                ticks={[0, 20, 40, 60, 80, 100]}
              />
              <Tooltip
                content={<CustomTooltip />}
                wrapperStyle={{
                  zIndex: 100,
                  position: "absolute",
                  pointerEvents: "auto",
                  maxWidth: "300px",
                  overflow: "visible",
                }}
                isAnimationActive={false}
                offset={20}
              />
              <Bar
                dataKey="time"
                isAnimationActive={false}
                maxBarSize={48}
                shape={<CustomOverlappingBar />}
                background={{ fill: "transparent" }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartWrapper>
  );
}
