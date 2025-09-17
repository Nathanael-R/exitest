import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { day: "Sun", value: 45 },
  { day: "Mon", value: 65 },
  { day: "Tue", value: 55 },
  { day: "Wed", value: 75 },
  { day: "Thu", value: 60 },
  { day: "Fri", value: 85 },
  { day: "Sat", value: 70 },
]

export function StudentWeeklyEngagement() {
  return (
    <ChartContainer
      config={{
        value: {
          label: "Activity",
          color: "hsl(var(--chart-4))",
        },
      }}
      className="w-full min-h-[100px]"
    >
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
          <Bar dataKey="value" fill="var(--color-green-300)" radius={[4, 4, 0, 0]}/>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
