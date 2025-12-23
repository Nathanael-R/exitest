import { useExtendedTruthFlags } from "@/data/hooks/admin-dashboard/useExtendedTruthFlag";
import { Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import { useTranslation } from "react-i18next";

export default function ProposalComp() {
  const { t } = useTranslation();
  const { data } = useExtendedTruthFlags();
  const chartData = [
    { type: "matches", visitors: data?.matches ?? 0, fill: "var(--color-matches)" },
    { type: "mismatches", visitors: data?.mismatches ?? 0, fill: "var(--color-mismatches)" },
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
    <Card className="bg-transparent backdrop-blur-xl border-white/10">
      <CardHeader>
        <CardTitle className="text-center text-white text-2xl font-orbitron">
          {t("admin.xtm.flagsTitle", "Extended Truth Flags")}
        </CardTitle>
        <CardDescription className="text-center text-xs text-white/70">
          {t("admin.xtm.flagsDescription", "% Matches & mismatches across sessions")}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[150px]"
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
              innerRadius={35}
              outerRadius={55}
            />
          </PieChart>
        </ChartContainer>

        <div className="space-y-2 text-xs mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-4 bg-green-300 rounded-sm"></div>
            <span className="text-sm text-white/70">{t("admin.xtm.matches", "Matches")}</span>
            <span className="ml-auto text-sm text-white">
              {data?.matches ?? 0} ({data?.matchPercentage ?? 0}%)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-4 bg-red-500 rounded-sm"></div>
            <span className="text-sm text-white/70">{t("admin.xtm.mismatches", "Mismatches")}</span>
            <span className="ml-auto text-sm text-white">
              {data?.mismatches ?? 0} ({data?.mismatchPercentage ?? 0}%)
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
