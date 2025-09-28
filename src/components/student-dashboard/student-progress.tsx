import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAverageEmotions } from "@/data/hooks/student-dashboard/useAverageEmotions";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";
import {
  Label,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ChartConfig, ChartContainer } from "../ui/chart";
import Challenges from "./challenges";
import { StudentWeeklyEngagement } from "./student-weekly-engagement";

const chartConfig = {
  safari: {
    label: "Safari",
    color: "var(--color-amber-500)",
  },
} satisfies ChartConfig;
const proChartConfig = {
  pro: {
    label: "Pro",
    color: "var(--color-blue-400)",
  },
} satisfies ChartConfig;
const advancedChartConfig = {
  advanced: {
    label: "Advanced",
    color: "var(--color-purple-500)",
  },
} satisfies ChartConfig;

export default function StudentProgressEngagement() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data: avgEmotions } = useAverageEmotions(userId);
  const emotions =
    Array.isArray(avgEmotions) && avgEmotions.length > 0
      ? avgEmotions[0].data
      : [];
  const parsePct = (p?: string) => {
    const n = parseFloat(String(p ?? "0").replace("%", ""));
    return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0;
  };
  const toTitle = (s?: string) =>
    s && s.length ? s.charAt(0).toUpperCase() + s.slice(1) : "-";

  const firstEmotion = emotions[0];
  const secondEmotion = emotions[1];
  const thirdEmotion = emotions[2];

  const firstEmotionPct = parsePct(firstEmotion?.percentage);
  const secondEmotionPct = parsePct(secondEmotion?.percentage);
  const thirdEmotionPct = parsePct(thirdEmotion?.percentage);

  const firstEmotionLabel = toTitle(firstEmotion?.emotion);
  const secondEmotionLabel = toTitle(secondEmotion?.emotion);
  const thirdEmotionLabel = toTitle(thirdEmotion?.emotion);

  const chartData = [
    {
      browser: "safari",
      visitors: firstEmotionPct,
      fill: "var(--color-safari)",
    },
  ];
  const advancedChartData = [
    {
      browser: "advanced",
      visitors: secondEmotionPct,
      fill: "var(--color-advanced)",
    },
  ];
  const proChartData = [
    { browser: "pro", visitors: thirdEmotionPct, fill: "var(--color-pro)" },
  ];

  const EmotionCharts = () => {
    if (emotions.length === 0) {
      return (
        <div className="mt-5 w-full">
          <p className="text-white/80 text-center">No data found</p>
        </div>
      );
    }
    return (
      <CardContent className="grid grid-cols-1 sm:grid-cols-3">
        <div className="text-center">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square w-[150px] max-h-[150px] "
          >
            <RadialBarChart
              data={chartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={52}
              outerRadius={70}
            >
              <PolarAngleAxis type="number" domain={[30, 100]} tick={false} />
              <RadialBar
                dataKey="visitors"
                cornerRadius={10}
                background={{ fill: "var(--color-safari)", opacity: 0.2 }}
              />
              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-yellow-500 text-3xl font-bold"
                          >
                            {firstEmotionPct.toFixed(0)}%
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">{firstEmotionLabel}</p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={advancedChartConfig}
            className="mx-auto aspect-square w-[150px] max-h-[150px]"
          >
            <RadialBarChart
              data={advancedChartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={52}
              outerRadius={70}
            >
              <PolarAngleAxis
                angleAxisId={0}
                type="number"
                domain={[0, 100]}
                tick={false}
              />
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={[76, 64]}
              />
              <RadialBar
                angleAxisId={0}
                dataKey="visitors"
                cornerRadius={10}
                background={{ fill: "var(--color-advanced)", opacity: 0.2 }}
              />
              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-purple-500 text-3xl font-bold"
                          >
                            {secondEmotionPct.toFixed(0)}%
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">{secondEmotionLabel}</p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={proChartConfig}
            className="mx-auto aspect-square w-[150px] max-h-[180px]"
          >
            <RadialBarChart
              data={proChartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={52}
              outerRadius={70}
            >
              <PolarAngleAxis
                angleAxisId={0}
                type="number"
                domain={[0, 100]}
                tick={false}
              />
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={[76, 64]}
              />
              <RadialBar
                angleAxisId={0}
                dataKey="visitors"
                cornerRadius={10}
                background={{ fill: "var(--color-pro)", opacity: 0.2 }}
              />
              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-blue-400 text-3xl font-bold"
                          >
                            {thirdEmotionPct.toFixed(0)}%
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">{thirdEmotionLabel}</p>
        </div>
      </CardContent>
    );
  };

  return (
    <div className="mt-5 w-full">
      <Challenges />
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Dialog>
          <DialogTrigger asChild>
            <Card className="bg-transparent border-white/10 backdrop-blur-xl lg:col-span-2 cursor-pointer">
              <EmotionCharts />
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">
                {t("student.averageEmotionsTitle", "Top Emotions")}
              </DialogTitle>
            </DialogHeader>
            <EmotionCharts />
            <DialogFooter className="mt-3 text-sm text-white/80">
              {t("student.averageEmotionsSummary")}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Card className="bg-transparent border-white/10 backdrop-blur-xl pb-0 gap-0 cursor-pointer">
              <CardHeader className="text-center">
                <CardTitle className="text-white text-2xl font-medium font-orbitron">
                  {t("admin.weeklyEngagement")}
                </CardTitle>
              </CardHeader>
              <CardContent className="">
                <StudentWeeklyEngagement />
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-white/5 backdrop-blur-md border border-white/20 text-white">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">
                {t("admin.weeklyEngagement")}
              </DialogTitle>
            </DialogHeader>
            <StudentWeeklyEngagement />
            <DialogFooter className="mt-3 text-sm text-white/80">
              {avgEmotions?.[0]?.summary ??
                t("student.weeklyEngagementSummary")}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
