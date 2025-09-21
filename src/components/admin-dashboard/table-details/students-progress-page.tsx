import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Label,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";
import StudentsByLevelTable from "./students-by-level";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useProgressDistribution } from "@/data/hooks/admin-dashboard/useProgressDistribution";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/language-switcher";

export default function StudentsProgressPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { data, isLoading } = useProgressDistribution();
  const chartDataDefault = [
    { browser: "beginner", visitors: 75, fill: "var(--color-safari)" },
  ];
  const proChartDataDefault = [
    { browser: "pro", visitors: 10, fill: "var(--color-pro)" },
  ];
  const advancedChartDataDefault = [
    { browser: "advanced", visitors: 28, fill: "var(--color-advanced)" },
  ];

  const beginnerValue = data?.Beginner ?? 0;
  const advancedValue = data?.Advance ?? 0;
  const proValue = data?.Pro ?? 0;

  const beginnerChart = [
    {
      browser: "beginner",
      visitors: beginnerValue,
      fill: "var(--color-safari)",
    },
  ];
  const advancedChart = [
    {
      browser: "advanced",
      visitors: advancedValue,
      fill: "var(--color-advanced)",
    },
  ];
  const proChart = [
    { browser: "pro", visitors: proValue, fill: "var(--color-pro)" },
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
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl p-5 md:py-10 space-y-5">
        <div className="flex items-center justify-between px-2">
          <p className="font-semibold tracking-wider font-zendot text-center text-xl">
            {t("app.brand")}
          </p>
          <div className="flex gap-3 items-center">
            <LanguageSwitcher />
            <Button
              className="bg-white/10 border-white/20"
              onClick={() => navigate("/extended-avatar")}
            >
              {t("admin.testAvatar")}
            </Button>
            <Button
              className="bg-white/10 border-white/20"
              onClick={() => navigate("/admin-dashboard/workflows")}
            >
              {t("admin.viewSessions")}
            </Button>
            <Button
              className="bg-white/10 border-white/20"
              onClick={() => navigate("/admin-dashboard/all-students")}
            >
              {t("admin.viewStudents")}
            </Button>
          </div>
        </div>
        <Breadcrumb className="px-2">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin-dashboard">
                <Home size={18} />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin-dashboard/students-progress">
                {t("admin.breadcrumbs.dashboard")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-white">
                {t("admin.progressDistribution")}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Card className="bg-transparent border-white/10 backdrop-blur-xl lg:col-span-2">
          <CardHeader className="text-center">
            <CardTitle className="text-white text-2xl font-medium font-orbitron">
              {t("admin.progressDistribution")}
            </CardTitle>
            <CardDescription>
              {t("admin.progressBasedOnSessions")}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap md:flex-nowrap items-center justify-center md:gap-10">
            <div className="text-center">
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square w-[150px] max-h-[150px]"
              >
                <RadialBarChart
                  data={isLoading ? chartDataDefault : beginnerChart}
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
                                {isLoading ? "--" : String(beginnerValue)}
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  </PolarRadiusAxis>
                </RadialBarChart>
              </ChartContainer>
              <p className="text-white/80">{t("admin.levels.beginnerPlural")}</p>
              <p className="text-white/80">{t("admin.sessionsGt10")}</p>
            </div>
            <div className="text-center">
              <ChartContainer
                config={advancedChartConfig}
                className="mx-auto aspect-square w-[150px] max-h-[150px]"
              >
                <RadialBarChart
                  data={isLoading ? advancedChartDataDefault : advancedChart}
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
                                {isLoading ? "--" : String(advancedValue)}
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  </PolarRadiusAxis>
                </RadialBarChart>
              </ChartContainer>
              <p className="text-white/80">{t("admin.levels.advanced")}</p>
              <p className="text-white/80">{t("admin.sessionsGt100")}</p>
            </div>
            <div className="text-center">
              <ChartContainer
                config={proChartConfig}
                className="mx-auto aspect-square w-[150px] max-h-[180px]"
              >
                <RadialBarChart
                  data={isLoading ? proChartDataDefault : proChart}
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
                                {isLoading ? "--" : data ? data.Pro : 0}
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  </PolarRadiusAxis>
                </RadialBarChart>
              </ChartContainer>
              <p className="text-white/80">{t("admin.levels.pro")}</p>
              <p className="text-white/80">{t("admin.sessionsGt500")}</p>
            </div>
          </CardContent>
        </Card>

        <StudentsByLevelTable />
      </div>
    </div>
  );
}
