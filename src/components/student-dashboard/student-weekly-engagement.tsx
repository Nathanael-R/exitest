import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useStudentWeeklyEngagement } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
import { useAuthStore } from "@/lib/authStore";
import type { fetchStudentWeeklyEngagementResponse } from "@/types/data/student";
import { useTranslation } from "react-i18next";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

export function StudentWeeklyEngagement() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading, isError } = useStudentWeeklyEngagement(userId);
  const { t, i18n } = useTranslation();
  const chartData: { day: string; value: number }[] = (() => {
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

    return weekData;
  })();

  return (
    <ChartContainer
      config={{
        value: {
          label: t("admin.studentActivityWeek"),
          color: "hsl(var(--chart-4))",
        },
      }}
      className="w-full min-h-[100px]"
    >
      {isError ? (
        <div className="p-4 text-center">
          <div className="text-sm p-3 text-white rounded-lg">
            {t("student.couldNotLoad", "Couldn't get data")}
          </div>
        </div>
      ) : isLoading ? (
        <div className="flex items-center justify-center h-36">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
        </div>
      ) : chartData.length === 0 ? (
        <div className="p-6 text-center text-gray-400">
          {t("student.noDataFound")}
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis
              dataKey="day"
              axisLine={false}
              className="text-white capitalize"
              tickLine={false}
              // Use inline style to ensure the SVG text fill isn't overridden by the
              // global chart CSS selector applied in ChartContainer.
              tick={{ fontSize: 12, fill: "white", style: { fill: "white" } }}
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
      )}
    </ChartContainer>
  );
}
