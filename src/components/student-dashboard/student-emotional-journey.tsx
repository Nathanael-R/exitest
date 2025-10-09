import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useEmotionalJourney } from "@/data/hooks/student-dashboard/useEmotionalTrend";
import { useAuthStore } from "@/lib/authStore";
import type { fetchStudentEmotionalJourneyResponse } from "@/types/data/student";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";


export default function StudentEmotionalJourney() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const query = useEmotionalJourney(userId);
  const { t } = useTranslation();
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
    // If there are fewer than 5 items, ensure sessions S1..S5 exist with focus=0 for missing ones
    const MIN_SESSIONS = 5;
    if (mapped.length > 0 && mapped.length < MIN_SESSIONS) {
      const existing = new Set(mapped.map((m) => m.session));
      for (let i = 1; i <= MIN_SESSIONS; i++) {
        if (!existing.has(i)) {
          mapped.push({ session: i, label: `S${i}`, focus: 0 });
        }
      }
      mapped.sort((a, b) => a.session - b.session);
    }
    return mapped.length ? mapped : [];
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
      <AreaChart data={data}>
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
  <YAxis dataKey="focus" axisLine={false} tickMargin={10} domain={[0, 'auto']} />
        <ChartTooltip
          cursor={{ stroke: "hsl(var(--border))" }}
          content={<ChartTooltipContent />}
        />
        <Area
          // Use monotoneX to prevent curve overshooting/undershooting below 0
          type="monotoneX"
          dataKey="focus"
          connectNulls
          stroke="#ffffff"
          strokeOpacity={1}
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          isAnimationActive={false}
          fill="transparent"
          dot={false}
          activeDot={{ r: 4 }}
          style={{ filter: "url(#glow)" }}
        />
      </AreaChart>
    </ChartContainer>
  );

  const Content = ({ height = "h-56" }: { height?: string }) => (
    <>
      {(query.isLoading || query.isFetching) && (
        <div className="flex items-center justify-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
        </div>
      )}
      {query.isError && (
        <div className="p-4 text-center">
          <div className="text-sm p-3 text-white rounded-lg ">
            {t("student.emotionalJourneyError")}
          </div>
        </div>
      )}
      {!query.isLoading && !query.isFetching && data.length === 0 ? (
        <div className="p-6 text-center text-gray-400">
          {t("student.noDataFound")}
        </div>
      ) : (
        <ChartBody height={height} />
      )}
    </>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="border-white/10 bg-transparent backdrop-blur-xl cursor-pointer">
          <CardHeader>
            <CardTitle className="text-white text-center text-xl font-orbitron">
              {t("student.emotionalJourneyTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 pr-10">
            <Content />
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">
            {t("student.emotionalJourneyTitle")}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-2">
          <Content height="h-72" />
        </div>
        <DialogFooter className="mt-3 text-sm text-white/80">
          {query?.data?.[0]?.summary ?? t("student.emotionalJourneySummary")}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
