import { ObjectionAnalysis } from "@/components/Sales&Objection/objection-analysis";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useObjectionAuthenticity } from "@/data/hooks/useExtendedTruthMatrix";
import { useObjectionAnalysis } from "@/data/hooks/useSalesObjection";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import { compareTimestamps } from "@/lib/timestamp";
import {
  InsightDialogTrigger,
  type InsightDialogRecord,
} from "./view-insights-dialog";

type DeceptionRow = {
  timestamp: string;
  speech: string;
  speechHtml?: string;
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  reasoning: string;
  facial_expression: string;
  body_language: string;
  highlighted_words?: string[];
  rowIndex: number;
};

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function ObjectionAuthenticity({
  conversationId,
}: {
  conversationId: string;
}) {
  const { t } = useTranslation();
  const { data, isLoading, isError } = useObjectionAuthenticity(conversationId);
  const objectionQuery = useObjectionAnalysis(conversationId);

  const mismatchLabel = t(
    "admin.xtm.deception.mismatch",
    "mismatch"
  ).toLowerCase();

  const results = useMemo<DeceptionRow[]>(() => {
    const ensureString = (value: unknown) =>
      typeof value === "string" ? value : value == null ? "" : String(value);
    const ensureNumber = (value: unknown) => {
      const num = typeof value === "number" ? value : Number(value ?? 0);
      return Number.isFinite(num) ? num : 0;
    };

    const analysis = (data?.analysis ?? []) as unknown as Array<
      Record<string, unknown>
    >;

    const mapped = analysis.map((item, index) => {
      const type = ensureString(item["type"]);
      const timestamp = ensureString(item["timestamp"]);
      const speech = ensureString(item["speech"]);
      const intent = ensureString(item["intent"]);
      const intentConf = ensureNumber(
        item["intent_conf"] ?? item["intentConf"]
      );
      const risk = ensureString(item["risk"]);
      const reasoning = ensureString(item["reasoning"]);
      const facial = ensureString(
        item["facial_expression"] ?? item["facialExpression"]
      );
      const body = ensureString(item["body_language"] ?? item["bodyLanguage"]);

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

      const isMismatch = type.toLowerCase() === mismatchLabel;
      const highlightClass = isMismatch ? "bg-red-600" : "bg-green-600";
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
        timestamp,
        speech,
        speechHtml,
        intent,
        intent_conf: intentConf,
        type,
        risk,
        reasoning,
        facial_expression: facial,
        body_language: body,
        highlighted_words: highlightedWords,
        rowIndex: index,
      } satisfies DeceptionRow;
    });

    return mapped
      .slice()
      .sort((a, b) => compareTimestamps(a.timestamp, b.timestamp))
      .map((row, sortedIndex) => ({ ...row, rowIndex: sortedIndex }));
  }, [data, mismatchLabel]);

  const viewInsightLabel = t("admin.xtm.insight.viewInsight", "View Insight");
  const speechSectionLabel = t(
    "admin.xtm.insight.speechTranscript",
    "Speech Transcript"
  );
  const insightSectionLabel = t("admin.xtm.insight.insightTitle", "Insight");
  const noSpeechLabel = t(
    "admin.xtm.authenticity.noSpeech",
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

  const columns: InfoTableColumn<DeceptionRow>[] = useMemo(
    () => [
      {
        header: t("admin.xtm.authenticity.table.type", "Type"),
        accessor: "type",
        render: (val) => {
          const v = String(val || "");
          //const mismatch = v.toLowerCase() === mismatchLabel;
          return <span className="font-semibold text-red-400">{v}</span>;
        },
        cellClassName: "align-middle",
      },
      {
        header: t("admin.xtm.authenticity.table.timestamp", "Timestamp"),
        accessor: "timestamp",
        cellClassName: "whitespace-nowrap",
      },
      {
        header: t(
          "admin.xtm.authenticity.table.facialExpression",
          "Facial Expression"
        ),
        accessor: { title: "facial_expression" },
      },
      {
        header: t("admin.xtm.authenticity.table.bodyLanguage", "Body Language"),
        accessor: { title: "body_language" },
      },
      {
        header: t("admin.xtm.sections.hiddenEmotions.table.leakage", "Leakage"),
        accessor: { title: "risk" },
      },
      {
        header: t(
          "admin.xtm.deception.table.highlightedWords",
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
          //const mismatch = String(row.type ?? "").toLowerCase() === mismatchLabel;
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
    return <div>{t("common.loading", "Loading...")}</div>;
  }
  if (isError) {
    return (
      <div>
        {t(
          "admin.xtm.objection.loadError",
          "Error loading objection authenticity data"
        )}
      </div>
    );
  }

  return (
    <>
      <Card className="mt-4 bg-transparent border border-gray-700/40">
        <CardHeader className="pb-4">
          <CardTitle className="text-white text-lg">
            {t("admin.xtm.authenticity.title", "Objection Authenticity Table")}
          </CardTitle>
          <p className="text-xs text-white mt-1">
            {t(
              "admin.xtm.authenticity.desc",
              "Highlights moments for speech objection vs. facial/body language"
            )}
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
      <Card className="bg-transparent border border-gray-700/40 mt-4">
        <CardHeader>
          <CardTitle className="text-white">
            {t("workflows.sales.sections.4.3.desc")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ObjectionAnalysis
            data={objectionQuery.data || []}
            loading={objectionQuery.isLoading}
            error={
              objectionQuery.isError
                ? (objectionQuery.error as Error).message
                : null
            }
            etm
          />
        </CardContent>
      </Card>
    </>
  );
}
