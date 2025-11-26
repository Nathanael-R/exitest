import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useExtendedTruthFlags } from "@/data/hooks/admin-dashboard/useExtendedTruthFlag";
import { useTranslation } from "react-i18next";
import { Pie, PieChart } from "recharts";
// Button intentionally removed to keep the compact layout
import { Button } from "@/components/ui/button";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";

export default function TruthFlag() {
  const { t } = useTranslation();
  const { data } = useExtendedTruthFlags();
  const navigate = useNavigate();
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
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-white/10 w-fit mx-auto">{t("student.moreInfo", "More info")}</Button>
          </DialogTrigger>
          <DialogContent className="bg-white/5 backdrop-blur-md border border-white/20">
            <DialogHeader>
              <DialogTitle className="text-white text-lg">
                {t("admin.xtm.flagsTitle", "Extended Truth Flags")}
              </DialogTitle>
              <Button onClick={() => navigate(`/student-dashboard/workflows/extended-truth-matrix`)}>
                View extended truth matrix
              </Button>
            </DialogHeader>
            <div className="p-4">
              <ChartContainer config={chartConfig} className="w-full h-64">
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={chartData}
                    dataKey="visitors"
                    nameKey="browser"
                    innerRadius={56}
                    outerRadius={96}
                  />
                </PieChart>
              </ChartContainer>
            </div>
            <div className="flex justify-between">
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
            </div>
          </DialogContent>
        </Dialog>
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
