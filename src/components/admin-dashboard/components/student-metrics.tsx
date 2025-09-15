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
import { IconNode } from "lucide-react";
import { Area, AreaChart } from "recharts";

export default function Metric({
  label,
  value,
  trend,
  icon: Icon,
}: {
  label: string;
  value: string;
  trend?: string;
  icon: React.ReactElement<IconNode>;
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
    <Card className="backdrop-blur supports-[backdrop-filter]:bg-white/5 border-white/10 text-white">
      <CardHeader className="pb-2 flex justify-between">
        <CardDescription className="text-white/60">{label}</CardDescription>
        <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500">
          {Icon}
        </div>
      </CardHeader>
      <CardContent className="flex justify-between items-center">
        <div className="flex items-baseline gap-2">
          <div className="text-3xl font-semibold">{value}</div>
          {trend ? (
            <span className="text-emerald-400 text-xs">{trend}</span>
          ) : null}
        </div>
        <ChartContainer config={chartConfig} className="h-20">
          <AreaChart accessibilityLayer data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="mobile"
              type="natural"
              fill="green"
              fillOpacity={0.01}
              stroke="green"
              strokeWidth={3}
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
