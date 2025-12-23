import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";

import { useCrmPersonaMap } from "@/data/hooks/useCrm";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";
import { useTranslation } from "react-i18next";


interface PersonaRadarChartProps {
  conversationId: string;
}


export function PersonaRadarChart({ conversationId }: PersonaRadarChartProps) {
  const { data, isLoading, isError, error } = useCrmPersonaMap(conversationId);
  const { t } = useTranslation();
  const radarData = React.useMemo(() => {
    const output: Record<string, unknown> = (data?.output as Record<string, unknown>) ?? {};

    // Helper to pick first existing key
    const pick = (obj: Record<string, unknown>, keys: string[]): unknown => {
      for (const k of keys) {
        if (obj && obj[k] !== undefined && obj[k] !== null) return obj[k];
      }
      return undefined;
    };

    // Clamp and coerce numeric values 0-100
    const num = (v: unknown): number => {
      const n = typeof v === "number" ? v : parseFloat(String(v));
      if (Number.isFinite(n)) return Math.max(0, Math.min(100, n));
      return 0;
    };

    type Trait = {
      keys: [string, string]; // [en, es]
      labels: { en: string; es: string };
    };

    const traits: Trait[] = [
      { keys: ["tone", "tono"], labels: { en: "Tone", es: "Tono" } },
      { keys: ["emotion", "emoción"], labels: { en: "Emotion", es: "Emoción" } },
      { keys: ["sentiment", "sentimiento"], labels: { en: "Sentiment", es: "Sentimiento" } },
      { keys: ["engagement", "compromiso"], labels: { en: "Engagement", es: "Compromiso" } },
      {
        keys: ["risk_aversion", "aversión_al_riesgo"],
        labels: { en: "Risk Aversion", es: "Aversión al Riesgo" },
      },
    ];

    // Build data using per-trait language detection (prefer Spanish label if Spanish key exists)
    const rows = traits.map((t) => {
      const value = pick(output, t.keys);
      const hasSpanishKey = output && output[t.keys[1]] !== undefined && output[t.keys[1]] !== null;
      const metric = hasSpanishKey ? t.labels.es : t.labels.en;
      return { metric, value: num(value) };
    });

    return rows;
  }, [data]);

  if (isError) {
    return (
      <Card className="w-full  bg-transparent border-none">
        <CardHeader>
          <CardTitle className="text-white">Persona Analysis</CardTitle>
        </CardHeader>
        <CardContent className=" flex items-center justify-center ">
          <div className="text-center text-red-500">
            <p className="font-medium">Error loading persona data</p>
            <p className="text-sm mt-1">{error.message}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="w-full bg-transparent border-none">
        <CardHeader>
          <CardTitle className="text-white">Persona Analysis</CardTitle>
        </CardHeader>
        <CardContent className=" bg-transparent flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-2 text-sm text-gray-500">
              Loading persona data...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="rounded-2xl backdrop-blur-md bg-white/5 border border-white/20">
        <CardHeader>
          <CardTitle className="text-white">Persona Traits Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex flex-col items-center justify-center">
            <div className="text-red-400 mb-2">No persona data available</div>
            <div className="text-sm text-gray-400">
              Using default trait visualization
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="">
      <div className="flex justify-between items-start pt-5">
        <CardTitle className="text-white text-lg">
          3.3 – {t("workflows.crm.sections.3.3.title","Persona Mapping")}
        </CardTitle>
        {/* <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="text-sm bg-white border-white/20 text-black hover:bg-white/10 hover:text-white"
              >
                More Info
              </Button>
            </DialogTrigger>
            <DialogContent className="p-0 bg-white/5 backdrop-blur-md border border-white/20">
              <div className="shrink-0">
               <DialogHeader className="px-6 pt-6 pb-4 border-b border-white/10">
                 <DialogTitle className="text-white text-lg font-semibold">
                   3.3 – Persona Mapping
                 </DialogTitle>
               </DialogHeader>
             </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 text-white [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
                
                <div className="mb-6">
                  <h3 className="flex items-center gap-2 font-medium text-white mb-3">
                    <span className="text-xl">📑</span> Chart Insight
                  </h3>
                  <p className="text-sm leading-relaxed text-white">
                    Below are the AI-generated insights based on session data:
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-white font-medium mb-3">
                    Matched Persona Traits
                  </h3>
                  <div className="space-y-4">
                    {personaData.status === 'succeeded' && personaData.data?.matchedTraits ? (
                      <div className="space-y-3">
                        <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5">
                              <div className="h-2 w-2 rounded-full bg-blue-400 mt-2" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-white/90 leading-relaxed">
                                {personaData.data.matchedTraits}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {personaData.data.assignedPersona && (
                          <div className="flex items-center gap-2 text-sm text-blue-300">
                            <span>Assigned Persona:</span>
                            <span className="font-medium text-white">{personaData.data.assignedPersona}</span>
                            {personaData.data.matchScore && (
                              <span className="ml-2 px-2 py-0.5 bg-blue-900/30 text-blue-300 text-xs rounded-full">
                                {personaData.data.matchScore}% match
                              </span>
                            )}
                          </div>
                        )}
                        
                        {personaData.data.triggeredAutomation && (
                          <div className="flex items-center gap-2 text-sm text-green-300">
                            <span>Triggered Automation:</span>
                            <span className="font-medium text-white">{personaData.data.triggeredAutomation}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-400 italic">No matched traits data available</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="shrink-0 px-6 py-4 border-t border-white/10 flex justify-end">
                <DialogClose asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
                  >
                    Close
                  </Button>
                </DialogClose>
              </div>

            </DialogContent>
          </Dialog>*/}
      </div>

      <div className="aspect-square max-w-xl mx-auto">
        <ChartContainer
          config={{
            value: {
              label: "Score",
              color: "var(--color-chart-6)",
            },
          }}
          className="h-full w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} margin={{ top: 20, right: 50, bottom: 20, left: 100 }}>
              <PolarGrid gridType="circle" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 14, fill: "white" }} className="capitalize"/>
              <PolarRadiusAxis
                angle={60}
                domain={[0, 100]}
                tick={{ fontSize: 12, fill: "white" }}
                tickCount={6}
                tickFormatter={(value) => `${value}`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Radar
                name="Performance"
                dataKey="value"
                stroke="green"
                fill="green"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

    </div>
  );
}
