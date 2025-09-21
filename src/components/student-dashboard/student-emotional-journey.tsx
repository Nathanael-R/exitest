import React, { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useEmotionalJourney } from "@/data/hooks/student-dashboard/useEmotionalTrend";
import type { fetchStudentEmotionalJourneyResponse } from "@/types/data/student";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";

//

// chart config label is localized inline in the ChartContainer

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
        if (typeof session !== "number" || typeof score !== "number") return null;
        const label = `S${session}`;
        const value = score <= 1 ? Math.round(score * 100) : Math.round(score);
        return { label, focus: value };
      })
      .filter(Boolean) as { label: string; focus: number }[];
    return mapped.length ? mapped : [];
  }, [query.isSuccess, query.data]);

  return (
    <Card className="border-white/10 bg-transparent backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white text-center text-xl font-orbitron">
          {t("student.emotionalJourneyTitle")}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 pr-10">
        {(query.isLoading || query.isFetching) && (
          <div className="flex items-center justify-center h-56">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
          </div>
        )}
        {query.isError && (
          <div className="p-4 text-center">
            <div className="text-sm text-red-400 p-3 bg-red-900/20 rounded-lg">
              {t("student.emotionalJourneyError")}
            </div>
            <div className="mt-3">
              <button
                type="button"
                onClick={() => query.refetch()}
                className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-500"
              >
                {t("student.retry")}
              </button>
            </div>
          </div>
        )}
        {!query.isLoading && !query.isFetching && data.length === 0 ? (
          <div className="p-6 text-center text-gray-400">
            {t("student.noDataFound")}
          </div>
        ) : (
          <ChartContainer
            config={{
              focus: {
                label: t("student.focus"),
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-56 w-full"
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
              />
              <YAxis dataKey="focus" axisLine={false} tickMargin={10} />
              <ChartTooltip
                cursor={{ stroke: "hsl(var(--border))" }}
                content={<ChartTooltipContent />}
              />
              <Area
                type="bump"
                dataKey="focus"
                stroke="white"
                strokeWidth={3}
                fill="transparent"
                style={{ filter: "url(#glow)" }}
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
