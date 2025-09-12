import React, { useEffect, useId, useState } from "react";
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
import { useLeadScoring } from "@/data/hooks/useLeadScoring";

function SemiCircularGauge({
  value,
  scoreLabel,
}: {
  value: number;
  scoreLabel: string;
}) {
  const id = useId();
  const size = 240;
  const strokeWidth = 28;
  const capPadding = 8;
  const radius = (size - strokeWidth - capPadding * 2) / 2;
  const centerY = radius + strokeWidth / 2;
  const startX = strokeWidth / 2 + capPadding;
  const endX = size - strokeWidth / 2 - capPadding;
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="relative w-[240px] h-[140px] mx-auto">
      <svg
        width={size}
        height={size / 2}
        viewBox={`0 0 ${size} ${size / 2}`}
        overflow="visible"
      >
        <defs>
          <linearGradient id={`gaugeGradient-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="30%" stopColor="#f97316" />
            <stop offset="60%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>

        <path
          d={`M ${startX} ${centerY} A ${radius} ${radius} 0 0 1 ${endX} ${centerY}`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        <path
          d={`M ${startX} ${centerY} A ${radius} ${radius} 0 0 1 ${endX} ${centerY}`}
          fill="none"
          stroke={`url(#gaugeGradient-${id})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${clamped} ${100 - clamped}`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
        <div className="text-3xl font-bold text-white">{clamped}%</div>
        <div className="text-sm text-gray-300">{scoreLabel}</div>
      </div>
    </div>
  );
}

interface LeadScoringDashboardProps {
  conversationId: string;
}

export function LeadScoringDashboard({ conversationId }: LeadScoringDashboardProps) {
  const [screenSize, setScreenSize] = useState({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isLargeScreen: false,
  });

  const { data, isLoading, isError, error } = useLeadScoring(conversationId);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setScreenSize({
        isMobile: width < 640,
        isTablet: width >= 640 && width < 1024,
        isDesktop: width >= 1024,
        isLargeScreen: width >= 1500,
      });
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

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

  if (!data) {
    return (
      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-400">
        No lead scoring data available
      </div>
    );
  }

  const { score, scoreLabel, components, assignedPersona, matchedTraits } = data;

  useEffect(() => {
    console.log("Lead Scoring Data:", data);
  }, [data]);
  const barData = [
    { name: "", value: null as number | null },
    {
      name: screenSize.isMobile ? "Emotion" : "Emotional Score",
      value: Math.min(10, Math.max(-10, components.emotionalScore || 0)),
    },
    {
      name: screenSize.isMobile ? "Body" : "Body Language",
      value: Math.min(10, Math.max(-10, components.bodyLanguage || 0)),
    },
    {
      name: screenSize.isMobile ? "Verbal" : "Verbal Intent",
      value: Math.min(10, Math.max(-10, components.verbalIntent || 0)),
    },
    {
      name: screenSize.isMobile ? "Objection" : "Objection",
      value: Math.min(0, Math.max(-10, components.objectionPenalty || 0)),
    },
  ];

  return (
    <div className="backdrop-blur-md bg-white/1 border border-white/20 rounded-2xl" style={{ minHeight: "500px" }}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-4 min-h-[400px]">
        <div className="p-6 border-b border-gray-700 md:border-r md:border-b-0 md:col-span-5">
          <h2 className="text-lg font-medium text-white mb-4">3.1 – Lead Persona Analysis</h2>

          <div className="py-4">
            <SemiCircularGauge value={score} scoreLabel={scoreLabel} />
          </div>

          <div className="mt-4 p-4 bg-white/5 rounded-lg">
            <h3 className="text-white font-medium mb-2">Matched Traits:</h3>
            <p className="text-gray-300 text-sm">{matchedTraits}</p>
          </div>

          <Button className="w-full mt-6 bg-white text-black"
          >
            Need Human Review
          </Button>
        </div>

        <div className="w-full flex flex-col items-center justify-center md:col-span-7 p-6 relative">
          <Dialog>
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
                      <p className="text-sm text-gray-300">{data?.triggeredAutomation || "No automation triggered"}</p>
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
          </Dialog>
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
                    fontSize: !screenSize.isLargeScreen ? 10 : screenSize.isTablet ? 11 : 13,
                  }}
                  interval={0}
                  height={!screenSize.isLargeScreen ? 80 : screenSize.isTablet ? 60 : 50}
                  textAnchor="end"
                  angle={!screenSize.isLargeScreen ? -45 : 0}
                  dx={!screenSize.isLargeScreen ? -5 : 0}
                  dy={!screenSize.isLargeScreen ? 10 : 0}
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
                      fill={entry.value === null ? "transparent" : entry.value < 0 ? "#ef4444" : "#10b981"}
                      style={{ filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.1))" }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
