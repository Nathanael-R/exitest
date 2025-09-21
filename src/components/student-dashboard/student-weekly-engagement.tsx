import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useStudentWeeklyEngagement } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
import type { fetchStudentWeeklyEngagementResponse } from "@/types/data/student";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";

const ADMIN_ID = "demo-admin";

export function StudentWeeklyEngagement() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const query = useStudentWeeklyEngagement(ADMIN_ID, userId);
  const { t } = useTranslation();

  let data: { day: string; value: number }[] = [];
  if (query.isSuccess && query.data) {
    const payload = query.data as fetchStudentWeeklyEngagementResponse;
    const list = Array.isArray(payload.weeklyEngagement)
      ? payload.weeklyEngagement[0]
      : [];
    if (Array.isArray(list) && list.length) {
      data = list.map((d) => ({ day: d.date, value: d.count }));
    }
  }

  const isBusy = query.isLoading || query.isFetching;

  return (
    <ChartContainer
      config={{ value: { label: t("admin.studentActivityWeek"), color: "hsl(var(--chart-4))" } }}
      className="w-full min-h-[100px]"
    >
      {query.isError ? (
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
      ) : isBusy ? (
        <div className="flex items-center justify-center h-36">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
        </div>
      ) : data.length === 0 ? (
        <div className="p-6 text-center text-gray-400">{t("student.noDataFound")}</div>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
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
