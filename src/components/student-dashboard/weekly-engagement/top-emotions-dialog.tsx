import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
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
    setWindowSize,
    sessions,
    highestPerSession,
    selectedIndex,
    setSelectedIndex,
    top3,
    displayedSessionsCount,
    availableSessionsCount,
  } = useSessionsEmotions(userId);
  const navigate = useNavigate();
  const hasData = (sessions?.length ?? 0) > 0;
  const effectiveSessionCount = displayedSessionsCount;
  const filterLabel = effectiveSessionCount
    ? t("student.topEmotions.lastCount", "Last {{count}} sessions", {
        count: effectiveSessionCount,
      })
    : t("student.topEmotions.noSessionsOption", "No sessions available");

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

  // Generate session filter options (1 to 7, showing all available sessions up to max)
  const sessionFilterOptions = useMemo(() => {
    const totalSessions = availableSessionsCount ?? 0;
    if (totalSessions === 0) return [];
    
    // Show options from 1 up to the total sessions (max 7)
    const maxOption = Math.min(totalSessions, 7);
    
    const options = [];
    for (let i = 1; i <= maxOption; i++) {
      options.push(i);
    }
    return options;
  }, [availableSessionsCount]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-white text-lg font-semibold text-center sm:text-left">
          {t("student.topEmotions.title", "Top Emotions")}
        </h3>
        <div className="w-full sm:w-44 sm:self-end">
          <Select
            value={
              effectiveSessionCount ? String(effectiveSessionCount) : undefined
            }
            onValueChange={(v) => {
              const numericValue = Number.parseInt(v, 10);
              if (Number.isFinite(numericValue) && numericValue > 0) {
                setWindowSize(numericValue);
              }
            }}
            disabled={!effectiveSessionCount}
          >
            <SelectTrigger className="h-8 w-full bg-white/5 text-white border-white/10">
              <SelectValue placeholder={filterLabel} />
            </SelectTrigger>
            <SelectContent className="bg-neutral-900 text-white border-white/10">
              {sessionFilterOptions.length > 0 ? (
                sessionFilterOptions.map((count) => (
                  <SelectItem key={count} value={String(count)}>
                    {t("student.topEmotions.lastCount", "Last {{count}} sessions", {
                      count,
                    })}
                  </SelectItem>
                ))
              ) : (
                <SelectItem value="0" disabled>
                  {filterLabel}
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Timeline */}
      <ScrollArea  className="max-w-72 sm:max-w-full rounded-xl border border-white/10 bg-black/20 p-4 sm:px-7">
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
            <p className="text-white text-center sm:text-left">
              {t(
                "student.topEmotions.hover",
                "Hover over a session to see details"
              )}
            </p>
            <div className="space-y-3">
              <div className="p-2">
                <div className="relative h-5 min-w-[350px] sm:min-w-0">
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/20" />
                  <div className="absolute inset-0 flex justify-between">
                    {sessionPairs.map(({ s, hi, i }) => {
                      const isActive = i === selectedIndex;
                      return (
                        <Tooltip key={s.conversationId}>
                          <TooltipTrigger asChild>
                            <div className="relative flex items-center justify-center cursor-pointer">
                              <span
                                className={`absolute -top-4 text-xs ${
                                  isActive ? "text-green-400" : "text-white/80"
                                }`}
                              >
                                S_{i + 1}
                              </span>
                              <button
                                aria-label={`Session ${i + 1}`}
                                onClick={() => setSelectedIndex(i)}
                                className={`absolute top-1/2 -translate-y-1/2 size-3 rounded-full transition-colors ${
                                  isActive ? "bg-green-400" : "bg-white"
                                }`}
                              />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent
                            className="bg-white/10 text-white border-white/20 backdrop-blur-md max-w-xs"
                            align="start"
                          >
                            <div className="">
                              <p className="">Session {i + 1}</p>
                              <Separator className="my-3" />
                            </div>
                            <div className="font-semibold mb-2 text-sm">
                              {Math.round(hi?.percentage ?? 0)}% {hi?.emotion}
                            </div>
                            <p className="text-sm text-white/80">
                              {s.analysis
                                ? s.analysis.length > 500
                                  ? s.analysis.slice(0, 500) + "..."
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
              </div>
              <div className="flex min-w-[350px] sm:min-w-0 justify-between ">
                {sessionPairs.map(({ hi, i }) => (
                  <div
                    key={`elab-${i}`}
                    className="w-[100px] md:w-[50px] capitalize nth-last-of-type-2:text-end nth-last-of-type-1:text-end nth-last-of-type-3:text-center"
                  >
                    <p
                      className={`text-sm ${
                        hi && hi.emotion
                          ? Math.round(hi.percentage) >= 50
                            ? "text-green-400"
                            : "text-red-400"
                          : "text-slate-400"
                      }`}
                    >
                      {hi?.emotion ? `${Math.round(hi.percentage)}%` : "-"}
                    </p>
                    <p
                      className={`text-sm ${
                        hi && hi.emotion
                          ? Math.round(hi.percentage) >= 50
                            ? "text-green-400"
                            : "text-red-400"
                          : "text-white/80"
                      }`}
                    >
                      {hi?.emotion}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        <ScrollBar orientation="horizontal" />
      </ScrollArea >
      <ScrollArea className="h-[20vh] md:h-[40vh] max-h-[40vh] overflow-x-hidden pr-2 sm:pr-6">
        <Card className="bg-transparent w-full mx-auto overflow-hidden border-white/20 pb-0 sm:w-fit sm:overflow-visible">
          <CardHeader>
            <CardTitle className="text-white text-center sm:text-left">
              {t("student.topEmotions.emotions", "Emotions experienced")}
            </CardTitle>
            <p className="text-white/80 text-sm text-center sm:text-left">
              {t(
                "student.topEmotions.chartSubtitle",
                "Here, you'll find a range of 2-5 emotions experienced during the session."
              )}
            </p>
          </CardHeader>
          <ChartContainer
            config={{ value: { color: "#3B82F6" } }}
            className="h-56 w-full max-w-full overflow-hidden rounded-lg capitalize aspect-auto sm:h-64 sm:aspect-video"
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
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    hideLabel
                    hideIndicator
                    formatter={(value, _name, _item, _index, rawPayload) => {
                      const payload = (rawPayload ?? {}) as {
                        name?: string;
                        emotion?: string;
                      };
                      const emotion =
                        typeof payload.name === "string"
                          ? payload.name
                          : payload.emotion;
                      const numeric =
                        typeof value === "number"
                          ? value
                          : Number.parseFloat(value as string);
                      const percentage = Number.isFinite(numeric)
                        ? Math.round(numeric)
                        : 0;
                      return (
                        <div className="flex w-full items-center justify-between gap-4">
                          <span className="capitalize text-muted-foreground">
                            {emotion ||
                              t("student.topEmotions.unknown", "Emotion")}
                          </span>
                          <span className="font-semibold text-foreground">
                            {percentage}%
                          </span>
                        </div>
                      );
                    }}
                  />
                }
              />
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
          {/* <div className="text-white backdrop-blur-2xl h-12 flex items-center justify-center">
            <p>
              {t(
                "student.topEmotions.data",
                "Data across the last {{count}} sessions",
                {
                  count: sessionPairs.length,
                }
              )}
            </p>
          </div> */}
        </Card>
      </ScrollArea>
    </div>
  );
}
