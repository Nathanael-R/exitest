import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { useAverageEmotions } from "@/data/hooks/student-dashboard/useAverageEmotions";
import { useAuthStore } from "@/lib/authStore";
// no i18n needed in this component
import { useEffect, useState } from "react";
import {
  Label,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

export default function CoreSkills() {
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

  const firstEmotion = emotions[0];
  const secondEmotion = emotions[1];
  const thirdEmotion = emotions[2];

  const firstEmotionPct = parsePct(firstEmotion?.percentage ?? 0);
  const secondEmotionPct = parsePct(secondEmotion?.percentage ?? 0);
  const thirdEmotionPct = parsePct(thirdEmotion?.percentage ?? 0);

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

  const [isLg, setIsLg] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width:1024px)");
    const listener = () => setIsLg(mq.matches);
    listener();
    mq.addEventListener?.("change", listener);
    return () => mq.removeEventListener?.("change", listener);
  }, []);

  // Base sizes (current md sizes)
  const baseContainer = 112; // px
  const lgScale = 1.3; // increase by 30% on lg+
  const containerSize = isLg
    ? Math.round(baseContainer * lgScale)
    : baseContainer;

  const baseInner = 47;
  const baseOuter = 65;
  const innerRadius = isLg ? Math.round(baseInner * lgScale) : baseInner;
  const outerRadius = isLg ? Math.round(baseOuter * lgScale) : baseOuter;

  const basePolar = [99, 83] as const;
  const polarRadius = basePolar.map((p) =>
    isLg ? Math.round(p * lgScale) : p
  );

  return (
    <Card className="bg-white/5 border-none h-full">
      <CardHeader className="pt-2 flex flex-row justify-between items-center">
        <CardTitle className="text-white text-xl font-orbitron pt-2 text-center">
          Core Skills
        </CardTitle>
        <Button className="bg-white/10">More info</Button>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-3 h-full items-center gap-2 py-2">
        <div className="text-center">
          <ChartContainer
            config={chartConfig}
            className={`mx-auto aspect-square w-[${containerSize}px] max-h-[${containerSize}px] lg:w-[${Math.round(
              baseContainer * lgScale
            )}px] lg:max-h-[${Math.round(baseContainer * lgScale)}px]`}
          >
            <RadialBarChart
              data={chartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={innerRadius}
              outerRadius={outerRadius}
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
            className={`mx-auto aspect-square w-[${containerSize}px] max-h-[${containerSize}px] lg:w-[${Math.round(
              baseContainer * lgScale
            )}px] lg:max-h-[${Math.round(baseContainer * lgScale)}px]`}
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
                domain={[0, 100]}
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
          <p className="text-white/80 text-base">{secondEmotionLabel}</p>
        </div>
        <div className="text-center">
          <ChartContainer
            config={proChartConfig}
            className={`mx-auto aspect-square w-[${containerSize}px] max-h-[${containerSize}px] lg:w-[${Math.round(
              baseContainer * lgScale
            )}px] lg:max-h-[${Math.round(baseContainer * lgScale)}px]`}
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
                domain={[0, 100]}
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
          <p className="text-white/80 text-base">{thirdEmotionLabel}</p>
        </div>
      </CardContent>
    </Card>
  );
}
