import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useStudentWeeklyEngagement } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
import type { fetchStudentWeeklyEngagementResponse } from "@/types/data/student";
import { useTranslation } from "react-i18next";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export function StudentWeeklyEngagement() {
  const query = useStudentWeeklyEngagement();
  const data = query.data;
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const chartData: { day: string; value: number }[] = (() => {
    const first = (
      Array.isArray(data)
        ? data[0]
        : (data as fetchStudentWeeklyEngagementResponse | undefined)
    ) as fetchStudentWeeklyEngagementResponse | undefined;
    const list = Array.isArray(first?.weeklyEngagement)
      ? first!.weeklyEngagement
      : [];
    const formatter = new Intl.DateTimeFormat(i18n.language || undefined, {
      weekday: "short",
    });

    // Aggregate counts by weekday index (0=Sun..6=Sat)
    const countsByDay: number[] = new Array(7).fill(0);
    for (const d of list) {
      const date = new Date(`${d.date}T00:00:00`);
      const dayIndex = isNaN(date.getTime()) ? undefined : date.getDay();
      if (dayIndex !== undefined) {
        countsByDay[dayIndex] += typeof d.count === "number" ? d.count : 0;
      }
    }
    // Build week labels for current week, fallback to 0 where no data
    const now = new Date();
    const sunday = new Date(now);
    sunday.setDate(now.getDate() - now.getDay());

    const weekData: { day: string; value: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(sunday);
      dayDate.setDate(sunday.getDate() + i);
      const label = formatter.format(dayDate);
      weekData.push({ day: label, value: countsByDay[i] || 0 });
    }
    return weekData;
  })();

  const hasEngagement = chartData.some(
    (d) => typeof d.value === "number" && d.value > 0
  );

  const showInitialLoading = query.isLoading && !data;
  const showRefreshing = !query.isLoading && query.isFetching;

  return (
    <Card className="bg-transparent h-full backdrop-blur-xl border-white/10">
      <CardHeader className="text-center py-2">
        <CardTitle className="text-white text-xl font-orbitron">
          {t("student.weeklyEngagement.title", "Student Activity This Week")}
        </CardTitle>
        <Button
          className="bg-white/10 w-fit mx-auto mt-2"
          onClick={() =>
            navigate("/student-dashboard/weekly-engagement-details")
          }
        >
          {t("student.moreInfo", "More info")}
        </Button>
      </CardHeader>
      <CardContent className="pt-2">
        {showInitialLoading ? (
          <div className="relative w-full min-h-[180px] flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
          </div>
        ) : !hasEngagement && !query.isFetching ? (
          <div className="flex items-center justify-center min-h-[180px]">
            <p className="text-white/70">
              {t("student.noDataFound", "You have no engagement this week")}
            </p>
          </div>
        ) : (
          <div className="relative w-full">
            <ChartContainer
              config={{
                value: {
                  label: t(
                    "student.weeklyEngagement.chartArea",
                    "Your sessions for this day"
                  ),
                  color: "hsl(var(--chart-4))",
                },
              }}
              className="w-full h-full min-h-[180px]"
            >
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis
                    dataKey="day"
                    className="text-white capitalize"
                    tickLine={false}
                    tick={{
                      fontSize: 13,
                      fill: "white",
                      style: { fill: "white" },
                    }}
                  />
                  <YAxis
                    dataKey="value"
                    className="text-white"
                    tickLine={false}
                    tick={{
                      fontSize: 13,
                      fill: "white",
                      style: { fill: "white" },
                    }}
                    label={{
                      value: t(
                        "student.weeklyEngagement.yAxisLabel",
                        "engagements"
                      ),
                      angle: -90,
                      position: "insideLeft",
                      style: { textAnchor: "middle" },
                      offset: 0,
                      fill: "white",
                      fontSize: 13,
                    }}
                    allowDecimals={false}
                    domain={[0, "dataMax"]}
                    width={30}
                    minTickGap={4}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="value"
                    fill="var(--color-green-300)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
            {showRefreshing && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
