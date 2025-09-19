import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useWeeklyEngagement } from "@/data/hooks/admin-dashboard/useWeeklyEngagement";
import { useEffect } from "react";
import dayjs from "dayjs";
import { Skeleton } from "@/components/ui/skeleton";

const fallback = [
  { day: "Sun", value: 0 },
  { day: "Mon", value: 0 },
  { day: "Tue", value: 0 },
  { day: "Wed", value: 0 },
  { day: "Thu", value: 0 },
  { day: "Fri", value: 0 },
  { day: "Sat", value: 0 },
];

export function WeeklyEngagement() {
  const { data, isLoading } = useWeeklyEngagement();

  useEffect(() => {
    console.log("Weekly engagement data:", data);
  }, [data]);

  const byDay: Record<string, number> = {};
  for (const p of data || []) {
    const dayLabel = dayjs(p.date).format("ddd");
    byDay[dayLabel] = p.count;
  }

  const order = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const chartData = order.map((d) => ({
    day: d,
    value: isLoading ? fallback.find((f) => f.day === d)!.value : byDay[d] ?? 0,
  }));

  if (isLoading) {
    return (
      <div className="w-full min-h-[200px]">
        <Skeleton className="h-[200px] w-full bg-white/10" />
      </div>
    );
  }

  return (
    <ChartContainer
      config={{
        value: {
          label: "Activity",
          color: "hsl(var(--chart-4))",
        },
      }}
      className="w-full min-h-[200px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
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
    </ChartContainer>
  );
}
