import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import {
  useHiddenEmotions,
  useSpeechConvictionAnalysis,
} from "@/data/hooks/useExtendedTruthMatrix";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  InsightDialogTrigger,
  type InsightDialogRecord,
} from "./view-insights-dialog";
import { compareTimestamps } from "@/lib/timestamp";
import { SpeechConvictionTable } from "./speech-conviction-table";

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
  const speechConvictionQuery = useSpeechConvictionAnalysis(conversationId);

  //const mismatchLabel = t("admin.xtm.deception.mismatch", "mismatch").toLowerCase();

  const results = useMemo<HiddenEmotionRow[]>(() => {
    const ensureString = (value: unknown) =>
      typeof value === "string" ? value : value == null ? "" : String(value);

    const rawResults = (data?.[0]?.analysis ?? []) as unknown as Array<
      Record<string, unknown>
    >;

    const mapped = rawResults.map((item, index) => {
      const type = ensureString(item["type"]);
      const timestamp = ensureString(item["timestamp"]);
      const speech = ensureString(item["speech"]);
      const facial = ensureString(
        item["facial_expression"] ?? item["facialExpression"]
      );
      const body = ensureString(item["body_language"] ?? item["bodyLanguage"]);
      const reasoning = ensureString(item["reasoning"] ?? item["Reasoning"]);
      const risk = ensureString(item["risk"] ?? item["Risk"]);

      const highlightedSource =
        item["highlighted_words"] ??
        item["highlightedWords"] ??
        item["hightlighted_words"];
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

      //const isMismatch = type.toLowerCase() === mismatchLabel;
      const highlightClass = "bg-red-600";
      const baseSpeechHtml = speech ? speech.replace(/\n/g, "<br />") : "";
      const speechHtml =
        speech && highlightedWords.length > 0
          ? speech.replace(
              new RegExp(
                `\\b(${highlightedWords.map(escapeRegExp).join("|")})\\b`,
                "gi"
              ),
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

    return mapped
      .slice()
      .sort((a, b) => compareTimestamps(a.timestamp, b.timestamp))
      .map((row, sortedIndex) => ({ ...row, rowIndex: sortedIndex }));
  }, [data]);

  const viewInsightLabel = t("admin.xtm.insight.viewInsight", "View Insight");
  const speechSectionLabel = t(
    "admin.xtm.insight.speechTranscript",
    "Speech Transcript"
  );
  const insightSectionLabel = t("admin.xtm.insight.insightTitle", "Insight");
  const noSpeechLabel = t(
    "admin.xtm.deception.noSpeech",
    "No speech available"
  );
  const noInsightLabel = t(
    "admin.xtm.deception.noReasoning",
    "No reasoning available"
  );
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
        speechHtml:
          row.speechHtml ||
          (row.speech ? row.speech.replace(/\n/g, "<br />") : ""),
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

  const columns: InfoTableColumn<HiddenEmotionRow>[] = [
    {
      header: t("admin.xtm.sections.hiddenEmotions.table.type", "Type"),
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        // const mismatch = v.toLowerCase() === mismatchLabel;
        // const base = "font-semibold";
        return <span className="text-red-400">{v}</span>;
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
      header: t("admin.xtm.sections.hiddenEmotions.table.leakage", "Leakage"),
      accessor: { title: "risk" },
    },
    {
      header: t(
        "admin.xtm.sections.hiddenEmotions.table.highlightedWords",
        "Highlighted Words"
      ),
      accessor: "highlighted_words",
      render: (val) => {
        const words: string[] = Array.isArray(val)
          ? val
          : val
          ? String(val)
              .split(/\s*,\s*/g)
              .filter(Boolean)
          : [];
        //const mismatch = String(row.type || "").toLowerCase() === mismatchLabel;
        const base = "bg-red-600 text-white";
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

      <Card className="bg-transparent border border-gray-700/40">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-base">
            {t(
              "xtm.conviction.title",
              "Speech Conviction Analysis"
            )}
          </CardTitle>
          <p className="text-xs text-gray-400 mt-1">
            {t(
              "xtm.conviction.desc",
              "Analysis of speech conviction and authenticity"
            )}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <SpeechConvictionTable
            data={speechConvictionQuery.data?.output || []}
            loading={speechConvictionQuery.isLoading}
            error={
              speechConvictionQuery.isError
                ? (speechConvictionQuery.error as Error).message
                : null
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default HiddenEmotions;
