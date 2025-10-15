import { ObjectionAnalysis } from "@/components/Sales&Objection/objection-analysis";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import InfoTable, { InfoTableColumn } from "@/components/ui/info-table";
import { useObjectionAuthenticity } from "@/data/hooks/useExtendedTruthMatrix";
import { useObjectionAnalysis } from "@/data/hooks/useSalesObjection";
import { useTranslation } from "react-i18next";

type DeceptionRow = {
  timestamp: string;
  speech: string;
  intent: string;
  intent_conf: number;
  type: string;
  risk: string;
  reasoning: string;
  facial_expression: string;
  body_language: string;
  highlighted_words?: string[];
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
  const columns: InfoTableColumn<DeceptionRow>[] = [
    {
      header: t("admin.xtm.authenticity.table.type", "Type"),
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
      header: t("admin.xtm.authenticity.table.timestamp", "Timestamp"),
      accessor: "timestamp",
      cellClassName: "whitespace-nowrap",
    },
    // { header: t("admin.xtm.authenticity.table.speech", "Speech"), accessor: { title: "speech" } },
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
      render: (val, row) => {
        const rowRec = row as unknown as Record<string, unknown>;
        const raw: unknown =
          val ?? rowRec.hightlighted_words ?? rowRec.highlighted_words;
        const words: string[] = Array.isArray(raw)
          ? (raw as unknown as string[])
          : typeof raw === "string"
          ? raw
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
        const mismatch =
          String(rowRec.type ?? "").toLowerCase() ===
          t("admin.xtm.deception.mismatch", "mismatch");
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
      header: t("admin.xtm.deception.table.actions", "Actions"),
      accessor: "speech",
      render: (val, row) => {
        const speechText = String(val ?? "");
        const highlightedWords = row.highlighted_words || [];
        let displayText = speechText;
        if (highlightedWords.length > 0) {
          const regex = new RegExp(
            `\\b(${highlightedWords.map(escapeRegExp).join("|")})\\b`,
            "gi"
          );
          displayText = speechText.replace(
            regex,
            '<mark class="bg-red-600 text-white px-1 rounded">$&</mark>'
          );
        }
        return (
          <div className="">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="text-sm bg-transparent rounded-full px-2"
                >
                  {t("admin.xtm.deception.table.seeSpeech", "See Speech")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-black text-white">
                <DialogHeader>
                  <DialogTitle>
                    {t("admin.xtm.authenticity.table.speech", "Speech")}
                  </DialogTitle>
                </DialogHeader>
                <div
                  className="mt-2 text-sm text-white whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{
                    __html:
                      displayText ||
                      t(
                        "admin.xtm.authenticity.noSpeech",
                        "No speech available"
                      ),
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

  const { data, isLoading, isError } = useObjectionAuthenticity(conversationId);
  const objectionQuery = useObjectionAnalysis(conversationId);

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
      <Card className="bg-transparent border border-gray-700/40 mt-4">
        <CardHeader className="">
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
            etm={true}
          />
        </CardContent>
      </Card>
    </>
  );
}
