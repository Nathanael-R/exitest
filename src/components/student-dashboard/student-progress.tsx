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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ChartConfig, ChartContainer } from "../ui/chart";
import { StudentWeeklyEngagement } from "./student-weekly-engagement";
import Challenges from "./challenges";

// Charts will be driven by average emotions API data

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
  return (
    <div className="mt-5 w-full">
      <Challenges />
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="bg-transparent border-white/10 backdrop-blur-xl lg:col-span-2">
          <CardContent className="grid grid-cols-3">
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
                  <PolarAngleAxis
                    type="number"
                    domain={[30, 100]}
                    tick={false}
                  />
                  <RadialBar
                    dataKey="visitors"
                    cornerRadius={10}
                    background={{ fill: "var(--color-safari)", opacity: 0.2 }}
                  />
                  <PolarRadiusAxis
                    tick={false}
                    tickLine={false}
                    axisLine={false}
                  >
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
                                {firstEmotionPct}%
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
              <p className="text-white/80">{t("student.moreThan10Sessions")}</p>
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
                  <PolarRadiusAxis
                    tick={false}
                    tickLine={false}
                    axisLine={false}
                  >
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
                                {secondEmotionPct}%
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
              <p className="text-white/80">{t("student.distracted")}</p>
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
                  <PolarRadiusAxis
                    tick={false}
                    tickLine={false}
                    axisLine={false}
                  >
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
                                {thirdEmotionPct}%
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
              <p className="text-white/80">+3%</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-transparent border-white/10 backdrop-blur-xl pb-0 gap-0">
          <CardHeader className="text-center">
            <CardTitle className="text-white text-2xl font-medium font-orbitron">
              {t("admin.weeklyEngagement")}
            </CardTitle>
            <CardDescription>You're on a 7 day streak</CardDescription>
          </CardHeader>
          <CardContent className="">
            <StudentWeeklyEngagement />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
