import { useTranslation } from "react-i18next";
import SemiCircularGauge from "@/components/gauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { InfoTableColumn } from "@/components/ui/info-table";
import { useDeceptionProbability } from "@/data/hooks/useExtendedTruthMatrix";
type DeceptionRow = {
  timestamp: string;
  speech: string;
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  facial_expression: string;
  body_language: string;
};

function DeceptionProbability({ conversationId }: { conversationId: string }) {
  const { t } = useTranslation();
  const columns: InfoTableColumn<DeceptionRow>[] = [
    {
      header: t("admin.xtm.labels.type", { defaultValue: "Type" }),
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch = v.toLowerCase() === "mismatch";
        return (
          <span
            className={
              mismatch
                ? `font-semibold text-red-400`
                : `font-semibold text-green-400`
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
    { header: t("admin.xtm.labels.confidenceGauge", { defaultValue: "Confidence Gauge" }), accessor: "risk" },
  ];

  const { data, isLoading, isError } = useDeceptionProbability(conversationId);

  if (isLoading) {
    return <div className="w-full">Loading...</div>;
  }
  if (isError) {
    return <div>Error loading deception probability data</div>;
  }

  // derive match / mismatch stats
  const rows = (data?.analysis ?? []) as DeceptionRow[];
  const total = rows.length;
  const matchCount = rows.filter(
    (r) => String(r.type || "").toLowerCase() === "match"
  ).length;
  const mismatchCount = rows.filter(
    (r) => String(r.type || "").toLowerCase() === "mismatch"
  ).length;
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);

  return (
    <div className="space-y-6">
      <Card className="mt-4 bg-transparent border border-gray-700/40">
        <CardHeader className="pb-4">
          <CardTitle className="text-white text-lg">
            {t("admin.xtm.sections.deceptionProbability", { defaultValue: "Deception Probability" })}
          </CardTitle>
          <p className="text-xs text-white mt-1">
            {t("admin.xtm.flagsDescription", { defaultValue: "Highlights moments for speech vs. facial/body language or lies" })}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <InfoTable<DeceptionRow>
            columns={columns}
            data={(data?.analysis ?? []) as DeceptionRow[]}
          />
          {!data?.analysis?.length && (
            <p className="text-xs text-gray-400 mt-2">
              {t("admin.xtm.labels.noEvents", { defaultValue: "No deception events found." })}
            </p>
          )}
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-transparent border border-gray-700/40">
          <CardHeader className="p-4">
            <CardTitle className="text-white text-base">
              {t("admin.xtm.labels.matchOccurrence", { defaultValue: "Match Occurrence" })}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex space-x-4 h-36">
              <SemiCircularGauge value={pct(matchCount)} />
            </div>
            {/* <p className="text-sm text-white mt-2">
              The speaker's words were supported by steady eye contact, nodding,
              upright posture, and a firm tone, creating consistency between
              verbal and non-verbal signals and suggesting credibility with
              relatively low risk.
            </p> */}
          </CardContent>
        </Card>

        <Card className="bg-transparent border border-gray-700/40">
          <CardHeader className="p-4">
            <CardTitle className="text-white text-base">
              {t("admin.xtm.labels.mismatchOccurrence", { defaultValue: "Mismatch Occurrence" })}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="h-36">
              <SemiCircularGauge value={pct(mismatchCount)} />
            </div>
            {/* <p className="text-sm text-white mt-2">
              A few moments showed mild tension, such as crossed arms, but these
              are more like natural gestures under conversation pressure rather
              than concealment, keeping the overall mismatch level relatively
              low.
            </p> */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default DeceptionProbability;
