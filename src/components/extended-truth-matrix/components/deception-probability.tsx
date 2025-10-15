import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import InfoTable, { InfoTableColumn } from "@/components/ui/info-table";
import { useDeceptionProbability } from "@/data/hooks/useExtendedTruthMatrix";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import InsightDialogTrigger, { InsightDialogRecord } from "./view-insights-dialog";

type DeceptionRow = {
  timestamp: string;
  speech: string;
  highlighted_words: string[];
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  facial_expression: string;
  body_language: string;
  reasoning?: string;
  speechHtml?: string;
  rowIndex: number;
};

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function DeceptionProbability({ conversationId }: { conversationId: string }) {
  const { t } = useTranslation();

  const { data, isLoading, isError } = useDeceptionProbability(conversationId);

  const mismatchLabel = t("admin.xtm.deception.mismatch", "mismatch").toLowerCase();

  const results = useMemo<DeceptionRow[]>(() => {
    const ensureString = (value: unknown) =>
      typeof value === "string" ? value : value == null ? "" : String(value);
    const ensureNumber = (value: unknown) => {
      const num = typeof value === "number" ? value : Number(value ?? 0);
      return Number.isFinite(num) ? num : 0;
    };

    const analysis = (data?.analysis ?? []) as unknown as Array<Record<string, unknown>>;

    return analysis.map((item, index) => {
      const type = ensureString(item["type"]);
      const timestamp = ensureString(item["timestamp"]);
      const speech = ensureString(item["speech"]);
      const intent = ensureString(item["intent"]);
      const intentConf = ensureNumber(item["intent_conf"] ?? item["intentConf"]);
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
        timestamp,
        speech,
        speechHtml,
        highlighted_words: highlightedWords,
        intent,
        intent_conf: intentConf,
        type,
        risk,
        facial_expression: facial,
        body_language: body,
        reasoning,
        rowIndex: index,
      } satisfies DeceptionRow;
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

  const columns: InfoTableColumn<DeceptionRow>[] = useMemo(
    () => [
      {
        header: t("admin.xtm.deception.table.type", "Type"),
        accessor: "type",
        render: (val) => {
          const v = String(val || "");
          const mismatch = v.toLowerCase() === mismatchLabel;
          return (
            <span
              className={
                mismatch
                  ? "font-semibold text-red-400"
                  : "font-semibold text-green-400"
              }
            >
              {v}
            </span>
          );
        },
        cellClassName: "align-middle",
      },
      {
        header: t("admin.xtm.deception.table.timestamp", "Timestamp"),
        accessor: "timestamp",
        cellClassName: "whitespace-nowrap",
      },
      {
        header: t(
          "admin.xtm.deception.table.highlightedWords",
          "Highlighted Words"
        ),
        accessor: { title: "highlighted_words" },
        render: (val, row) => {
          const words = Array.isArray(val)
            ? val
            : val
            ? String(val)
                .split(/\s*,\s*/g)
                .filter(Boolean)
            : [];
          const isMismatch =
            String(row.type || "").toLowerCase() === mismatchLabel;
          return (
            <div className="max-w-sm flex flex-wrap gap-2">
              {words.length ? (
                words.map((w, idx) => (
                  <span
                    key={idx}
                    className={
                      `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ` +
                      (isMismatch
                        ? "bg-red-600 text-white"
                        : "bg-green-600 text-white")
                    }
                    title={w}
                  >
                    {w}
                  </span>
                ))
              ) : (
                <span className="text-xs text-gray-400">-</span>
              )}
            </div>
          );
        },
      },
      {
        header: t(
          "admin.xtm.deception.table.facialExpression",
          "Facial Expression"
        ),
        accessor: { title: "facial_expression" },
      },
      {
        header: t("admin.xtm.deception.table.bodyLanguage", "Body Language"),
        accessor: { title: "body_language" },
      },
      {
        header: t(
          "admin.xtm.deception.table.confidenceGauge",
          "Confidence Gauge"
        ),
        accessor: "risk",
      },
      {
        header: t("admin.xtm.deception.table.actions", "Actions"),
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
    [
      t,
      mismatchLabel,
      insightRecords,
      viewInsightLabel,
      speechSectionLabel,
      insightSectionLabel,
      noSpeechLabel,
      noInsightLabel,
      indexPrefix,
      ofLabel,
    ]
  );

  if (isLoading) {
    return <div className="w-full">{t("common.loading", "Loading...")}</div>;
  }
  if (isError) {
    return (
      <div>
        {t(
          "admin.xtm.deception.loadError",
          "Error loading deception probability data"
        )}
      </div>
    );
  }


  return (
    <div className="space-y-6">
      <Card className="mt-4 bg-transparent border border-gray-700/40">
        <CardHeader className="pb-4">
          <CardTitle className="text-white text-lg">
            {t("admin.xtm.sections.deceptionProbability")}
          </CardTitle>
          <p className="text-xs text-white mt-1">
            {t("admin.xtm.sections.deceptionProbabilityDesc")}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <InfoTable<DeceptionRow> columns={columns} data={results} />
          {!results.length && (
            <p className="text-xs text-gray-400 mt-2">
              {t("admin.xtm.deception.noData", "No deception events found.")}
            </p>
          )}
        </CardContent>
      </Card>
      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-transparent border border-gray-700/40">
          <CardHeader className="p-4">
            <CardTitle className="text-white text-base">
              {t("admin.xtm.deception.matchTitle", "Match Occurance")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex space-x-4 h-36">
              <SemiCircularGauge value={pct(matchCount)} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-transparent border border-gray-700/40">
          <CardHeader className="p-4">
            <CardTitle className="text-white text-base">
              {t("admin.xtm.deception.mismatchTitle", "Miss-Match Occurance")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="h-36">
              <SemiCircularGauge value={pct(mismatchCount)} />
            </div>
          </CardContent>
        </Card>
      </div> */}
    </div>
  );
}

export default DeceptionProbability;
