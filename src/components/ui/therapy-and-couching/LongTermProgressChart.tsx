import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Loader, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Bar,
  BarChart,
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

export function LongTermProgressChart({
  conversationId,
  sessionNumber = 4,
}: LongTermProgressChartProps) {
  const [allData, setAllData] = useState<ChartDataPoint[]>([]);
  const [data, setData] = useState<ChartDataPoint[]>([]);
  // const [notes, setNotes] = useState<string[]>([]);
  const [dateFilter] = useState("all");
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [summary, setSummary] = useState("");
  const {
    data: apiData,
    isLoading,
    isError,
  } = useLongTermProgress(conversationId, sessionNumber ?? 1);
  const { t } = useTranslation()
  // --- REFINED: Data Mapping Function with Clearer Comments ---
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

  // We only render avgConfidence as the bar value for long-term progress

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
          <div className="space-y-1 mb-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Avg confidence</span>
              <span className="font-medium text-white">{dataPoint.avgConfidence}%</span>
            </div>
          </div>
          <div className="pt-2 mt-2 border-t border-gray-700 text-xs text-gray-400">
            <div className="flex justify-between">
              <span>Peak emotion:</span>
              <span className="capitalize text-white">{dataPoint.peakEmotion || 'N/A'}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const ChartWrapper = ({ children }: { children: React.ReactNode }) => (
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

        <div className="flex gap-4 mt-2 flex-wrap pt-6">
          <span className="text-sm text-gray-400">Avg confidence per session</span>
        </div>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <ChartWrapper>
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
      <ChartWrapper>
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
      <ChartWrapper>
        <div className="h-96 flex items-center justify-center text-gray-400">
          No data available for the selected period.
        </div>
      </ChartWrapper>
    );
  }

  return (
    <ChartWrapper>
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
                value: "Sessions",
                position: "insideBottom",
                offset: -5,
                fill: "#9CA3AF",
              }}
            />
            <YAxis
              stroke="#9CA3AF"
              fontSize={12}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
              tick={{ fill: "#9CA3AF", fontSize: 10 }}
              width={50}
              allowDataOverflow={false}
              interval={0}
              label={{
                value: "Severity (%)",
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
            <Bar
              dataKey="avgConfidence"
              name="Avg confidence"
              fill="hsl(var(--chart-1))"
              isAnimationActive={false}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  );
}
