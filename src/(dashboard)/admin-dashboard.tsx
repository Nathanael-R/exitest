import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import Metric from "@/components/admin-dashboard/components/student-metrics";
import { Award, Group } from "lucide-react";
import ConfidenceChart from "@/components/admin-dashboard/confidence-chart";
// no-op

const focusData = [
  { day: "Mon", focus: 64 },
  { day: "Tue", focus: 58 },
  { day: "Wed", focus: 66 },
  { day: "Thu", focus: 61 },
  { day: "Fri", focus: 63 },
  { day: "Sat", focus: 82 },
  { day: "Sun", focus: 60 },
];

const journeyData = Array.from({ length: 18 }).map((_, i) => ({
  step: i + 1,
  val: Math.round(10 + Math.random() * 40),
}));

const stressData = Array.from({ length: 28 }).map((_, i) => ({
  t: i + 1,
  val: Math.round(20 + Math.random() * 50),
}));

const progressPercentage = 62;
const chartConfig = {
  focus: {
    label: "Focus",
    color: "hsl(var(--chart-1))",
  },
  val: { label: "Value", color: "hsl(var(--chart-2))" },
};

export default function AdminDashboard() {
  return (
    <div className="min-h-[100dvh] w-full bg-[#0e0f12] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top bar actions */}
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold tracking-wider">EXIDEUS</div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white"
            >
              Test Avatar
            </Button>
            <Button
              variant="outline"
              className="bg-white/5 border-white/20 text-white"
            >
              View Sessions
            </Button>
            <Button className="bg-white text-black hover:bg-white/90">
              View Students
            </Button>
          </div>
        </div>

        <WelcomeHeader progressPercentage={progressPercentage} />

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Metric
            label="Total Students"
            value="120"
            trend="+5%"
            icon={<Group className="text-blue-400" size={20} />}
          />
          <Metric
            label="Average Progress Score"
            value="78%"
            trend="+5%"
            icon={<Award className="text-blue-400" size={20} />}
          />
          <ConfidenceChart />
        </div>

        {/* Rings + Focus chart */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="border-white/10 bg-white/5 lg:col-span-1">
            <CardContent className="flex items-center justify-center gap-6 p-6">
              <div className="text-center">
                <div className="mx-auto size-28 rounded-full border border-white/20 p-2">
                  <div className="size-full rounded-full border-4 border-cyan-400/60" />
                </div>
                <div className="mt-2 text-sm text-white/80">
                  20 Students Streak
                </div>
              </div>
              <div className="text-center">
                <div className="mx-auto size-28 rounded-full border border-white/20 p-2">
                  <div className="size-full rounded-full border-4 border-fuchsia-500/70" />
                </div>
                <div className="mt-2 text-sm text-white/80">
                  Peak Confidence Unlocked
                </div>
              </div>
              <div className="text-center">
                <div className="mx-auto size-28 rounded-full border border-white/20 p-2">
                  <div className="size-full rounded-full border-4 border-amber-400/80" />
                </div>
                <div className="mt-2 text-sm text-white/80">
                  Top Emotion: Anxiety
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 lg:col-span-2">
            <CardHeader className="pb-0">
              <CardTitle>Average Focus Level</CardTitle>
              <CardDescription>Focus improved 10% this week</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <ChartContainer config={chartConfig} className="h-56">
                <AreaChart
                  data={focusData}
                  margin={{ left: 0, right: 0, top: 10, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="focusGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="hsl(var(--chart-1))"
                        stopOpacity={0.8}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--chart-1))"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="hsl(var(--border))"
                    opacity={0.2}
                    vertical={false}
                  />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <ChartTooltip
                    cursor={{ stroke: "hsl(var(--border))" }}
                    content={<ChartTooltipContent />}
                  />
                  <Area
                    type="monotone"
                    dataKey="focus"
                    stroke="hsl(var(--chart-1))"
                    fill="url(#focusGradient)"
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom charts */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="border-white/10 bg-white/5 lg:col-span-2">
            <CardHeader>
              <CardTitle>Emotional Journey Per Progress</CardTitle>
              <CardDescription>
                Beginners lose confidence near the end of sessions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-48">
                <BarChart
                  data={journeyData}
                  margin={{ left: 0, right: 0, top: 5, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke="hsl(var(--border))"
                    opacity={0.2}
                    vertical={false}
                  />
                  <XAxis dataKey="step" tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="val"
                    radius={[4, 4, 0, 0]}
                    fill="hsl(var(--chart-3))"
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle>Average Stress Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-48">
                <BarChart
                  data={stressData}
                  margin={{ left: 0, right: 0, top: 5, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke="hsl(var(--border))"
                    opacity={0.2}
                    vertical={false}
                  />
                  <XAxis dataKey="t" tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="val"
                    radius={[3, 3, 0, 0]}
                    fill="hsl(var(--chart-4))"
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
