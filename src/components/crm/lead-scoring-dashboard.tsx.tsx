import React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogClose,
  DialogOverlay,
  DialogPortal,
} from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { Button } from "../ui/button";
import SemiCircularGauge from "../gauge";
import { useCrmLeadDescription, useCrmLeadScores } from "@/data/hooks/useCrm";
import { CrmScoringData } from "@/types/data/crm-types";
import { Separator } from "../ui/separator";

interface LeadScoringDashboardProps {
  conversationId: string;
  data?: CrmScoringData | null;
}

export function LeadScoringDashboard({ conversationId, data }: LeadScoringDashboardProps) {

  const { data: descriptionData, isError, isLoading, error } = useCrmLeadDescription(conversationId);

  const barData = React.useMemo(() => {
    return [
      { name: "Body Language", value: data?.output.components.bodyLanguage },
      { name: "Emotional Score", value: data?.output.components.emotionalScore },
      { name: "Objection Penalty", value: data?.output.components.objectionPenalty },
      { name: "Verbal Intent", value: data?.output.components.verbalIntent },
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

  if (!descriptionData) {
    return (
      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-400">
        No lead scoring data available
      </div>
    );
  }



  return (
    <div className="flex flex-col md:flex-row md:space-x-4 bg-white/5 border border-white/20 rounded-2xl w-full">
      <div>
        <div className="max-w-4xl">
          <h2 className="text-lg font-medium text-white mb-4">3.1 – Lead Scoring</h2>

          <SemiCircularGauge value={data?.output.score ?? 0} label={descriptionData?.description} />

          <p className="text-gray-300 text-sm">{descriptionData?.description}</p>
        </div>

        <Button className="w-full mt-6 bg-white text-black">Need Human Review</Button>
      </div>
      <Separator orientation="vertical" className="hidden md:block w-" />
      <div className="w-full">
        {/* <Dialog>
          <div className="absolute top-0 right-0 z-10 p-5 ">
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="text-sm bg-white border-white/20 text-black hover:bg-white/10 hover:text-white">
                More Info
              </Button>
            </DialogTrigger>
          </div>

          <DialogPortal>
            <DialogOverlay className="fixed inset-0 z-99 bg-black/80 backdrop-blur-xs" />
            <DialogContent className="fixed left-1/2 top-1/2 z-100 bg-white/10 backdrop-blur-xs  max-w-2xl max-h-[90vh] -translate-x-1/2 -translate-y-1/2 transform rounded-lg bg-gray-900 p-0 shadow-xl border border-white/20">
              <div className="px-6 pt-6 pb-4 border-b border-white/10">
                <DialogTitle className="text-white text-lg font-semibold">Persona Analysis Details</DialogTitle>
                <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                  <X className="h-4 w-4 text-white" />
                </DialogClose>
                <p className="text-sm text-gray-400 mt-1">Detailed analysis of the lead's persona match</p>
              </div>

              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-300">Assigned Persona</span>
                    <span className="text-white font-medium">{assignedPersona}</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-2">Match Score</h4>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full"
                        style={{
                          width: `${score}%`,
                          background: `linear-gradient(90deg, ${score >= 70 ? "#10B981" : score >= 40 ? "#F59E0B" : "#EF4444"}, ${score >= 70 ? "#34D399" : score >= 40 ? "#FBBF24" : "#F87171"})`,
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-400">0%</span>
                      <span className="text-xs text-gray-400">50%</span>
                      <span className="text-xs text-gray-400">100%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-300">Matched Traits</h4>
                  <div className="p-3 bg-gray-800/50 rounded-lg">
                    <p className="text-sm text-gray-300">{matchedTraits}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-300">Triggered Automation</h4>
                  <div className="p-3 bg-gray-800/50 rounded-lg">
                    <p className="text-sm text-gray-300">{descriptionData?.triggeredAutomation || "No automation triggered"}</p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex justify-end space-x-3">
                <DialogClose asChild>
                  <Button variant="outline" size="sm" className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white">
                    Close
                  </Button>
                </DialogClose>
              </div>
            </DialogContent>
          </DialogPortal>
        </Dialog> */}
        <div className="h-[400px] w-full md:px-0 ">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 20, right: 20, left: 10, bottom: 40 }} barCategoryGap="40%" barGap={10}>
              <CartesianGrid strokeDasharray="2 2" stroke="#4b5563" horizontal vertical={false} />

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

              <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40} barSize={32}>
                {barData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.value == null ? "transparent" : (entry.value ?? 0) < 0 ? "#ef4444" : "#10b981"}
                    style={{ filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.1))" }}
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
