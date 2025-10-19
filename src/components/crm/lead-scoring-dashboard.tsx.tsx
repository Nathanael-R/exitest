import { useCrmLeadScores } from "@/data/hooks/useCrm";
import { BookOpen, Component } from "lucide-react";
import React, { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import SemiCircularGauge from "../gauge";
import { Button } from "../ui/button";
import { Dialog, DialogContent } from "../ui/dialog";
import { useTranslation } from "react-i18next";

interface LeadScoringDashboardProps {
  conversationId: string;
}

export function LeadScoringDashboard({
  conversationId,
}: LeadScoringDashboardProps) {
  const { data, isLoading, isError, error } = useCrmLeadScores(conversationId);

  const [openDialog, setOpenDialog] = useState(false);
  const { t } = useTranslation();
  const barData = React.useMemo(() => {
    return [
      {
        name: t("workflows.crm.sections.3.1.table.headers.bodyLanguage", "Body Language"),
        value: data?.output.components.bodyLanguage,
      },
      {
        name: t("workflows.crm.sections.3.1.table.headers.emotionalScore", "Emotional Score"),
        value: data?.output.components.emotionalScore,
      },
      {
        name: t("workflows.crm.sections.3.1.table.headers.objectionPenalty", "Objection Penalty"),
        value: data?.output.components.objectionPenalty,
      },
      {
        name: t("workflows.crm.sections.3.1.table.headers.verbalIntent", "Verbal Intent"),
        value: data?.output.components.verbalIntent,
      },
    ];
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
        {(error as Error)?.message || "Failed to load lead scoring data"}
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row lg:space-x-4 bg-white/5 border border-white/20 rounded-2xl w-full py-5">
      <div className="px-10 flex flex-col py-5 items-center">
        <div className="max-w-3xl space-y-5">
          <h2 className="text-lg font-medium text-white mb-5">
            3.1 – {t("workflows.crm.sections.3.1.title", "Lead Scoring")}
          </h2>

          <SemiCircularGauge
            value={data?.output.score ?? 0}
            label={data?.output.scoreLabel ?? ""}
            showClassification={false}
          />
        </div>

        <p className="mt-6 p-2 bg-white/20 w-fit">{t("workflows.crm.sections.3.1.review", "Needs Human Review")}</p>
      </div>
      <div className="w-0.5 bg-white/20 hidden lg:flex" />
      <div className="w-full">
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogContent className="bg-black/90 text-white border-none">
            <div className="">
              <div className="space-y-3 flex gap-3">
                <BookOpen size={20} />
                <p> {t("common.insight", "Lead Scoring Details")}</p>
              </div>
              <div className="flex gap-6 pl-2">
                <div className="bg-gray-400 h-8 w-[1px]" />
                <p className="text-xs text-gray-400">
                  View how emotional tone, objections, and verbal cues
                  contribute to a contact's lead score and readiness label
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <div className="flex justify-end px-5">
          <Button
            className="bg-white text-black hover:text-white/50"
            onClick={() => setOpenDialog(!openDialog)}
          >
            More Info
          </Button>
        </div>
        <div className="h-[400px] w-full md:px-0 ">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 20, right: 20, left: 10, bottom: 40 }}
              barCategoryGap="40%"
              barGap={10}
            >
              <CartesianGrid
                strokeDasharray="2 2"
                stroke="#4b5563"
                horizontal
                vertical={false}
              />

              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#ffffff",
                  fontFamily: "Inter",
                  fontWeight: 500,
                }}
                interval={0}
              />

              <YAxis
                domain={["dataMin - 2", "dataMax + 2"]}
                ticks={[10, 8, 6, 4, 2, 0, -2, -4, -6, -8, -10]}
                interval={0}
                axisLine={false}
                tickLine={false}
                tickCount={11}
                tick={{
                  fill: "#ffffff",
                  fontFamily: "Inter",
                  fontWeight: 500,
                  fontSize: 12,
                }}
                width={30}
              />
              <ReferenceLine y={0} stroke="#4b5563" strokeWidth={1} />

              <Bar
                dataKey="value"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
                barSize={32}
              >
                {barData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.value == null
                        ? "transparent"
                        : (entry.value ?? 0) < 0
                        ? "#ef4444"
                        : "#10b981"
                    }
                    style={{
                      filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.1))",
                    }}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
