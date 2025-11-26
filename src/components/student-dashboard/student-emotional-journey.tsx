import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useEmotionalJourney } from "@/data/hooks/student-dashboard/useEmotionalTrend";
import useSessionsEmotions from "@/data/hooks/student-dashboard/useSessionsEmotions";
import { useAuthStore } from "@/lib/authStore";
import type { fetchStudentEmotionalJourneyResponse } from "@/types/data/student";
import { BookOpenText } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Button } from "../ui/button";
import TopEmotionsDialog from "./weekly-engagement/top-emotions-dialog";

export default function StudentEmotionalJourney() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const query = useEmotionalJourney(userId);
  const {
      query: emotionalJourneyData,
    } = useSessionsEmotions(userId);
  const { t } = useTranslation();
  const startCall = () => (window.location.href = "/call/new?use_silent_observer=true");
  const data = useMemo(() => {
    if (!query.isSuccess || !query.data) return [];
    const list = query.data as fetchStudentEmotionalJourneyResponse[];
    const first = Array.isArray(list) && list.length > 0 ? list[0] : undefined;
    const series = Array.isArray(first?.output) ? first.output : [];
    if (series.length === 0) return [];
    const mapped = series
      .map((d) => {
        const session = d.session;
        const score = d.score;
        if (typeof session !== "number" || typeof score !== "number")
          return null;
        const value = score <= 1 ? Math.round(score * 100) : Math.round(score);
        return { session, label: `S${session}` as string, focus: value };
      })
      .filter(Boolean) as { session: number; label: string; focus: number }[];
    mapped.sort((a, b) => a.session - b.session);
    if (!mapped.length) {
      return [];
    }

    const MAX_SESSIONS = 20;
    const sessionMap = new Map<number, { session: number; label: string; focus: number }>();
    for (const entry of mapped) {
      sessionMap.set(entry.session, entry);
    }

    const highestSession = mapped[mapped.length - 1]?.session ?? 0;
    if (!highestSession) {
      return [];
    }

    const startSession = Math.max(1, highestSession - (MAX_SESSIONS - 1));
    const result: { session: number; label: string; focus: number }[] = [];

    for (let session = startSession; session <= highestSession; session++) {
      const existing = sessionMap.get(session);
      if (existing) {
        result.push({ ...existing, label: `S${session}` });
      } else {
        result.push({ session, label: `S${session}`, focus: 0 });
      }
    }

    return result;
  }, [query.isSuccess, query.data]);
  const ChartBody = ({ height = "min-h-56" }: { height?: string }) => (
    <ChartContainer
      config={{
        focus: {
          label: t("student.focus"),
          color: "hsl(var(--chart-1))",
        },
      }}
      className={`${height} w-full`}
    >
  <AreaChart data={data} margin={{ right: 10 }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <CartesianGrid
          stroke="hsl(var(--border))"
          opacity={0.2}
          vertical={false}
        />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={5}
          interval={0}
        />
        <YAxis
          dataKey="focus"
          axisLine={false}
          tickMargin={10}
          domain={[0, 100]}
          ticks={[0, 25, 50, 75, 100]}
        />
        <ChartTooltip
          cursor={{ stroke: "hsl(var(--border))" }}
          content={<ChartTooltipContent />}
        />
        <Area
          type="monotoneX"
          dataKey="focus"
          connectNulls
          stroke="#ffffff"
          strokeOpacity={1}
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          isAnimationActive={true}
          fill="transparent"
          dot={false}
          activeDot={{
            r: 6,
            fill: "hsl(var(--chart-1))",
            stroke: "hsl(var(--background))",
            strokeWidth: 2,
          }}
          style={{ filter: "url(#glow)" }}
        />
      </AreaChart>
    </ChartContainer>
  );

  const Content = ({ height = "h-56" }: { height?: string }) => {
    const showInitialLoading = query.isLoading && data.length === 0;
    const showRefreshing = !query.isLoading && query.isFetching;
    const showEmptyState =
      !showInitialLoading && !query.isFetching && data.length === 0;

    if (query.isError) {
      return (
        <div
          className={`flex flex-col items-center justify-center ${height} w-full p-4 text-center`}
        >
          <div className="text-sm p-3 text-white rounded-lg ">
            {t("student.emotionalJourneyError")}
          </div>
        </div>
      );
    }

    if (showInitialLoading) {
      return (
        <div
          className={`relative ${height} w-full flex items-center justify-center`}
        >
          <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-green-400"></div>
        </div>
      );
    }

    if (showEmptyState) {
      return (
        <div
          className={`flex items-center justify-center ${height} w-full text-center text-gray-400`}
        >
          {t("student.noDataFound")}
        </div>
      );
    }

    return (
      <div className="relative w-full">
        <ChartBody height={height} />
        {showRefreshing && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="border-white/10 bg-transparent backdrop-blur-xl cursor-pointer h-full">
          <CardHeader>
            <CardTitle className="text-white text-xl font-orbitron flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
              {t("student.emotionalJourneyTitle")}
              <Button className="bg-white/5 border border-white/20 text-white w-full sm:w-auto">
                {t("student.moreInfo", "More info")}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 pr-4 sm:pr-10">
            <Content />
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-3xl bg-white/5 backdrop-blur-md border border-white/20">
        <div className="mt-2">
          <TopEmotionsDialog />
        </div>
        <div className="space-y-5">
          <div className="space-y-3 hidden md:flex md:flex-col">
            <div className="flex items-center gap-3 text-white">
              <BookOpenText size={15} />
              <p className="text-sm">
                {t("table.insight", "Summarized Insight")}
              </p>
            </div>
            <div className="flex gap-4 pl-2 sm:gap-6">
              <div className="bg-gray-600 min-h-8 w-[1px]" />
              <p className="text-xs text-gray-300 leading-4 max-w-xl text-left">
                {emotionalJourneyData?.data?.[0]?.summary_insight}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="bg-transparent rounded-full text-white w-full sm:w-auto"
              >
                {t("student.close", "Close")}
              </Button>
            </DialogClose>
            <Button
              className="rounded-full bg-white text-black w-full sm:w-auto"
              onClick={() => startCall()}
            >
              {t("student.startSession", "Start a new session")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
