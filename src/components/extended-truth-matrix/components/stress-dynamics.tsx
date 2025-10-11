import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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

type StressConfidenceRow = {
  type: string;
  timestamp: string;
  speech: string;
  facial_expression: string;
  body_language: string;
  risk: string;
  reasoning?: string;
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
  const columns: InfoTableColumn<StressConfidenceRow>[] = [
    {
      header: "Type",
      accessor: "type",
      render: (val) => {
        const v = String(val || "");
        const mismatch = v.toLowerCase() === t("admin.xtm.deception.mismatch", "mismatch").toLowerCase();
        return (
          <span className={mismatch ? `text-red-400` : `text-green-400`}>
            {v}
          </span>
        );
      },
      cellClassName: "align-middle",
    },
    {
      header: t("admin.xtm.stress.table.timestamp", "Timestamp"),
      accessor: "timestamp",
      cellClassName: "whitespace-nowrap",
    },
    { header: t("admin.xtm.stress.table.facialExpression", "Facial Expression"), accessor: { title: "facial_expression" } },
    { header: t("admin.xtm.stress.table.bodyLanguage", "Body Language"), accessor: { title: "body_language" } },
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
      render: (val, row) => {
        const speechText = String(val ?? "");
        // highlighted words may come in different shapes
        const rowRec = row as unknown as Record<string, unknown>;
        const raw: unknown = rowRec.highlighted_words ?? rowRec.highlightedWords ?? [];
        const words: string[] = Array.isArray(raw)
          ? (raw as unknown as string[])
          : typeof raw === "string"
          ? raw
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
        const isMismatch =
          String(row.type || "").toLowerCase() ===
          t("admin.xtm.deception.mismatch", "mismatch");

        let displayText = speechText;
        if (words.length > 0) {
          const highlightClass = isMismatch ? "bg-red-600" : "bg-green-600";
          const regex = new RegExp(`\\b(${words.map(escapeRegExp).join("|")})\\b`, "gi");
          displayText = speechText.replace(
            regex,
            `<mark class="${highlightClass} text-white px-1 rounded">$&</mark>`
          );
        }

        return (
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="text-sm bg-transparent rounded-full px-2">
                  {t("admin.xtm.stress.table.seeSpeech", "See Speech")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-black text-white">
                <DialogHeader>
                  <DialogTitle>{t("admin.xtm.stress.table.speech", "Speech")}</DialogTitle>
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
                    {t("admin.xtm.deception.table.reasoning", "Reasoning / Note")}
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-2 text-sm text-white whitespace-pre-wrap">
                  {String(row.reasoning || "") ||
                    t("admin.xtm.deception.noReasoning", "No reasoning available")}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        );
      },
      cellClassName: "whitespace-nowrap",
    },
  ];
  const results = useMemo(
    () => (data?.analysis ?? []) as StressConfidenceRow[],
    [data]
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
