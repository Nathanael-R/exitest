import { useExtendedTruthFlags } from "@/data/hooks/admin-dashboard/useExtendedTruthFlag";
import { useTranslation } from "react-i18next";
import { Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// Button intentionally removed to keep the compact layout
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Button } from "@/components/ui/button";

export default function TruthFlag() {
  const { t } = useTranslation();
  const { data } = useExtendedTruthFlags();
  const chartData = [
    {
      type: "matches",
      visitors: data?.matches ?? 0,
      fill: "var(--color-matches)",
    },
    {
      type: "mismatches",
      visitors: data?.mismatches ?? 0,
      fill: "var(--color-mismatches)",
    },
  ];

  const chartConfig = {
    matches: {
      label: t("admin.xtm.matches", "Matches"),
      color: "var(--color-green-300)",
    },
    mismatches: {
      label: t("admin.xtm.mismatches", "Mismatches"),
      color: "var(--color-red-500)",
    },
  } satisfies ChartConfig;
  return (
    <Card className="bg-transparent backdrop-blur-xl border-white/10 h-full">
      <CardHeader className="py-2">
        <div>
          <CardTitle className="text-white text-xl font-orbitron text-center">
            {t("admin.xtm.flagsTitle", "Extended Truth Flags")}
          </CardTitle>
        </div>
        <CardDescription className="text-sm text-white/70 text-center">
          {t(
            "admin.xtm.flagsDescription",
            "% Matches & mismatches across sessions"
          )}
        </CardDescription>
        <Button className="bg-white/10 w-fit mx-auto">More info</Button>
      </CardHeader>

      <CardContent className="justify-center items-center flex py-2">
        <ChartContainer
          config={chartConfig}
          className="mx-auto w-full md:min-w-[100px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={48}
              outerRadius={72}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col xl:flex-row gap-2 py-2">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-green-300 rounded-sm"></div>
          <span className="text-base text-white/70">
            {t("admin.xtm.matches", "Matches")}
          </span>
          <span className="ml-auto text-base text-white">
            ({data?.matchPercentage ?? 0})
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
          <span className="text-base text-white/70">
            {t("admin.xtm.mismatches", "Mismatches")}
          </span>
          <span className="ml-auto text-base text-white">
            ({data?.mismatchPercentage ?? 0})
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
