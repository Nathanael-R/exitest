import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useStressAnalysis } from "@/data/hooks/useExtendedTruthMatrix";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import InsightDialogTrigger, { InsightDialogRecord } from "./view-insights-dialog";

type StressConfidenceRow = {
  type: string;
  timestamp: string;
  speech: string;
  facial_expression: string;
  body_language: string;
  risk: string;
  reasoning?: string;
  highlighted_words?: string[];
  speechHtml?: string;
  rowIndex: number;
};

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface StressConfidenceDetectionProps {
  rows?: StressConfidenceRow[];
  conversationId: string;
}

export function StressConfidenceDetection({
  conversationId,
}: StressConfidenceDetectionProps) {
  const { data, isLoading, isError } = useStressAnalysis(conversationId);
  const { t } = useTranslation();
  useEffect(() => {
    console.log("StressConfidenceDetection data:", data);
  }, [data]);
  const mismatchLabel = t("admin.xtm.deception.mismatch", "mismatch").toLowerCase();

  const results = useMemo(() => {
    const ensureString = (value: unknown) =>
      typeof value === "string" ? value : value == null ? "" : String(value);

  const analysis = (data?.analysis ?? []) as unknown as Array<Record<string, unknown>>;

    return analysis.map((item, index) => {
      const type = ensureString(item["type"]);
      const timestamp = ensureString(item["timestamp"]);
      const speech = ensureString(item["speech"]);
      const facial = ensureString(item["facial_expression"] ?? item["facialExpression"]);
      const body = ensureString(item["body_language"] ?? item["bodyLanguage"]);
      const risk = ensureString(item["risk"]);
      const reasoning = ensureString(item["reasoning"]);

      const highlightsSource = item["highlighted_words"] ?? item["highlightedWords"];
      let highlightedWords: string[] = [];
      if (Array.isArray(highlightsSource)) {
        highlightedWords = highlightsSource
          .map((word) => ensureString(word))
          .filter(Boolean);
      } else if (typeof highlightsSource === "string") {
        highlightedWords = highlightsSource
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
        body_language: body,
        risk,
        reasoning,
        highlighted_words: highlightedWords,
        rowIndex: index,
      } as StressConfidenceRow;
    });
  }, [data, mismatchLabel]);

  const defaultInsightTitle = t("admin.xtm.insight.genericTitle", "Insight");
  const viewInsightLabel = t("admin.xtm.insight.viewInsight", "View Insight");
  const speechSectionLabel = t("admin.xtm.insight.speechTranscript", "Speech Transcript");
  const insightSectionLabel = t("admin.xtm.insight.insightTitle", "Insight");
  const noSpeechLabel = t("admin.xtm.deception.noSpeech", "No speech available");
  const noInsightLabel = t("admin.xtm.deception.noReasoning", "No reasoning available");
  const indexPrefix = t("admin.xtm.insight.indexPrefix", "Insight");
  const ofLabel = t("common.of", "of");

  const insightRecords = useMemo<InsightDialogRecord[]>(
    () =>
      results.map((row) => ({
        id: row.timestamp ? `${row.timestamp}-${row.rowIndex}` : row.rowIndex,
        title: row.type || defaultInsightTitle,
        timestamp: row.timestamp,
        speechHtml: row.speechHtml || (row.speech ? row.speech.replace(/\n/g, "<br />") : ""),
        speechText: row.speech,
        reasoning: row.reasoning,
        typeLabel: row.type || indexPrefix,
      })),
    [results, defaultInsightTitle, indexPrefix]
  );

  const columns: InfoTableColumn<StressConfidenceRow>[] = useMemo(
    () => [
      {
        header: "Type",
        accessor: "type",
        render: (val) => {
          const v = String(val || "");
          const mismatch = v.toLowerCase() === mismatchLabel;
          return <span className={mismatch ? "text-red-400" : "text-green-400"}>{v}</span>;
        },
        cellClassName: "align-middle",
      },
      {
        header: t("admin.xtm.stress.table.timestamp", "Timestamp"),
        accessor: "timestamp",
        cellClassName: "whitespace-nowrap",
      },
      {
        header: t("admin.xtm.stress.table.facialExpression", "Facial Expression"),
        accessor: { title: "facial_expression" },
      },
      {
        header: t("admin.xtm.stress.table.bodyLanguage", "Body Language"),
        accessor: { title: "body_language" },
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
        header: t("admin.xtm.stress.table.intensity", "Intensity"),
        accessor: { title: "risk" },
        render: (val) => {
          const text = String(val || "");
          return (
            <div className="flex flex-col">
              <span className="text-white font-medium">{text}</span>
            </div>
          );
        },
      },
      {
        header: t("admin.xtm.stress.table.actions", "Actions"),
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
    ],
    [insightRecords, mismatchLabel, t, viewInsightLabel, speechSectionLabel, insightSectionLabel, noSpeechLabel, noInsightLabel, indexPrefix, ofLabel]
  );

  const chartData = useMemo(() => {
    return results.map((r, idx) => {
      const m = String(r.risk || "").match(/(\d+(?:\.\d+)?)%/);
      const pct = m ? Math.min(100, Math.max(0, parseFloat(m[1]))) : 0;
      const isConfidence = /confidence/i.test(String(r.risk || ""));
      return {
        time: r.timestamp || `T${idx + 1}`,
        stress: isConfidence ? 0 : pct,
        confidence: isConfidence ? pct : 0,
      };
    });
  }, [results]);
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error loading stress analysis data</div>;
  }
  if (!data) {
    return null;
  }

  return (
    <div className="space-y-6">
      <Card className="bg-transparent border border-gray-700/40">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-base">
            {t("admin.xtm.stress.title", "Stress / Confidence Summary")}
          </CardTitle>
          <p className="text-xs text-gray-400 mt-1">
            {t("admin.xtm.stress.desc", "Highlights moments for speech vs. facial insecurity")}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <InfoTable<StressConfidenceRow> columns={columns} data={results} />
        </CardContent>
      </Card>

      <Card className="bg-transparent border border-gray-700/40">
        <CardHeader className="gap-3">
          <CardTitle className="text-white text-base">
            {t("admin.xtm.stress.chartTitle", "Stress / Confidence Detection")}
          </CardTitle>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <div className="rounded-full size-2 bg-red-500" />
              <p className="text-white">{t("admin.xtm.stress.legend.stress", "Stress")}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-full size-2 bg-green-500" />
              <p className="text-white">{t("admin.xtm.stress.legend.confidence", "Confidence")}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full py-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="stressFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="10%" stopColor="#f43f5e" stopOpacity={0.5} />
                    <stop offset="90%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="confidenceFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="10%" stopColor="#10b981" stopOpacity={0.5} />
                    <stop offset="90%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="#1f2937"
                  strokeDasharray="3 3"
                  horizontal
                  vertical={false}
                />
                <XAxis
                  dataKey="time"
                  stroke="#6b7280"
                  tick={{ fontSize: 16 }}
                  tickMargin={15}
                />
                <YAxis
                  stroke="#6b7280"
                  tick={{ fontSize: 16 }}
                  domain={[0, 100]}
                  label={{
                    value: "Intensity (%)",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#9CA3AF",
                    fontSize: 16,
                  }}
                />

                <Area
                  type="natural"
                  dataKey="stress"
                  stroke="#f43f5e"
                  fill="url(#stressFill)"
                  strokeWidth={2}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
                <Area
                  type="natural"
                  dataKey="confidence"
                  stroke="#10b981"
                  fill="url(#confidenceFill)"
                  strokeWidth={2}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default StressConfidenceDetection;
