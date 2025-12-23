import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useTopEmotions } from "@/data/hooks/admin-dashboard/useTopTopics";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { useTranslation } from "react-i18next";

const secondChartConfig = {
  count: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;
export default function EmotionsPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useTopEmotions();
  const { t } = useTranslation();

  type EmotionItem = { emotion: string; count: number };
  type UnknownRecord = Record<string, unknown>;

  const toEmotionItem = (u: unknown): EmotionItem | null => {
    if (!u || typeof u !== "object") return null;
    const o = u as UnknownRecord;
    const emotionRaw = o.emotion;
    const countRaw = o.count;
    const emotion =
      typeof emotionRaw === "string" ? emotionRaw : String(emotionRaw ?? "");
    const countNum =
      typeof countRaw === "number" ? countRaw : Number(countRaw ?? 0);
    if (!emotion || !Number.isFinite(countNum)) return null;
    return { emotion, count: countNum };
  };

  const normalize = (raw: unknown): EmotionItem[] => {
    if (Array.isArray(raw)) {
      return raw.map(toEmotionItem).filter((x): x is EmotionItem => !!x);
    }
    if (raw && typeof raw === "object") {
      const obj = raw as UnknownRecord;
      if (Array.isArray(obj.topEmotions)) {
        return obj.topEmotions
          .map(toEmotionItem)
          .filter((x): x is EmotionItem => !!x);
      }
      if (Array.isArray(obj.emotions)) {
        return obj.emotions
          .map(toEmotionItem)
          .filter((x): x is EmotionItem => !!x);
      }
      const entries = Object.entries(obj).filter(
        ([, v]) => typeof v === "number" || typeof v === "string"
      );
      if (entries.length) {
        return entries
          .map(([emotion, count]) => ({ emotion, count: Number(count) }))
          .filter((x) => x.emotion && Number.isFinite(x.count));
      }
    }
    return [];
  };

  const TOP_N = 5;
  const emotions = normalize(data)
    .sort((a, b) => b.count - a.count)
    .slice(0, TOP_N);
  return (
    <Card className="border-white/20 rounded-2xl backdrop-blur-xl bg-transparent">
      <CardHeader className="flex justify-between items-center">
        <CardTitle className="text-white text-2xl font-orbitron">{t("admin.emotionalStatesPageTitle")}</CardTitle>
        <Button
          className="bg-white/10 border-white/20"
          onClick={() => navigate("/admin-dashboard/emotional-states")}
        >
          {t("admin.viewDetails")}
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-48 w-full px-2 flex items-center justify-center">
            <div className="w-full max-w-md space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-3 w-20 bg-white/10" />
                  <Skeleton className="h-3 flex-1 bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        ) : emotions.length === 0 ? (
          <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
            {t("admin.noEmotionData")}
          </div>
        ) : (
          <ChartContainer
            config={secondChartConfig}
            className="max-h-48 w-full px-2"
          >
            <BarChart
              accessibilityLayer
              data={emotions}
              layout="vertical"
              margin={{ left: 40, right: 10 }}
            >
              <XAxis
                type="number"
                dataKey="count"
                axisLine={false}
                tickMargin={10}
              />
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="emotion"
                type="category"
                tickLine={false}
                tickMargin={20}
                axisLine={false}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="count"
                fill="var(--color-white)"
                barSize={12}
                radius={[0, 10, 10, 0]}
              />
            </BarChart>
          </ChartContainer>
        )}
        <p className="text-white/90 text-sm font-orbitron text-center mt-2">{t("admin.frequency")}</p>
      </CardContent>
    </Card>
  );
}
