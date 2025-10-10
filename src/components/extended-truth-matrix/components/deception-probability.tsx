import SemiCircularGauge from "@/components/gauge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import InfoTable, { InfoTableColumn } from "@/components/ui/info-table";
import { useDeceptionProbability } from "@/data/hooks/useExtendedTruthMatrix";
import { useTranslation } from "react-i18next";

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
};

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function DeceptionProbability({ conversationId }: { conversationId: string }) {
  const { t } = useTranslation();
  const columns: InfoTableColumn<DeceptionRow>[] = [
    {
      header: t("admin.xtm.deception.table.type", "Type"),
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch =
          v.toLowerCase() == t("admin.xtm.deception.mismatch", "mismatch");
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
          ? String(val).split(/\s*,\s*/g)
          : [];
        const isMismatch =
          String(row.type || "").toLowerCase() ===
          t("admin.xtm.deception.mismatch", "mismatch");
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
      render: (val, row) => {
        const speechText = String(val ?? "");
        const highlightedWords = row.highlighted_words || [];
        const isMismatch =
          String(row.type || "").toLowerCase() ===
          t("admin.xtm.deception.mismatch", "mismatch");
        let displayText = speechText;
        if (highlightedWords.length > 0) {
          const highlightClass = isMismatch ? "bg-red-600" : "bg-green-600";
          const regex = new RegExp(
            `\\b(${highlightedWords.map(escapeRegExp).join("|")})\\b`,
            "gi"
          );
          displayText = speechText.replace(
            regex,
            `<mark class="${highlightClass} text-white px-1 rounded">$&</mark>`
          );
        }
        return (
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="text-sm px-2 bg-transparent rounded-full">
                  {t("admin.xtm.deception.table.seeSpeech")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-black text-white">
                <DialogHeader>
                  <DialogTitle>
                    {t("admin.xtm.deception.table.speech", "Speech")}
                  </DialogTitle>
                </DialogHeader>
                <div
                  className="mt-2 text-sm text-white whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{
                    __html:
                      displayText ||
                      t("admin.xtm.deception.noSpeech", "No speech available"),
                  }}
                />
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="text-sm bg-black rounded-full">
                  {t("admin.xtm.deception.table.seeReasoning", "See Reasoning")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-black text-white">
                <DialogHeader>
                  <DialogTitle>
                    {t(
                      "admin.xtm.deception.table.reasoning",
                      "Reasoning / Note"
                    )}
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-2 text-sm text-white whitespace-pre-wrap">
                  {String(row.reasoning || "") ||
                    t(
                      "admin.xtm.deception.noReasoning",
                      "No reasoning available"
                    )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );
      },
      cellClassName: "whitespace-nowrap",
    },
  ];

  const { data, isLoading, isError } = useDeceptionProbability(conversationId);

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
            {t("admin.xtm.sections.deceptionProbability")}
          </CardTitle>
          <p className="text-xs text-white mt-1">
            {t("admin.xtm.sections.deceptionProbabilityDesc")}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <InfoTable<DeceptionRow>
            columns={columns}
            data={(data?.analysis ?? []) as DeceptionRow[]}
          />
          {!data?.analysis?.length && (
            <p className="text-xs text-gray-400 mt-2">
              {t("admin.xtm.deception.noData", "No deception events found.")}
            </p>
          )}
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
      </div>
    </div>
  );
}

export default DeceptionProbability;
