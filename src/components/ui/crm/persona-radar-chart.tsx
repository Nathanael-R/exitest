"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogClose = DialogPrimitive.Close

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 w-full max-w-3xl translate-x-[-50%] translate-y-[-50%] h-[80vh] flex flex-col bg-gray-900 border border-white/20 rounded-lg shadow-lg overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white transition-colors">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
))

DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
)

DialogHeader.displayName = "DialogHeader"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))

DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))

DialogDescription.displayName = DialogPrimitive.Description.displayName
import { Button } from "../button";
import { cn } from "@/lib/utils";

interface PersonaTrait {
  subject: string;
  score: number;
  fullMark: number;
}

interface PersonaData {
  assignedPersona?: string;
  matchScore?: string | number;
  matchedTraits?: string;
  _id?: string;
  triggeredAutomation?: string;
  conversationId?: string;
}

interface PersonaRadarChartProps {
  conversationId: string;
}

// Default data in case no traits are found
const defaultTraits: PersonaTrait[] = [
  { subject: "Tone", score: 0, fullMark: 100 },
  { subject: "Emotion", score: 0, fullMark: 100 },
  { subject: "Risk Aversion", score: 0, fullMark: 100 },
  { subject: "Engagement", score: 0, fullMark: 100 },
  { subject: "Sentiment", score: 0, fullMark: 100 },
];

// Helper function to extract traits from matchedTraits string
const extractTraits = (matchedTraits: string): PersonaTrait[] => {
  if (!matchedTraits) return defaultTraits;

  // Initialize scores for each trait
  const scores = {
    Tone: 50,
    Emotion: 50,
    "Risk Aversion": 50,
    Engagement: 50,
    Sentiment: 50,
  };

  // Analyze the matched traits text
  const lowerTraits = matchedTraits.toLowerCase();

  // Adjust scores based on keywords
  if (lowerTraits.includes("overwhelm") || lowerTraits.includes("frustrat")) {
    scores["Tone"] += 30;
    scores["Emotion"] += 20;
    scores["Sentiment"] -= 20;
  }

  if (
    lowerTraits.includes("hesitation") ||
    lowerTraits.includes("subdued") ||
    lowerTraits.includes("passive")
  ) {
    scores["Risk Aversion"] += 40;
    scores["Engagement"] -= 20;
  }

  if (
    lowerTraits.includes("sadness") ||
    lowerTraits.includes("weariness") ||
    lowerTraits.includes("burnout")
  ) {
    scores["Emotion"] += 30;
    scores["Sentiment"] -= 25;
  }

  if (
    lowerTraits.includes("focus") ||
    lowerTraits.includes("effort") ||
    lowerTraits.includes("elaborate")
  ) {
    scores["Engagement"] += 30;
  }

  // Convert to array and ensure scores are within 0-100 range
  return Object.entries(scores).map(([subject, score]) => ({
    subject,
    score: Math.min(Math.max(0, score), 100),
    fullMark: 100,
  }));
};

// Custom tick formatter for the radar chart
const renderPolarAngleAxisTick = ({ x, y, payload, cx, cy, ...rest }: any) => {
  return (
    <text
      {...rest}
      x={x + (x - cx) / 10}
      y={y + (y - cy) / 10}
      fill="#9CA3AF"
      textAnchor="middle"
      fontSize={10}
      className="text-xs"
    >
      {payload.value}
    </text>
  );
};

// Custom radial axis tick with percentage
const renderPolarRadiusAxisTick = (props: any) => {
  const { x, y, payload, cx, cy, ...rest } = props;

  return (
    <text
      {...rest}
      x={x + (x - cx) / 10}
      y={y + (y - cy) / 10}
      fill="#9CA3AF"
      textAnchor="middle"
      fontSize={10}
      className="text-xs"
    >
      {payload.value === 100 ? "100" : `${payload.value}`}
    </text>
  );
};

// Custom tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-gray-900/90 backdrop-blur-sm text-white text-xs p-2 rounded border border-white/10">
      <p className="font-medium">{payload[0].subject}</p>
      <p>{`${payload[0].value}%`}</p>
    </div>
  );
};

type LoadingState = "idle" | "loading" | "succeeded" | "failed";

interface ApiState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

export function PersonaRadarChart({ conversationId }: PersonaRadarChartProps) {
  const [personaData, setPersonaData] = useState<ApiState<PersonaData>>({
    data: null,
    status: "idle",
    error: null,
  });

  useEffect(() => {
    const fetchPersonaData = async () => {
      if (!conversationId) return;

      setPersonaData((prev) => ({
        ...prev,
        status: "loading",
        error: null,
      }));

      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/c53bad94-b6f5-413b-b09b-7dd553f3fd2e",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            `Server responded with status: ${response.status} - ${
              errorText || "No error details"
            }`
          );
        }

        const responseText = await response.text();

        if (!responseText.trim()) {
          setPersonaData({
            data: null,
            status: "succeeded",
            error: "No data available for this conversation",
          });
          return;
        }

        let responseData;
        try {
          responseData = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Failed to parse persona data:", parseError);
          throw new Error(`Invalid data format received from server`);
        }

        if (!Array.isArray(responseData) || responseData.length === 0) {
          setPersonaData({
            data: null,
            status: "succeeded",
            error: "No persona data available for this conversation",
          });
        } else {
          setPersonaData({
            data: responseData[0],
            status: "succeeded",
            error: null,
          });
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? `Failed to load persona data: ${err.message}`
            : "An unknown error occurred while loading persona data";

        console.error(errorMessage, err);
        setPersonaData({
          data: null,
          status: "failed",
          error: errorMessage,
        });
      }
    };

    fetchPersonaData();
  }, [conversationId]);

  const { data, status, error } = personaData;
  // Prepare chart data from server response
  const chartData = React.useMemo(() => {
    if (!data?.matchedTraits) return defaultTraits;

    const traits = extractTraits(data.matchedTraits);
    return traits.length > 0 ? traits : defaultTraits;
  }, [data]);

  if (error) {
    return (
      <Card className="w-full  bg-transparent border-none">
        <CardHeader>
          <CardTitle className="text-white">Persona Analysis</CardTitle>
        </CardHeader>
        <CardContent className=" flex items-center justify-center ">
          <div className="text-center text-red-500">
            <p className="font-medium">Error loading persona data</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (status === "loading") {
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
          3.3 – Persona Mapping
        </CardTitle>
        {personaData.status === 'succeeded' && personaData.data && (
          <Dialog>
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
              {/* Header */}
              <div className="flex-shrink-0">
               <DialogHeader className="px-6 pt-6 pb-4 border-b border-white/10">
                 <DialogTitle className="text-white text-lg font-semibold">
                   3.3 – Persona Mapping
                 </DialogTitle>
               </DialogHeader>
             </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4 text-white [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
                {/* Intro */}
                <div className="mb-6">
                  <h3 className="flex items-center gap-2 font-medium text-white mb-3">
                    <span className="text-xl">📑</span> Chart Insight
                  </h3>
                  <p className="text-sm leading-relaxed text-white">
                    Below are the AI-generated insights based on session data:
                  </p>
                </div>

                {/* Matched Traits */}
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

              {/* Footer */}
              <div className="flex-shrink-0 px-6 py-4 border-t border-white/10 flex justify-end">
                <DialogClose asChild>
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
                  >
                    Close
                  </Button>
                </DialogClose>
              </div>

              {/* Close button is already included in the DialogContent component */}
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData}>
          <PolarGrid stroke="#374151" gridType="circle" />
          <PolarAngleAxis dataKey="subject" tick={renderPolarAngleAxisTick} />
          <PolarRadiusAxis
            angle={60}
            domain={[0, 100]}
            tick={renderPolarRadiusAxisTick}
            axisLine={{ stroke: "#374151" }}
          />
          <Radar
            name="Score"
            dataKey="score"
            stroke="#3B82F6"
            fill="#3B82F6"
            fillOpacity={0.3}
            strokeWidth={2}
            dot={{
              fill: "#3B82F6",
              stroke: "#fff",
              strokeWidth: 1,
              r: 4,
            }}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
      </div>

    </div>
  );
}
