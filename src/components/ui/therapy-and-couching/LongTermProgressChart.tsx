import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Loader, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// --- Interface definitions (unchanged) ---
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

import { useLongTermProgress } from "@/data/hooks/useTherapy";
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

const EMOTION_COLORS = [
  "#2563EB",
  "#38BDF8",
  "#22D3EE",
  "#F97316",
  "#FACC15",
  "#A855F7",
  "#34D399",
  "#F87171",
  "#0EA5E9",
];

const getContrastingTextColor = (hexColor: string) => {
  const sanitized = hexColor.replace("#", "");
  if (sanitized.length !== 6) return "#111827";

  const r = parseInt(sanitized.substring(0, 2), 16);
  const g = parseInt(sanitized.substring(2, 4), 16);
  const b = parseInt(sanitized.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.6 ? "#111827" : "#F9FAFB";
};

export function LongTermProgressChart({
  conversationId,
  sessionNumber = 4,
}: LongTermProgressChartProps) {
  const [allData, setAllData] = useState<ChartDataPoint[]>([]);
  const [data, setData] = useState<ChartDataPoint[]>([]);
  // const [notes, setNotes] = useState<string[]>([]);
  const [dateFilter] = useState("all");
  const [selectedEmotion, setSelectedEmotion] = useState<string>("all");
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [summary, setSummary] = useState("");
  const {
    data: apiData,
    isLoading,
    isError,
  } = useLongTermProgress(conversationId, sessionNumber ?? 1);
  const { t } = useTranslation();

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

  useEffect(() => {
    if (!apiData) return;
    if (apiData.summary) setSummary(apiData.summary);
    if (apiData.data?.length) {
      setAllData(mapSessionToChartData(apiData.data));
    } else {
      setAllData([]);
    }
  }, [apiData]);

  useEffect(() => {
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    const filtered = allData.filter((session) => {
      const sessionDate = new Date(session.date);
      if (isNaN(sessionDate.getTime())) return false;

      switch (dateFilter) {
        case "today":
          return sessionDate >= startOfToday;
        case "yesterday": {
          const startOfYesterday = new Date(startOfToday);
          startOfYesterday.setDate(startOfToday.getDate() - 1);
          return sessionDate >= startOfYesterday && sessionDate < startOfToday;
        }
        case "last7": {
          const sevenDaysAgo = new Date(startOfToday);
          sevenDaysAgo.setDate(startOfToday.getDate() - 7);
          return sessionDate >= sevenDaysAgo;
        }
        case "last30": {
          const thirtyDaysAgo = new Date(startOfToday);
          thirtyDaysAgo.setDate(startOfToday.getDate() - 30);
          return sessionDate >= thirtyDaysAgo;
        }
        case "last365": {
          const yearAgo = new Date(startOfToday);
          yearAgo.setFullYear(startOfToday.getFullYear() - 1);
          return sessionDate >= yearAgo;
        }
        case "all":
        default:
          return true;
      }
    });

    const reindexedData = filtered.map((item, index) => ({
      ...item,
      time: index + 1,
    }));

    setData(reindexedData);
  }, [allData, dateFilter]);

  const emotionKeys = useMemo(() => {
    if (!data.length) return [] as string[];

    const keys = new Set<string>();
    data.forEach((session) => {
      Object.entries(session).forEach(([key, value]) => {
        if (!BASE_CHART_FIELDS.has(key) && typeof value === "number") {
          keys.add(key);
        }
      });
    });

    return Array.from(keys);
  }, [data]);

  const sortedEmotionKeys = useMemo(() => {
    if (!emotionKeys.length || !data.length) return [] as string[];

    const averageForKey = (key: string) =>
      data.reduce((sum, session) => {
        const raw = session[key];
        return sum + (typeof raw === "number" ? Number(raw) : 0);
      }, 0) / data.length;

    return [...emotionKeys].sort((a, b) => averageForKey(a) - averageForKey(b));
  }, [emotionKeys, data]);

  useEffect(() => {
    if (
      selectedEmotion !== "all" &&
      !sortedEmotionKeys.includes(selectedEmotion)
    ) {
      setSelectedEmotion("all");
    }
  }, [sortedEmotionKeys, selectedEmotion]);

  const visibleEmotionKeys = useMemo(() => {
    if (selectedEmotion === "all") {
      return sortedEmotionKeys;
    }
    return sortedEmotionKeys.includes(selectedEmotion)
      ? [selectedEmotion]
      : [];
  }, [sortedEmotionKeys, selectedEmotion]);

  const emotionColorMap = useMemo(() => {
    const map = new Map<string, string>();
    sortedEmotionKeys.forEach((key, index) => {
      map.set(key, EMOTION_COLORS[index % EMOTION_COLORS.length]);
    });
    return map;
  }, [sortedEmotionKeys]);

  const formatEmotionKey = (key: string) => {
    const normalized = key.replace(/_/g, " ");
    const titled = normalized.replace(
      /\w\S*/g,
      (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );
    return t(`emotions.${key}`, titled);
  };

  type SegmentLabelProps = {
    x?: number | string;
    y?: number | string;
    width?: number | string;
    height?: number | string;
    value?: number | string;
    fill?: string;
    payload?: ChartDataPoint;
  };

  const toNumber = (input?: number | string) => {
    if (typeof input === "number") return input;
    if (typeof input === "string") {
      const parsed = Number(input);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return 0;
  };

  const renderPercentageLabel = ({
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    value = 0,
    fill = "#2563EB",
  }: SegmentLabelProps) => {
    const numericHeight = toNumber(height);
    const numericWidth = toNumber(width);
    const numericX = toNumber(x);
    const numericY = toNumber(y);
    const numericValue = toNumber(value);

    if (numericValue <= 0 || numericHeight < 4) {
      return null;
    }

    const textColor = getContrastingTextColor(fill);
    const centerX = numericX + numericWidth / 2;
    const centerY = numericY + numericHeight / 2;
    const fontSize = Math.max(10, Math.min(12, numericHeight * 0.5));

    return (
      <text
        x={centerX}
        y={centerY}
        fill={textColor}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontSize}
        fontWeight={600}
      >
        {`${Math.round(numericValue)}%`}
      </text>
    );
  };

  const renderDominantEmotionLabel = (barKey: string) => ({
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    value = 0,
    fill = "#2563EB",
    payload,
  }: SegmentLabelProps) => {
    const numericHeight = toNumber(height);
    const numericWidth = toNumber(width);
    const numericX = toNumber(x);
    const numericY = toNumber(y);
    const numericValue = toNumber(value);

    if (!payload || numericValue <= 0 || numericHeight < 16) {
      return null;
    }

    const dominantEmotionKey =
      selectedEmotion === "all"
        ? String(payload.peakEmotion ?? barKey)
        : selectedEmotion;

    if (dominantEmotionKey !== barKey) {
      return null;
    }

    const textColor = getContrastingTextColor(fill);
    const centerX = numericX + numericWidth / 2;
    const textY = Math.max(numericY + 12, numericY + numericHeight * 0.35);

    return (
      <text
        x={centerX}
        y={textY}
        fill={textColor}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={12}
        fontWeight={600}
      >
        {formatEmotionKey(dominantEmotionKey)}
      </text>
    );
  };

  const allEmotionsLabel = t(
    "workflows.therapy.sections.third.filters.allEmotions",
    "All emotions"
  );
  const filterByEmotionLabel = t(
    "workflows.therapy.sections.third.filters.filterByEmotion",
    "Filter by emotion"
  );

  const filterControls = (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs uppercase tracking-wide text-gray-300 md:block">
        {filterByEmotionLabel}
      </span>
      <Select
        value={selectedEmotion}
        onValueChange={setSelectedEmotion}
        disabled={!sortedEmotionKeys.length}
      >
        <SelectTrigger className="w-[160px] bg-white/10 border-white/20 text-white hover:bg-white/15">
          <SelectValue placeholder={allEmotionsLabel} />
        </SelectTrigger>
        <SelectContent className="bg-slate-900/95 text-white border border-white/10 backdrop-blur-md">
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
      const dataPoint = data.find((d) => d.time === label);
      if (!dataPoint) return null;

      const tooltipKeys =
        selectedEmotion === "all" ? sortedEmotionKeys : visibleEmotionKeys;

      const entries = tooltipKeys
        .map((key) => ({
          key,
          value: Number(dataPoint[key] ?? 0),
        }))
        .filter((entry) => entry.value > 0);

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
            Session {label} • {new Date(dataPoint.date).toLocaleDateString()}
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
            <span className="text-gray-400">Avg confidence</span>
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
    filterControls,
  }: {
    children: React.ReactNode;
    filterControls?: React.ReactNode;
  }) => (
    <Card className="backdrop-blur-md bg-white/10 border border-white/20 mb-6">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <CardTitle className="text-white text-lg">
              7.3 – {t('workflows.therapy.sections.third.title')}
            </CardTitle>
            <p className="text-sm text-gray-400 mt-1">
              {t('workflows.therapy.sections.third.subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {filterControls}
            <Dialog open={isSummaryOpen} onOpenChange={setIsSummaryOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white text-sm text-dark hover:text-gray-600 hover:bg-white"
                  onClick={() => setIsSummaryOpen(true)}
                >
                  {t('workflows.therapy.sections.third.view')}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white/5 backdrop-blur-md border border-white/20 max-w-2xl max-h-[90vh] flex flex-col">
                <DialogHeader>
                  <DialogTitle className="text-white text-lg font-semibold">
                    {t('workflows.therapy.sections.third.summary')}
                  </DialogTitle>
                  <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <X className="h-4 w-4 text-white" />
                  </DialogClose>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto px-1 py-2 -mx-2">
                  <div className="px-3">
                    {summary ? (
                      <div className="text-white/90 leading-relaxed whitespace-pre-line">
                        {summary}
                      </div>
                    ) : (
                      <p className="text-gray-400 italic">
                        No summary available
                      </p>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <ChartWrapper filterControls={filterControls}>
        <div className="h-64 flex items-center justify-center">
          <p className="text-gray-400 text-sm">
            <Loader className="animate-spin h-5 w-5" />
          </p>
        </div>
      </ChartWrapper>
    );
  }
  if (isError && allData.length === 0) {
    return (
      <ChartWrapper filterControls={filterControls}>
        <div className="h-64 flex flex-col items-center justify-center text-center p-4">
          <p className="text-red-400 font-medium">
            Failed to load data. Please try again later.
          </p>
        </div>
      </ChartWrapper>
    );
  }
  if (data.length === 0) {
    return (
      <ChartWrapper filterControls={filterControls}>
        <div className="h-96 flex items-center justify-center text-gray-400">
          No data available for the selected period.
        </div>
      </ChartWrapper>
    );
  }

  return (
    <ChartWrapper filterControls={filterControls}>
      <div className="h-[500px] w-full px-2">
        <ResponsiveContainer width="100%" height="100%" className="relative">
          <BarChart
            data={data}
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
                value: t("workflows.therapy.sections.third.table.sessions", "Sessions"),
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
              width={50}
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
                offset: 0,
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
            {visibleEmotionKeys.map((key, index) => {
              const color =
                emotionColorMap.get(key) ??
                EMOTION_COLORS[index % EMOTION_COLORS.length];
              const isTopSegment = index === visibleEmotionKeys.length - 1;

              return (
                <Bar
                  key={key}
                  dataKey={key}
                  name={formatEmotionKey(key)}
                  stackId="emotions"
                  fill={color}
                  isAnimationActive={false}
                  maxBarSize={48}
                  radius={isTopSegment ? [8, 8, 0, 0] : [0, 0, 0, 0]}
                >
                  <LabelList dataKey={key} content={renderPercentageLabel} />
                  <LabelList
                    dataKey={key}
                    content={renderDominantEmotionLabel(key)}
                  />
                </Bar>
              );
            })}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  );
}
