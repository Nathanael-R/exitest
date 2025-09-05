import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Filter, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

// --- Interface definitions (unchanged) ---
interface SessionData {
  sessionId: string;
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
  sessionId: string;
  totalEmotions: number;
  peakEmotion: string;
  peakConfidence: number;
  avgConfidence: number;
  [key: string]: number | string;
}

interface ApiResponse {
  data: SessionData[];
  notes?: string;
  summary?: string;
}

interface LongTermProgressChartProps {
  conversationId: string;
  sessionNumber?: number | null;
}

// --- Helper functions (DEFAULT_COLORS, getEmotionColor) are unchanged ---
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

// --- The Main Chart Component ---
export function LongTermProgressChart({
  conversationId,
  sessionNumber = 4,
}: LongTermProgressChartProps) {
  const [allData, setAllData] = useState<ChartDataPoint[]>([]);
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [notes, setNotes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState("all");
  const [filterLabel, setFilterLabel] = useState("Filter Sessions");
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [summary, setSummary] = useState("");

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

        // Step 1: Calculate the total number of emotion events in this session.
        // Example: { happy: 20, confused: 10 } => totalCount = 30
        const totalCount = Object.values(emotionCounts).reduce(
          (sum, count) => sum + Number(count || 0),
          0
        );

        // Step 2: Convert raw counts for each emotion into a percentage of the total.
        // This normalizes the data for the 0-100 Y-axis on the chart.
        // Example: happy: (20 / 30) * 100 = 67%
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

        // Step 3: Find the emotion with the highest percentage for the tooltip.
        let peakEmotion = "";
        let peakConfidence = 0;
        Object.entries(emotionPercentages).forEach(([emotion, percentage]) => {
          if (percentage > peakConfidence) {
            peakEmotion = emotion;
            peakConfidence = percentage;
          }
        });

        // Step 4: Assemble the final data point for the chart.
        return {
          time: index + 1, // Sequential session number for the X-axis
          date: session.date || new Date().toISOString(),
          sessionId: session.sessionId,
          ...emotionPercentages, // Add all calculated emotion percentages
          totalEmotions: totalCount,
          peakEmotion: session.peakEmotion?.emotion || peakEmotion,
          peakConfidence: Math.round((session.peakEmotion?.confidence || 0) * 100) || peakConfidence,
          // Convert avgConfidence (e.g., 0.77) to a percentage (77%)
          avgConfidence: Math.round((session.avgConfidence || 0) * 100),
        };
      })
      .filter(Boolean) as ChartDataPoint[];
  };

  // --- Data Fetching (useEffect) is unchanged ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/276e2383-212f-4cdc-b236-7f200c49461e",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              conversationId,
              sessionNumber: sessionNumber ?? 1,
            }),
          }
        );
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const result: ApiResponse = await response.json();
        if (!result || !result.data)
          throw new Error("Invalid response: missing data field");

        // Set the summary from the API response if available
        if (result.summary) {
          setSummary(result.summary);
        }

        if (result.data.length === 0) {
          setError("No session data available");
          setAllData([]);
        } else {
          const chartData = mapSessionToChartData(result.data);
          setAllData(chartData);
        }

        setNotes(
          result.notes
            ? result.notes
                .split(",")
                .map((n) => n.trim())
                .filter(Boolean)
            : []
        );
      } catch (err: any) {
        setError("Failed to load data. Please try again later.");
        setAllData([]);
        setNotes([]);
      } finally {
        setLoading(false);
      }
    };
    if (conversationId) fetchData();
  }, [conversationId, sessionNumber]);

  // --- Date Filtering Logic (useEffect) is unchanged ---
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
        case "yesterday":
          const startOfYesterday = new Date(startOfToday);
          startOfYesterday.setDate(startOfToday.getDate() - 1);
          return sessionDate >= startOfYesterday && sessionDate < startOfToday;
        case "last7":
          const sevenDaysAgo = new Date(startOfToday);
          sevenDaysAgo.setDate(startOfToday.getDate() - 7);
          return sessionDate >= sevenDaysAgo;
        case "last30":
          const thirtyDaysAgo = new Date(startOfToday);
          thirtyDaysAgo.setDate(startOfToday.getDate() - 30);
          return sessionDate >= thirtyDaysAgo;
        case "last365":
          const yearAgo = new Date(startOfToday);
          yearAgo.setFullYear(startOfToday.getFullYear() - 1);
          return sessionDate >= yearAgo;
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

  // --- `availableMetrics` and `CustomTooltip` are unchanged ---
  const availableMetrics = useMemo(() => {
    const allEmotions = new Set<string>();
    data.forEach((session) => {
      Object.keys(session).forEach((key) => {
        if (
          ![
            "time",
            "date",
            "sessionId",
            "totalEmotions",
            "peakEmotion",
            "peakConfidence",
            "avgConfidence",
          ].includes(key)
        ) {
          allEmotions.add(key);
        }
      });
    });
    return Array.from(allEmotions).sort();
  }, [data]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = data.find((d) => d.time === label);
      if (!dataPoint) return null;

      const emotionEntries = Object.entries(dataPoint)
        .filter(
          ([key]) =>
            ![
              "time",
              "date",
              "sessionId",
              "totalEmotions",
              "peakEmotion",
              "peakConfidence",
              "avgConfidence",
            ].includes(key) &&
            typeof dataPoint[key as keyof typeof dataPoint] === "number"
        )
        .map(([key, value]) => ({
          name: key,
          value: value as number,
          color: getEmotionColor(key),
        }))
        .sort((a, b) => b.value - a.value);

      return (
        <div className="bg-gray-800 p-3 border border-gray-700 rounded-lg shadow-lg text-sm min-w-[200px] z-[9999] relative" style={{ 
          pointerEvents: 'auto',
          maxWidth: '300px',
          transform: 'translateX(-100%)',
          left: '100%',
          marginLeft: '10px'
        }}>
          <p className="font-medium text-white mb-2">
            Session {label} • {new Date(dataPoint.date).toLocaleDateString()}
          </p>
          <div className="space-y-1 mb-2">
            {emotionEntries.map((entry, index) => (
              <div
                key={`emotion-${index}`}
                className="flex items-center justify-between"
              >
                <div className="flex items-center">
                  <div
                    className="w-2.5 h-2.5 rounded-full mr-2 flex-shrink-0"
                    style={{ backgroundColor: entry.color }}
                  />{" "}
                  <span className="capitalize text-gray-300">
                    {entry.name}:
                  </span>
                </div>
                <span className="font-medium text-white">{entry.value}%</span>
              </div>
            ))}
          </div>
          <div className="pt-2 mt-2 border-t border-gray-700 text-xs text-gray-400">
            {/* <div className="flex justify-between">
              <span>Total emotions:</span>
              <span className="text-white">{dataPoint.totalEmotions || 0}</span>
            </div> */}
            {/* <div className="flex justify-between">
              <span>Peak emotion:</span>
              <span className="capitalize text-white">
                {dataPoint.peakEmotion || "N/A"}
              </span>
            </div> */}
            <div className="flex justify-between">
              <span>Avg confidence:</span>
              <span className="text-white">{dataPoint.avgConfidence}%</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // --- `handleFilterChange` and `ChartWrapper` are unchanged ---
  const handleFilterChange = (value: string, label: string) => {
    setDateFilter(value);
    setFilterLabel(label);
  };

  const ChartWrapper = ({ children }: { children: React.ReactNode }) => (
    <Card className="backdrop-blur-md bg-white/10 border border-white/20 mb-6">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          {/* Left Section (Title + Subtitle) */}
          <div>
            <CardTitle className="text-white text-lg">
              7.3 – Long-Term Emotion & Confidence Feedback
            </CardTitle>
            <p className="text-sm text-gray-400 mt-1">
              Showing emotion distribution across sessions
            </p>
          </div>

          {/* Right Section (Filter + View More Info) */}
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="bg-white text-sm text-dark hover:text-gray-600 hover:bg-white"
                >
                  {filterLabel}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-gray-800 border-gray-700 text-white">
                <DropdownMenuLabel>Filter by Date</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem
                  onSelect={() => handleFilterChange("today", "Today")}
                >
                  Today
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => handleFilterChange("yesterday", "Yesterday")}
                >
                  Yesterday
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => handleFilterChange("last7", "Last 7 days")}
                >
                  Last 7 days
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => handleFilterChange("last30", "Last 30 days")}
                >
                  Last 30 days
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    handleFilterChange("last365", "Last 12 months")
                  }
                >
                  Last 12 months
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem
                  onSelect={() => handleFilterChange("all", "All Time")}
                >
                  All Time
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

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
                  <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <X className="h-4 w-4 text-white" />
                    <span className="sr-only">Close</span>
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

        {/* Metrics Section */}
        <div className="flex gap-4 mt-2 flex-wrap pt-10">
          {availableMetrics.map((key) => (
            <div key={key} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: getEmotionColor(key) }}
              />
              <span className="text-sm text-gray-300 capitalize truncate max-w-[100px]">
                {key}
              </span>
            </div>
          ))}
        </div>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );

  // --- RENDER LOGIC (unchanged) ---
  if (loading) {
    return (
      <ChartWrapper>
        <div className="h-64 flex items-center justify-center">
          <p className="text-gray-400 text-sm">Loading progress data...</p>
        </div>
      </ChartWrapper>
    );
  }
  if (error && allData.length === 0) {
    return (
      <ChartWrapper>
        <div className="h-64 flex flex-col items-center justify-center text-center p-4">
          <p className="text-red-400 font-medium">{error}</p>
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

  // --- FINAL RENDER (unchanged) ---
  return (
    <ChartWrapper>
      <div className="h-[500px] w-full px-2">
        <ResponsiveContainer width="100%" height="100%" className="relative">
          <LineChart 
            data={data}
            margin={{ top: 20, right: 10, left: 10, bottom: 40 }}
            layout="horizontal"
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
                style: { textAnchor: 'middle' },
                offset: 0
              }}
              scale="linear"
              type="number"
              ticks={[0, 20, 40, 60, 80, 100]}
            />
            <Tooltip
              content={<CustomTooltip />}
              wrapperStyle={{
                zIndex: 100,
                position: 'absolute',
                pointerEvents: 'auto',
                maxWidth: '300px',
                overflow: 'visible'
              }}
              isAnimationActive={false}
              offset={20}
            />
            {availableMetrics.map((key: string) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={key}
                stroke={getEmotionColor(key)}
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 6,
                  stroke: getEmotionColor(key),
                  strokeWidth: 2,
                  fill: "#1f2937",
                }}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  );
}
