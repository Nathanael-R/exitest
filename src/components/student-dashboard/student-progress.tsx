import { Clock, Heart } from "lucide-react";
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
import { useTranslation } from "react-i18next";

const chartData = [
  { browser: "safari", visitors: 75, fill: "var(--color-safari)" },
];
const proChartData = [
  { browser: "pro", visitors: 10, fill: "var(--color-pro)" },
];
const advancedChartData = [
  { browser: "advanced", visitors: 28, fill: "var(--color-advanced)" },
];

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
  return (
    <div className="mt-5 w-full">
      <Card className="border-white/20 bg-transparent backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white text-center font-orbitron text-lg">
            {t("student.topChallenges")}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-white/70 flex *:flex-grow gap-5 items-center">
          <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
            <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
              <Clock className="text-white/50" size={20} />
            </div>
            <div className="space-y-1">
              <p>{t("student.difficultyDeadlines")}</p>
              <p className="text-xs">{t("student.focusTimeManagement")}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
            <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
              <Heart className="text-white/50" size={20} />
            </div>
            <div className="space-y-1">
              <p>{t("student.highStressLevels")}</p>
              <p className="text-xs">{t("student.focusStressManagement")}</p>
            </div>
          </div>
        </CardContent>
      </Card>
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
                                65%
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  </PolarRadiusAxis>
                </RadialBarChart>
              </ChartContainer>
              <p className="text-white/80">{t("student.avgConfidence")}</p>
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
                                25%
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  </PolarRadiusAxis>
                </RadialBarChart>
              </ChartContainer>
              <p className="text-white/80">{t("student.avgFocus")}</p>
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
                                10%
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  </PolarRadiusAxis>
                </RadialBarChart>
              </ChartContainer>
              <p className="text-white/80">Negotiation Skill</p>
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
