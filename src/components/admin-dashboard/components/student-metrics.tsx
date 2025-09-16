import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
} from "@/components/ui/card";
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { Area, AreaChart } from "recharts";

export default function Metric({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend?: string;
}) {
  const chartData = [
    { month: "January", mobile: 80 },
    { month: "February", mobile: 200 },
    { month: "March", mobile: 120 },
    { month: "April", mobile: 190 },
    { month: "May", mobile: 130 },
    { month: "June", mobile: 140 },
  ];

  const chartConfig = {
    mobile: {
      label: "Mobile",
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig;
  return (
    <Card className="backdrop-blur-xl bg-transparent border-white/10 text-white py-0">
      <CardHeader className="flex justify-between items-center pt-4">
        <CardDescription className="text-white/60">{label}</CardDescription>
        <Button className="bg-white/5">View</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline gap-2">
          <div className="text-3xl font-semibold">{value}</div>
          {trend ? (
            <span
              className={
                "text-xs " + (trend.trim().startsWith("-") ? "text-red-400" : "text-emerald-400")
              }
            >
              {trend}
            </span>
          ) : null}
        </div>
        <ChartContainer config={chartConfig} className="h-20 w-full">
          <AreaChart accessibilityLayer data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="whiteGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="white" stopOpacity={0.8} />
                <stop offset="50%" stopColor="white" stopOpacity={0.1} />
                <stop offset="95%" stopColor="white" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <Area
              dataKey="mobile"
              type="natural"
              fill="url(#whiteGradient)"
              fillOpacity={0.2}
              stroke="white"
              strokeWidth={3}
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
