import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

function UserEmotion() {
  const segments = [
    {
      time: "00:00:15",
      note: "The participant showed a neutral face and open posture, appearing attentive.",
    },
    {
      time: "00:00:30",
      note: "A smile and relaxed posture suggested clear engagement.",
    },
    {
      time: "00:00:45",
      note: "Expressive body language and a smile indicated high engagement.",
    },
    {
      time: "00:01:05",
      note: "Neutral expression with lingering positive attention.",
    },
    {
      time: "00:01:20",
      note: "A frown and closed posture indicated frustration.",
    },
    {
      time: "00:01:35",
      note: "Leaning back with a neutral face suggested disengagement.",
    },
    {
      time: "00:01:50",
      note: "Maintained neutral expression but appeared more focused.",
    },
    {
      time: "00:02:05",
      note: "Started distracted looking at phone, became focused by midpoint, positive and engaged throughout product demonstration.",
    },
    {
      time: "00:02:20",
      note: "A frown and closed posture indicated frustration.",
    },
    {
      time: "00:02:35",
      note: "Neutral expression with lingering positive attention.",
    },
    {
      time: "00:02:45",
      note: "Smirking with an upright posture hinted at renewed interest.",
    },
  ];

  const chartData = useMemo(
    () => [
      { month: "00:00", label: "Frustration", mobile: 60 },
      { month: "03:00", label: "Confusion", mobile: 65 },
      { month: "06:00", label: "Flow", mobile: 90 },
      { month: "06:00", label: "Confusion", mobile: 50 },
      { month: "06:00", label: "Confusion", mobile: 40 },
      { month: "06:00", label: "Flow", mobile: 75 },
      { month: "06:00", label: "Flow", mobile: 72 },
    ],
    []
  );

  const yTicks = useMemo(() => [0, 50, 100], []);

  const tickToLabel = useMemo(() => {
    const map = new Map<number, string>();
    const defaultTicks = [0, 50, 100];
    type ChartDatum = { label: string; mobile?: number; tick?: number };
    chartData.forEach((c: ChartDatum, i) => {
      const tick = c.tick;
      if (typeof tick === "number") {
        map.set(tick, c.label);
      } else if (defaultTicks[i] !== undefined) {
        map.set(defaultTicks[i], c.label);
      }
    });
    return map;
  }, [chartData]);
  const chartConfig = {
    mobile: {
      label: "Mobile",
      color: "#FFFFFF20",
    },
  } satisfies ChartConfig;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="bg-brand-primary border-brand-border rounded-xl">
        <CardHeader>
          <CardTitle className="text-lg font-medium text-white">
            6.1 - Emotion stream graph
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="py-6">
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={5}
                ticks={yTicks}
                tickFormatter={(value) =>
                  tickToLabel.get(Number(value)) ?? String(value)
                }
                domain={[0, 100]}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <defs>
                <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-mobile)"
                    stopOpacity={0.9}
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
                fill="url(#fillMobile)"
                fillOpacity={0.8}
                stroke="white"
                stackId="a"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="bg-brand-primary border-brand-border pt-8 pb-5 rounded-xl">
        <CardContent>
          <div className="space-y-3">
            {segments.map((item, index) => (
              <div key={index} className="flex gap-3">
                <span className="text-gray-300 tabular-nums">{item.time}</span>
                <span className="text-white">-</span>
                <span className="text-gray-300">{item.note}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default UserEmotion;
