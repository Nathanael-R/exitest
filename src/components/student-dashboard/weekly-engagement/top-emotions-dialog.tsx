import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSessionsEmotions } from "@/data/hooks/student-dashboard/useSessionsEmotions";
import { useAuthStore } from "@/lib/authStore";
import { t } from "i18next";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts";

type PolarTickProps = {
  payload?: { value?: string | number };
  x?: number;
  y?: number;
  textAnchor?: "start" | "middle" | "end" | undefined;
};

function renderPolarAngleAxisTick(props: PolarTickProps) {
  const { payload, x, y, textAnchor } = props;
  return (
    <text x={x} y={y} textAnchor={textAnchor} fill="#fff" fontSize={16}>
      {payload?.value}
    </text>
  );
}

function renderPolarRadiusAxisTick(props: PolarTickProps) {
  const { payload, x, y, textAnchor } = props;
  return (
    <text x={x} y={y} textAnchor={textAnchor} fill="#9CA3AF" fontSize={12}>
      {payload?.value}
    </text>
  );
}

export default function TopEmotionsDialog() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const {
    query,
    windowSize,
    setWindowSize,
    sessions,
    highestPerSession,
    selectedIndex,
    setSelectedIndex,
    top3,
  } = useSessionsEmotions("S8Ojcpg4evh8xyLK26Q2uhXWktH2");
  const navigate = useNavigate();
  const hasData = (sessions?.length ?? 0) > 0;

  const sessionPairs = useMemo(() => {
    return sessions.map((s, i) => ({ s, hi: highestPerSession[i], i }));
  }, [sessions, highestPerSession]);

  const radarData = useMemo(() => {
    return top3.length
      ? top3
      : [
          { name: t("student.topEmotions.default.calm", "Calm"), value: 0 },
          { name: t("student.topEmotions.default.happy", "Happy"), value: 0 },
          {
            name: t("student.topEmotions.default.confused", "Confused"),
            value: 0,
          },
        ];
  }, [top3]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-white text-lg font-semibold">
          {t("student.topEmotions.title", "Top Emotions")}
        </h3>
        <div className="w-44">
          <Select
            value={String(windowSize)}
            onValueChange={(v) =>
              setWindowSize((v === "14" ? 14 : 7) as 7 | 14)
            }
          >
            <SelectTrigger className="h-8 bg-white/5 text-white border-white/10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-neutral-900 text-white border-white/10">
              <SelectItem value="7">
                {t("student.topEmotions.last7", "Last 7 sessions")}
              </SelectItem>
              <SelectItem value="14">
                {t("student.topEmotions.last14", "Last 14 sessions")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Timeline */}
      <div className="rounded-xl border border-white/10 bg-black/20 p-4">
        {query.isLoading || query.isFetching ? (
          <div className="flex items-center justify-center h-28">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
          </div>
        ) : !hasData ? (
          <div className="text-center text-white/60 py-8">
            {t("student.topEmotions.noData", "No sessions found")}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-white text-center">
              {t(
                "student.topEmotions.hover",
                "Hover over a session to see details"
              )}
            </p>
            <div className="relative">
              <div className="h-0.5 bg-white/20" />
              <div className="absolute inset-0 flex items-center justify-between">
                {sessionPairs.map(({ s, hi, i }) => {
                  const isActive = i === selectedIndex;
                  return (
                    <Tooltip key={s.conversationId}>
                      <TooltipTrigger asChild>
                        <div className="relative inline-flex items-center justify-center cursor-pointer">
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none select-none absolute -top-5 left-1/2 -translate-x-1/2 text-xs ${
                              isActive ? "text-green-400" : "text-white/80"
                            }`}
                          >
                            {i + 1}
                          </span>
                          <button
                            aria-label={`Session ${i + 1}`}
                            onClick={() => setSelectedIndex(i)}
                            className={`relative size-3 rounded-full transition-colors ${
                              isActive ? "bg-green-400" : "bg-white"
                            }`}
                          />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="bg-white/10 text-white border-white/20 backdrop-blur-md max-w-xs">
                        <div className="font-semibold mb-2 text-sm">
                          {Math.round(hi?.percentage ?? 0)}% {hi?.emotion}
                        </div>
                        <p className="text-sm text-white/80">
                          {s.analysis
                            ? s.analysis.length > 100
                              ? s.analysis.slice(0, 100) + "..."
                              : s.analysis
                            : t(
                                "student.topEmotions.noAnalysis",
                                "No analysis available"
                              )}
                        </p>
                        <Button
                          className="mt-3 border bg-white/10"
                          onClick={() =>
                            navigate(
                              `/student-dashboard/workflows/extended-truth-matrix/session/${s.conversationId}`
                            )
                          }
                        >
                          {t("student.viewSession", "View Session")}
                        </Button>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-between text-[11px] text-white/80">
              {sessionPairs.map(({ hi, i }) => (
                <div
                  key={`elab-${i}`}
                  className="w-20 capitalize text-center truncate"
                >
                  <p className="text-sm text-slate-400">
                    {hi?.emotion ? `${Math.round(hi.percentage)}%` : "-"}
                  </p>
                  <p className="text-sm">{hi?.emotion}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Card className="bg-transparent w-fit mx-auto border-white/20 pb-0">
        <p className="text-white text-center text-xl">
          {t("student.topEmotions.emotions", "Emotions experienced")}
        </p>
        <ChartContainer
          config={{ value: { label: "Confidence", color: "#3B82F6" } }}
          className="h-72 w-full capitalize"
        >
          <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid stroke="#ffffff" gridType="circle" />
            <PolarAngleAxis dataKey="name" tick={renderPolarAngleAxisTick} />
            <PolarRadiusAxis
              angle={60}
              domain={[0, 100]}
              tick={renderPolarRadiusAxisTick}
              axisLine={{ stroke: "#374151" }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Radar
              name="Confidence"
              dataKey="value"
              stroke="green"
              fill="green"
              fillOpacity={0.3}
              strokeWidth={2}
              dot={{ fill: "green", stroke: "#fff", strokeWidth: 1, r: 4 }}
            />
          </RadarChart>
        </ChartContainer>
        <div className="text-white backdrop-blur-2xl h-12 flex items-center justify-center">
          <p>
            {t(
              "student.topEmotions.data",
              "Data across the last {{count}} sessions",
              {
                count: windowSize,
              }
            )}
          </p>
        </div>
      </Card>
    </div>
  );
}
