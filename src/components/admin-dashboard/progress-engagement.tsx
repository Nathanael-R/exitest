import {
  Label,
  PolarGrid,
  PolarAngleAxis,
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
import ProposalComp from "./proposal";
import { WeeklyEngagement } from "./weekly-engagement";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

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

export default function ProgressEngagement() {
  const navigate = useNavigate();
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-4">
      <Card className="bg-transparent border-white/10 backdrop-blur-xl lg:col-span-2">
        <CardHeader className="flex justify-between items-center md:px-15 ">
          <CardTitle className="text-white text-2xl font-medium font-orbitron">
            Student Progress Distribution
          </CardTitle>
          <Button className="bg-white/10 border-white/20" onClick={() => navigate("/admin-dashboard/students-progress")}>
            View details
          </Button>
        </CardHeader>
        <CardContent className="grid grid-cols-3">
          <div className="text-center">
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square w-[150px] max-h-[150px]"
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
                              75
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </PolarRadiusAxis>
              </RadialBarChart>
            </ChartContainer>
            <p className="text-white/80">Beginners</p>
            <p className="text-white/80">{`>10 Sessions`}</p>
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
                              28
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </PolarRadiusAxis>
              </RadialBarChart>
            </ChartContainer>
            <p className="text-white/80">Advanced</p>
            <p className="text-white/80">{`>100 Sessions`}</p>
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
                              10
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </PolarRadiusAxis>
              </RadialBarChart>
            </ChartContainer>
            <p className="text-white/80">Pro</p>
            <p className="text-white/80">{`>500 Sessions`}</p>
          </div>
        </CardContent>
      </Card>

      <ProposalComp />
      <Card className="bg-transparent border-white/10 backdrop-blur-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-white text-2xl font-medium font-orbitron">
            Weekly Engagement
          </CardTitle>
          <CardDescription>Student activity over the week</CardDescription>
        </CardHeader>
        <CardContent className="">
          <WeeklyEngagement />
        </CardContent>
      </Card>
    </div>
  );
}
