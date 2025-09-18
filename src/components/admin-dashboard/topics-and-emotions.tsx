import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const chartData = [
  { month: "Growth", desktop: 100 },
  { month: "Speaking", desktop: 70 },
  { month: "Aversion", desktop: 150 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;
const secondChartData = [
  { month: "Overwhelmed", desktop: 40 },
  { month: "Angry", desktop: 60 },
  { month: "Motivated", desktop: 80 },
];

const secondChartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;
export default function TopicsAndEmotions() {
  const navigate = useNavigate();
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
      <Card className="border-white/20 rounded-2xl backdrop-blur-xl bg-transparent">
        <CardHeader className="flex justify-between items-center">
          <CardTitle className="text-white text-2xl font-orbitron">
            Topics Discussed
          </CardTitle>
          <Button className="bg-white/10 border-white/20" onClick={() => navigate("/admin-dashboard/topics")}>View details</Button>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="max-h-48 w-full px-2">
            <BarChart accessibilityLayer data={chartData} layout="vertical">
              <XAxis
                type="number"
                dataKey="desktop"
                axisLine={false}
                tickMargin={10}
              />
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="month"
                type="category"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="desktop"
                fill="var(--color-white)"
                barSize={12}
                radius={[0, 10, 10, 0]}
              />
            </BarChart>
          </ChartContainer>
          <p className="text-white/90 text-sm font-orbitron text-center mt-2">
            Frequency
          </p>
        </CardContent>
      </Card>
      <Card className="border-white/20 rounded-2xl backdrop-blur-xl bg-transparent">
        <CardHeader className="flex justify-between items-center">
          <CardTitle className="text-white text-2xl font-orbitron">
            Most Common Emotional States
          </CardTitle>
          <Button className="bg-white/10 border-white/20" onClick={() => navigate("/admin-dashboard/emotional-states")}>View details</Button>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={secondChartConfig}
            className="max-h-48 w-full px-2"
          >
            <BarChart
              accessibilityLayer
              data={secondChartData}
              layout="vertical"
              margin={{ left: 40, right: 10 }} // Increased left margin for more label space
            >
              <XAxis
                type="number"
                dataKey="desktop"
                axisLine={false}
                tickMargin={10}
              />
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="month"
                type="category"
                tickLine={false}
                tickMargin={20} // Increased tick margin for more space
                axisLine={false}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="desktop"
                fill="var(--color-white)"
                barSize={12}
                radius={[0, 10, 10, 0]}
              />
            </BarChart>
          </ChartContainer>
          <p className="text-white/90 text-sm font-orbitron text-center mt-2">
            Frequency
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
