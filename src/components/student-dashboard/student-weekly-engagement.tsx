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
// Button removed to keep header compact

export function StudentWeeklyEngagement() {
  const { data } = useStudentWeeklyEngagement();
  const { t, i18n } = useTranslation();
  const chartData: { day: string; value: number }[] = (() => {
    // Dummy fallback data (Mon-Sun) — used when there's no real data
    const dummyDefaults = (() => {
      const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      return labels.map((d, i) => ({
        day: d,
        value: [2, 5, 3, 6, 4, 1, 0][i] || 0,
      }));
    })();

    const first = (Array.isArray(data) ? data[0] : undefined) as
      | fetchStudentWeeklyEngagementResponse
      | undefined;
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
      const dayIndex = date.getDay();
      countsByDay[dayIndex] += d.count || 0;
    }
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

    // If there's no real data at all, return the dummy defaults (keep localized labels where possible)
    const hasReal = weekData.some((w) => w.value && w.value > 0);
    if (!hasReal) return dummyDefaults;
    return weekData;
  })();

  return (
    <Card className="bg-transparent border-none">
      <CardHeader className="text-center py-2">
        <CardTitle className="text-white text-xl font-orbitron">
          {t("admin.studentActivityWeek", "Student Activity This Week")}
        </CardTitle>
        <Button className="bg-white/10 w-fit mx-auto mt-2">More info</Button>
      </CardHeader>
      <CardContent className="pt-2">
        <ChartContainer
          config={{
            value: {
              label: t("admin.studentActivityWeek"),
              color: "hsl(var(--chart-4))",
            },
          }}
          className="w-full h-full min-h-[100px]"
        >
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis
                dataKey="day"
                axisLine={false}
                className="text-white capitalize"
                tickLine={false}
                // Use inline style to ensure the SVG text fill isn't overridden by the
                // global chart CSS selector applied in ChartContainer.
                tick={{ fontSize: 13, fill: "white", style: { fill: "white" } }}
              />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="value"
                fill="var(--color-green-300)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
