import { useProgressDistribution } from "@/data/hooks/admin-dashboard/useProgressDistribution";
import { useNavigate } from "react-router-dom";
import {
    Label,
    PolarAngleAxis,
    PolarGrid,
    PolarRadiusAxis,
    RadialBar,
    RadialBarChart,
} from "recharts";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ChartConfig, ChartContainer } from "../ui/chart";
import { Skeleton } from "../ui/skeleton";
import { useTranslation } from "react-i18next";

//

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
function ProgressDistribution() {
  const navigate = useNavigate();
  const { data, isLoading } = useProgressDistribution();
  const { t } = useTranslation();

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
  return (
    <Card className="bg-transparent border-white/10 backdrop-blur-xl lg:col-span-2">
      <CardHeader className="flex justify-between items-center md:px-15 ">
        <CardTitle className="text-white text-2xl font-medium font-orbitron">
          {t("admin.progressDistribution", "Student Progress Distribution")}
        </CardTitle>
        <Button
          className="bg-white/10 border-white/20"
          onClick={() => navigate("/admin-dashboard/students-progress")}
        >
          {t("admin.viewDetails")}
        </Button>
      </CardHeader>
      <CardContent className="grid grid-cols-3">
        {isLoading ? (
          <>
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-[180px] w-[180px] rounded-full bg-white/10" />
              <Skeleton className="h-4 w-24 bg-white/10" />
              <Skeleton className="h-3 w-28 bg-white/10" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-[180px] w-[180px] rounded-full bg-white/10" />
              <Skeleton className="h-4 w-24 bg-white/10" />
              <Skeleton className="h-3 w-28 bg-white/10" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-[180px] w-[180px] rounded-full bg-white/10" />
              <Skeleton className="h-4 w-24 bg-white/10" />
              <Skeleton className="h-3 w-28 bg-white/10" />
            </div>
          </>
        ) : (
          <>
        <div className="text-center">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square w-[150px] max-h-[150px]"
          >
            <RadialBarChart
              data={beginnerChart}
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
                            {String(beginnerValue)}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">{t("admin.beginner", "Beginners")}</p>
          <p className="text-white/80">{t("student.moreThan10Sessions")}</p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={advancedChartConfig}
            className="mx-auto aspect-square w-[150px] max-h-[150px]"
          >
            <RadialBarChart
              data={advancedChart}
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
                            {String(advancedValue)}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">{t("admin.advanced", "Advanced")}</p>
          <p className="text-white/80">{t("admin.moreThan100Sessions", ">100 Sessions")}</p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={proChartConfig}
            className="mx-auto aspect-square w-[150px] max-h-[180px]"
          >
            <RadialBarChart
              data={proChart}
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
                            {data ? data.Pro : 0}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">{t("admin.pro", "Pro")}</p>
          <p className="text-white/80">{t("admin.moreThan500Sessions", ">500 Sessions")}</p>
        </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default ProgressDistribution;
