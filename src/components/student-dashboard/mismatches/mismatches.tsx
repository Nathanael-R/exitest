import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAverageMismatches } from "@/data/hooks/student-dashboard/useAverageEmotions";
import { useAuthStore } from "@/lib/authStore";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  Label,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

const MAX_MISMATCH_VALUE = 50;

const clampMismatchValue = (value?: number | null) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 0;
  }

  return Math.min(Math.max(value, 0), MAX_MISMATCH_VALUE);
};

export default function CoreSkills() {
  const user = useAuthStore((s) => s.user);
  const { t } = useTranslation();
  const userId = user?.uid || "";
  type RangeOption = "one" | "two" | "three" | "four" | "five" | "ten";
  const sortLimitMap: Record<RangeOption, number | undefined> = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    ten: 10,
  };

  const rangeOptions = useMemo(
    () =>
      (["one", "two", "three", "four", "five", "ten"] as RangeOption[]).map(
        (value) => ({
          value,
          label: t(`student.mismatch.select.${value}`),
        })
      ),
    [t]
  );

  const [selectedRange, setSelectedRange] = useState<RangeOption>("ten");
  const sortLimit = sortLimitMap[selectedRange];
  const { data } = useAverageMismatches(userId, sortLimit);
  const navigate = useNavigate();

  const firstMismatchValue = clampMismatchValue(data?.[0]?.deception);
  const secondMismatchValue = clampMismatchValue(data?.[0]?.emotions);
  const thirdMismatchValue = clampMismatchValue(data?.[0]?.objection);

  const chartConfig = useMemo(
    () =>
      ({
        safari: {
          label: t("student.mismatch.headers.deception"),
          color: "var(--color-amber-500)",
        },
      }) satisfies ChartConfig,
    [t]
  );

  const advancedChartConfig = useMemo(
    () =>
      ({
        advanced: {
          label: t("student.mismatch.headers.hidden"),
          color: "var(--color-purple-500)",
        },
      }) satisfies ChartConfig,
    [t]
  );

  const proChartConfig = useMemo(
    () =>
      ({
        pro: {
          label: t("student.mismatch.headers.authenticity"),
          color: "var(--color-blue-400)",
        },
      }) satisfies ChartConfig,
    [t]
  );

  const chartData = [
    {
      browser: "safari",
      visitors: firstMismatchValue,
      fill: "var(--color-safari)",
    },
  ];
  const advancedChartData = [
    {
      browser: "advanced",
      visitors: secondMismatchValue,
      fill: "var(--color-advanced)",
    },
  ];
  const proChartData = [
    { browser: "pro", visitors: thirdMismatchValue, fill: "var(--color-pro)" },
  ];

  const [isLg, setIsLg] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width:1024px)");
    const listener = () => setIsLg(mq.matches);
    listener();
    mq.addEventListener?.("change", listener);
    return () => mq.removeEventListener?.("change", listener);
  }, []);

  const lgScale = 1.1;
  const baseInner = 47;
  const baseOuter = 65;
  const innerRadius = isLg ? Math.round(baseInner * lgScale) : baseInner;
  const outerRadius = isLg ? Math.round(baseOuter * lgScale) : baseOuter;

  const basePolar = [99, 83] as const;
  const polarRadius = basePolar.map((p) =>
    isLg ? Math.round(p * lgScale) : p
  );

  return (
    <Card className="bg-transparent backdrop-blur-xl border-white/10 h-full">
      <CardHeader className="pt-2 flex flex-col xl:flex-row justify-between items-center">
        <CardTitle className="text-white text-2xl font-orbitron pt-2 text-center">
          {t("student.mismatch.title")}
        </CardTitle>
        <div className="flex flex-col md:flex-row items-center gap-2">
          <Select
            value={selectedRange}
            onValueChange={(value) => setSelectedRange(value as RangeOption)}
          >
            <SelectTrigger
              className="max-w-36 text-white rounded-l border  border-white/50 sm:ml-auto sm:flex "
              aria-label="Select a value"
              style={{ color: "white" }}
            >
              <SelectValue placeholder={t("student.mismatch.select.five")} />
            </SelectTrigger>
            <SelectContent
              className="rounded-xl bg-black text-white w-48"
              sideOffset={5}
            >
              {rangeOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value} className="hover:bg-white/10">
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={() =>
              navigate("/student-dashboard/workflows/extended-truth-matrix")
            }
            className="bg-white/5 border border-white/20 text-white"
          >
            {t("student.moreInfo", "More info")}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 h-full items-center gap-2 py-2">
        <div className="text-center">
          <ChartContainer
            config={chartConfig}
            className={`mx-auto aspect-square w-48 max-h-48`}
          >
            <RadialBarChart
              data={chartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={innerRadius}
              outerRadius={outerRadius}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, MAX_MISMATCH_VALUE]}
                tick={false}
              />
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
                            {firstMismatchValue}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80">
            {t("student.mismatch.headers.deception")}
          </p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={advancedChartConfig}
            className={`mx-auto aspect-square w-48 max-h-48`}
          >
            <RadialBarChart
              data={advancedChartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={innerRadius}
              outerRadius={outerRadius}
            >
              <PolarAngleAxis
                angleAxisId={0}
                type="number"
                domain={[0, MAX_MISMATCH_VALUE]}
                tick={false}
              />
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={polarRadius as number[]}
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
                            {secondMismatchValue}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80 text-base">
            {t("student.mismatch.headers.hidden")}
          </p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={proChartConfig}
            className={`mx-auto aspect-square w-48 max-h-48`}
          >
            <RadialBarChart
              data={proChartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={innerRadius}
              outerRadius={outerRadius}
            >
              <PolarAngleAxis
                angleAxisId={0}
                type="number"
                domain={[0, MAX_MISMATCH_VALUE]}
                tick={false}
              />
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={polarRadius as number[]}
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
                            {thirdMismatchValue}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
          <p className="text-white/80 text-base">
            {t("student.mismatch.headers.authenticity")}
          </p>
        </div>
        <p className="text-xs text-gray-400 col-span-full text-center mt-2">
          {t("student.mismatch.footer")}
        </p>
      </CardContent>
    </Card>
  );
}
