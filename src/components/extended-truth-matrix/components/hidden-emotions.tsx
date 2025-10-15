import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useHiddenEmotions } from "@/data/hooks/useExtendedTruthMatrix";
import { useTranslation } from "react-i18next";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
import { useMemo } from "react";
import {
  InsightDialogTrigger,
  type InsightDialogRecord,
} from "./view-insights-dialog";
import { VisualFrames } from "./visual-frames";

type HiddenEmotionRow = {
  type: string;
  timestamp: string;
  speech: string;
  speechHtml?: string;
  facial_expression: string;
  reasoning: string;
  body_language: string;
  risk: string;
  highlighted_words?: string[];
  rowIndex: number;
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

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


export function HiddenEmotions({
  //leakageValue = 50,
  conversationId,
  className,
}: HiddenEmotionsProps) {
  const { t } = useTranslation();
  const { data, isLoading, isError } = useHiddenEmotions(conversationId);

  const mismatchLabel = t("admin.xtm.deception.mismatch", "mismatch").toLowerCase();

  const results = useMemo<HiddenEmotionRow[]>(() => {
    const ensureString = (value: unknown) =>
      typeof value === "string" ? value : value == null ? "" : String(value);

    const rawResults = (data?.[0]?.analysis ?? []) as unknown as Array<
      Record<string, unknown>
    >;

    return rawResults.map((item, index) => {
      const type = ensureString(item["type"]);
      const timestamp = ensureString(item["timestamp"]);
      const speech = ensureString(item["speech"]);
      const facial = ensureString(item["facial_expression"] ?? item["facialExpression"]);
      const body = ensureString(item["body_language"] ?? item["bodyLanguage"]);
      const reasoning = ensureString(item["reasoning"] ?? item["Reasoning"]);
      const risk = ensureString(item["risk"] ?? item["Risk"]);

      const highlightedSource =
        item["highlighted_words"] ?? item["highlightedWords"] ?? item["hightlighted_words"];
      let highlightedWords: string[] = [];
      if (Array.isArray(highlightedSource)) {
        highlightedWords = highlightedSource
          .map((word) => ensureString(word))
          .filter(Boolean);
      } else if (typeof highlightedSource === "string") {
        highlightedWords = highlightedSource
          .split(",")
          .map((w) => w.trim())
          .filter(Boolean);
      }

      const isMismatch = type.toLowerCase() === mismatchLabel;
      const highlightClass = isMismatch ? "bg-red-600" : "bg-green-600";
      const baseSpeechHtml = speech ? speech.replace(/\n/g, "<br />") : "";
      const speechHtml =
        speech && highlightedWords.length > 0
          ? speech.replace(
              new RegExp(`\\b(${highlightedWords.map(escapeRegExp).join("|")})\\b`, "gi"),
              `<mark class="${highlightClass} text-white px-1 rounded">$&</mark>`
            )
          : baseSpeechHtml;

      return {
        type,
        timestamp,
        speech,
        speechHtml,
        facial_expression: facial,
        reasoning,
        body_language: body,
        risk,
        highlighted_words: highlightedWords,
        rowIndex: index,
      } satisfies HiddenEmotionRow;
    });
  }, [data, mismatchLabel]);

  const viewInsightLabel = t("admin.xtm.insight.viewInsight", "View Insight");
  const speechSectionLabel = t("admin.xtm.insight.speechTranscript", "Speech Transcript");
  const insightSectionLabel = t("admin.xtm.insight.insightTitle", "Insight");
  const noSpeechLabel = t("admin.xtm.deception.noSpeech", "No speech available");
  const noInsightLabel = t("admin.xtm.deception.noReasoning", "No reasoning available");
  const defaultInsightTitle = t("admin.xtm.insight.genericTitle", "Insight");
  const indexPrefix = t("admin.xtm.insight.indexPrefix", "Insight");
  const ofLabel = t("common.of", "of");

  const insightRecords = useMemo<InsightDialogRecord[]>(
    () =>
      results.map((row) => ({
        id: row.timestamp
          ? `${row.timestamp}-${row.rowIndex}`
          : String(row.rowIndex),
        title: row.type || defaultInsightTitle,
        timestamp: row.timestamp,
        speechHtml: row.speechHtml || (row.speech ? row.speech.replace(/\n/g, "<br />") : ""),
        speechText: row.speech,
        reasoning: row.reasoning,
        typeLabel: row.type || indexPrefix,
      })),
    [results, defaultInsightTitle, indexPrefix]
  );

  if (isLoading) {
    return <div className="w-full">{t("common.loading", "Loading...")}</div>;
  }
  if (isError) {
    return (
      <div>
        {t("admin.xtm.hidden.loadError", "Error loading hidden emotions data")}
      </div>
    );
  }

  // const leakageValues = (results as HiddenEmotionRow[])
  //   .map((r) => {
  //     const m = String(r.risk || "").match(/(\d+(?:\.\d+)?)%/);
  //     return m ? parseFloat(m[1]) : NaN;
  //   })
  //   .filter((n) => !Number.isNaN(n));
  // const avgLeakage = leakageValues.length
  //   ? Math.round(
  //       leakageValues.reduce((s, v) => s + v, 0) / leakageValues.length
  //     )
  //   : leakageValue;

  const columns: InfoTableColumn<HiddenEmotionRow>[] = [
    {
      header: t("admin.xtm.sections.hiddenEmotions.table.type", "Type"),
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch = v.toLowerCase() === mismatchLabel;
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
      header: t(
        "admin.xtm.sections.hiddenEmotions.table.timestamp",
        "Timestamp"
      ),
      accessor: "timestamp",
      cellClassName: "whitespace-nowrap",
    },
    {
      header: t(
        "admin.xtm.sections.hiddenEmotions.table.facialExpression",
        "Facial Expression"
      ),
      accessor: { title: "facial_expression" },
    },
    {
      header: t(
        "admin.xtm.sections.hiddenEmotions.table.bodyLanguage",
        "Body Language"
      ),
      accessor: { title: "body_language" },
    },
        {
      header: t(
        "admin.xtm.sections.hiddenEmotions.table.leakage",
        "Leakage"
      ),
      accessor: { title: "risk" },
    },
    {
      header: t(
        "admin.xtm.sections.hiddenEmotions.table.highlightedWords",
        "Highlighted Words"
      ),
      accessor: "highlighted_words",
      render: (val, row) => {
        const words: string[] = Array.isArray(val)
          ? val
          : val
          ? String(val)
              .split(/\s*,\s*/g)
              .filter(Boolean)
          : [];
        const mismatch = String(row.type || "").toLowerCase() === mismatchLabel;
        const base = mismatch
          ? "bg-red-600 text-white"
          : "bg-green-600 text-white";
        return (
          <div className="flex flex-wrap gap-2">
            {words.length === 0 ? (
              <div className="text-gray-400 text-sm">—</div>
            ) : (
              words.map((w, i) => (
                <span
                  key={i}
                  className={`${base} px-2 py-1 rounded-full text-xs`}
                >
                  {w}
                </span>
              ))
            )}
          </div>
        );
      },
    },
    {
      header: t("admin.xtm.sections.deception.table.actions", "Actions"),
      accessor: "speech",
      render: (_, row) => {
        if (!insightRecords.length) return null;
        const index = Math.max(
          0,
          Math.min(row.rowIndex ?? 0, insightRecords.length - 1)
        );

        return (
          <InsightDialogTrigger
            records={insightRecords}
            currentIndex={index}
            labels={{
              trigger: viewInsightLabel,
              speechTitle: speechSectionLabel,
              insightTitle: insightSectionLabel,
              noSpeech: noSpeechLabel,
              noInsight: noInsightLabel,
              indexLabel: (current, total, record) => {
                const labelBase = record.typeLabel?.length
                  ? record.typeLabel
                  : indexPrefix;
                return `${labelBase} ${current + 1} ${ofLabel} ${total}`;
              },
            }}
            triggerClassName="bg-transparent px-3 border-white/30 text-white hover:bg-white/10"
          />
        );
      },
      cellClassName: "whitespace-nowrap",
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

        // If label includes the word 'suppressed' or similar, keep as-is; otherwise
        // we keep the raw label so the radar shows the exact text from the API.
        if (!label) label = "Suppressed";

        // Normalize spacing/casing for consistency on chart axes
        label = label
          .replace(/^suppressed\s*/i, "Suppressed ")
          .replace(/\s+/g, " ")
          .trim();

        if (!buckets[label]) buckets[label] = [];
        buckets[label].push(Math.max(0, Math.min(100, Math.round(pct))));
      }
    });

    // Convert buckets into averages preserving insertion order
    const averages = Object.keys(buckets).map((label) => ({
      emotion: label.charAt(0).toUpperCase() + label.slice(1),
      value: Math.round(
        buckets[label].reduce((s, v) => s + v, 0) / buckets[label].length
      ),
    }));

    // If nothing matched, return a sensible default (0s for core emotions)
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
      label: t("admin.xtm.hidden.suppressedLabel", "Suppressed Emotion %"),
      color: "var(--chart-6)",
    },
  } satisfies ChartConfig;
  return (
    <div className={`space-y-6 ${className}`}>
      <Card className="bg-transparent border border-gray-700/40">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-base">
            {t(
              "admin.xtm.sections.hiddenEmotions.title",
              "Hidden Emotions & Intentions"
            )}
          </CardTitle>
          <p className="text-xs text-gray-400 mt-1">
            {t(
              "admin.xtm.sections.hiddenEmotions.desc",
              "Highlights moments for hidden emotions and intentions"
            )}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="text-sm text-gray-400">
              {t("common.loading", "Loading...")}
            </div>
          ) : isError ? (
            <div className="text-sm text-red-400">
              {t(
                "admin.xtm.hidden.loadFailed",
                "Failed to load hidden-emotions — showing sample rows"
              )}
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
              {t(
                "admin.xtm.sections.hiddenEmotions.peak.title",
                "Peak Mismatch Card"
              )}
            </CardTitle>
            <p className="text-xs text-gray-400 mt-1">
              {t(
                "admin.xtm.sections.hiddenEmotions.peak.desc",
                "Highlights moments where verbal and nonverbal signals don't align."
              )}
            </p>
          </CardHeader>
          <CardContent>
            <VisualFrames conversationId={conversationId} />
          </CardContent>
        </Card>

        <Card className="bg-transparent border flex-grow border-gray-700/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">
              {t(
                "admin.xtm.sections.hiddenEmotions.table.leakage",
                "Leakage Score"
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center w-full gap-10">
              {/* <div className="w-full flex flex-col items-center justify-center">
                <SemiCircularGauge value={avgLeakage} />
                <p className="text-gray-400 text-center mt-3 max-w-xs">
                  {t(
                    "admin.xtm.sections.hiddenEmotions.leakageScore",
                    "Below is the detailed leakage score depending on emotion intensity."
                  )}
                </p>
              </div> */}
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square max-h-[350px] w-full"
              >
                <RadarChart data={chartData}>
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
                    dot={{ r: 3, fillOpacity: 1 }}
                  />
                </RadarChart>
              </ChartContainer>
            </div>
          </CardContent>
          {/* <CardFooter className="pt-0 flex-col items-start text-xs text-white">
            <p className="text-sm text-start font-semibold mb-2">Note</p>
            {data?.[0]?.analysis &&
              data[0].analysis.map((item) => item.reasoning).filter(Boolean)
                .length > 0 && (
                <div className="mb-2 font-semibold">
                  {data[0].analysis.map((item) => {
                    return (
                      <ul key={item.reasoning} className="mb-2">
                        <li>{item.reasoning}</li>
                      </ul>
                    );
                  })}
                </div>
              )}
          </CardFooter> */}
        </Card>
      </div>
    </div>
  );
}

export default HiddenEmotions;
