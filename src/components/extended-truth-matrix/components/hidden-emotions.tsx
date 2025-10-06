import { useTranslation } from "react-i18next";
import SemiCircularGauge from "@/components/gauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useHiddenEmotions } from "@/data/hooks/useExtendedTruthMatrix";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
import { VisualFrames } from "./visual-frames";

type HiddenEmotionRow = {
  type: string;
  timestamp: string;
  speech: string;
  facial_expression: string;
  reasoning: string;
  body_language: string;
  leakage: string;
  hightlighted_words?: string[];
};

export interface HiddenEmotionsProps {
  rows?: HiddenEmotionRow[];
  leakageValue?: number;
  radarSuppression?: {
    suppressedFear: number;
    suppressedAnger: number;
    suppressedJoy: number;
    suppressedFrustration?: number;
  };
  conversationId: string;
  className?: string;
}
export function HiddenEmotions({
  leakageValue = 50,
  conversationId,
  className,
}: HiddenEmotionsProps) {
  const { t } = useTranslation();
  const { data, isLoading, isError } = useHiddenEmotions(conversationId);

  if (isLoading) {
    return <div className="w-full">Loading...</div>;
  }
  if (isError) {
    return <div>Error loading deception probability data</div>;
  }

  const results = data?.[0]?.analysis ?? [];

  const leakageValues = (results as HiddenEmotionRow[])
    .map((r) => {
      const m = String(r.leakage || "").match(/(\d+(?:\.\d+)?)%/);
      return m ? parseFloat(m[1]) : NaN;
    })
    .filter((n) => !Number.isNaN(n));
  const avgLeakage = leakageValues.length
    ? Math.round(
        leakageValues.reduce((s, v) => s + v, 0) / leakageValues.length
      )
    : leakageValue;
  const columns: InfoTableColumn<HiddenEmotionRow>[] = [
    {
      header: t("admin.xtm.labels.type", { defaultValue: "Type" }),
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch = v.toLowerCase() === "mismatch";
        const base = "font-semibold";
        return (
          <span
            className={
              mismatch ? `${base} text-red-400 ` : `${base}  text-green-400 `
            }
          >
            {v}
          </span>
        );
      },
      cellClassName: "align-middle",
    },
    {
      header: t("admin.xtm.labels.timestamp", { defaultValue: "Timestamp" }),
      accessor: "timestamp",
      cellClassName: "whitespace-nowrap",
    },
    { header: t("admin.xtm.labels.speech", { defaultValue: "Speech" }), accessor: { title: "speech" } },
    { header: t("admin.xtm.labels.facialExpression", { defaultValue: "Facial Expression" }), accessor: { title: "facial_expression" } },
    { header: t("admin.xtm.labels.bodyLanguage", { defaultValue: "Body Language" }), accessor: { title: "body_language" } },
    {
      header: t("admin.xtm.labels.leakagePercent", { defaultValue: "Leakage (%)" }),
      accessor: { title: "leakage" },
      render: (val) => {
        const text = String(val || "");
        return (
          <div className="flex flex-col">
            <span className="text-white font-medium">{text}</span>
          </div>
        );
      },
    },
  ];

  function processEmotionData() {
    // data[0].analysis is an array of HiddenEmotions rows where `risk` can be
    // strings like "70% suppressed discouragement" or similar. We need to
    // extract the percent and a canonical emotion name and average percentages
    // per emotion for the radar chart.
    if (!data?.[0]?.analysis) return [];

    const rows = data[0].analysis as unknown as Array<Record<string, unknown>>;

    // Map of label -> list of numeric percentages
    const buckets: Record<string, number[]> = {};

    // Match percent then anything after (label). We accept any non-empty trailing text as label.
    const re = /([0-9]{1,3}(?:\.[0-9]+)?)%\s*(?:[-–—:]?\s*)?(.*)/i;

    rows.forEach((r) => {
      const risk = String(r.risk ?? r.Risk ?? "").trim();
      const match = risk.match(re);
      if (match) {
        const pct = parseFloat(match[1]);
        let label = (match[2] || "").trim();
        if (!label) label = "Suppressed";

        label = label
          .replace(/^suppressed\s*/i, "Suppressed ")
          .replace(/\s+/g, " ")
          .trim();

        if (!buckets[label]) buckets[label] = [];
        buckets[label].push(Math.max(0, Math.min(100, Math.round(pct))));
      }
    });

    const averages = Object.keys(buckets).map((label) => ({
      emotion: label.charAt(0).toUpperCase() + label.slice(1),
      value: Math.round(
        buckets[label].reduce((s, v) => s + v, 0) / buckets[label].length
      ),
    }));

    if (averages.length === 0) {
      return [
        { emotion: "Suppressed Fear", value: 0 },
        { emotion: "Suppressed Anger", value: 0 },
        { emotion: "Suppressed Joy", value: 0 },
      ];
    }

    return averages;
  }

  const chartData = processEmotionData();

  const chartConfig = {
    value: {
      label: "Suppressed Emotion %",
      color: "var(--chart-6)",
    },
  } satisfies ChartConfig;
  return (
    <div className={`space-y-6 ${className}`}>
      <Card className="bg-transparent border border-gray-700/40">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-base">
            {t("admin.xtm.labels.hiddenEmotionsTitle", { defaultValue: "Hidden Emotions & Intentions" })}
          </CardTitle>
          <p className="text-xs text-gray-400 mt-1">
            {t("admin.xtm.labels.hiddenEmotionsSubtitle", { defaultValue: "Highlights moments for hidden emotions and intentions" })}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="text-sm text-gray-400">Loading...</div>
          ) : isError ? (
            <div className="text-sm text-red-400">
              Failed to load hidden-emotions — showing sample rows
            </div>
          ) : null}
          <InfoTable<HiddenEmotionRow>
            columns={columns}
            data={results as HiddenEmotionRow[]}
          />
        </CardContent>
      </Card>

      <div className="flex flex-col lg:flex-row gap-6">
        <Card className="bg-transparent max-w-md xl:max-w-3xl aspect-square border border-gray-700/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">
              {t("admin.xtm.labels.peakMismatchCard", { defaultValue: "Peak Mismatch Card" })}
            </CardTitle>
            <p className="text-xs text-gray-400 mt-1">
              {t("admin.xtm.labels.peakMismatchSubtitle", { defaultValue: "Highlights moments where verbal and nonverbal signals don't align." })}
            </p>
          </CardHeader>
          <CardContent>
            <VisualFrames conversationId={conversationId} />
          </CardContent>
        </Card>

        <Card className="bg-transparent border flex-grow border-gray-700/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">
              Leakage Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center w-full gap-10">
              <div className="w-full flex flex-col items-center justify-center">
                <SemiCircularGauge value={avgLeakage} />
                <p className="text-gray-400 text-center mt-3 max-w-xs">
                  Below is the detailed leakage score depending on emotion
                  intensity.
                </p>
              </div>
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square max-h-[350px] w-full"
              >
                <RadarChart
                  data={chartData}
                  margin={{ top: 20, right: 80, bottom: 20, left: 80 }}
                >
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <PolarGrid gridType="circle" />
                  <PolarAngleAxis dataKey="emotion" tick={{ fontSize: 12 }} />
                  <Radar
                    dataKey="value"
                    fill="#C47D3F"
                    fillOpacity={0.6}
                    stroke="#C47D3F"
                    strokeWidth={3}
                    dot={{
                      r: 3,
                      fillOpacity: 1,
                    }}
                  />
                </RadarChart>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default HiddenEmotions;
