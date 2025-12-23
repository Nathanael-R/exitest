import { useMemo } from "react";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useTranslation } from "react-i18next";
import { SpeechConvictionItem } from "@/data/fetchers/extended-truth-matrix-fetchers";
import {
  InsightDialogTrigger,
  type InsightDialogRecord,
} from "./view-insights-dialog";

interface SpeechConvictionTableProps {
  data: SpeechConvictionItem[];
  loading: boolean;
  error: string | null;
}

interface Row extends Record<string, unknown> {
  id: string;
  spokenText: string;
  statementType: string;
  convictionType: string;
  confidencePercent: number;
  reason: string;
  followUpAction: string;
}

export function SpeechConvictionTable({
  data,
  loading,
  error,
}: SpeechConvictionTableProps) {
  const { t } = useTranslation();

  const rows: Row[] = useMemo(() => {
    if (!data) return [];

    return data.map((item, idx) => {
      const rawConf = item.confidence ?? 0;
      let num = Number(rawConf);
      if (!isFinite(num)) num = 0;
      // If confidence is 0-1, convert to percentage
      if (num <= 1) {
        num = Math.round(num * 100);
      } else {
        num = Math.round(num);
      }

      return {
        id: String(idx),
        spokenText: item.spokenText || "",
        statementType: item.statementType || "",
        convictionType: item.convictionType || "",
        confidencePercent: num,
        reason: item.reason || "",
        followUpAction: item.followUpAction || "",
      } as Row;
    });
  }, [data]);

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
  const indexPrefix = t("admin.xtm.insight.indexPrefix", "Insight");
  const ofLabel = t("common.of", "of");

  const insightRecords = useMemo<InsightDialogRecord[]>(
    () =>
      rows.map((row) => ({
        id: row.id,
        title: row.convictionType || "Insight",
        speechText: row.spokenText,
        speechHtml: row.spokenText ? row.spokenText.replace(/\n/g, "<br />") : "",
        reasoning: row.reason,
        typeLabel: row.statementType || indexPrefix,
      })),
    [rows, indexPrefix]
  );

  const columns: InfoTableColumn<Row>[] = useMemo(
    () => [
      {
        header: t("xtm.conviction.table.statement", "Statement Type"),
        accessor: "statementType",
      },
      {
        header: t("xtm.conviction.table.conviction", "Conviction Type"),
        accessor: "convictionType",
      },
      {
        header: t(
          "workflows.sales.sections.4.3.table.headers.confidencePercent",
          "Confidence"
        ),
        accessor: "confidencePercent",
        render: (v) => <span className="text-gray-300">{String(v)}%</span>,
      },
      {
        header: t(
          "workflows.sales.sections.4.3.table.headers.followUpAction",
          "Follow Up Action"
        ),
        accessor: "followUpAction",
      },
      {
        header: t("admin.xtm.deception.table.actions", "Actions"),
        accessor: "id",
        render: (_, row) => {
          if (!insightRecords.length) return null;
          // Find index in insightRecords that matches this row
          const index = insightRecords.findIndex((r) => r.id === row.id);
          if (index === -1) return null;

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

  if (loading) {
    return <div className="text-white">{t("common.loading", "Loading...")}</div>;
  }

  if (error) {
    return <div className="text-red-400">{error}</div>;
  }

  return (
    <InfoTable<Row>
      columns={columns}
      data={rows}
      className="border-none"
    />
  );
}
