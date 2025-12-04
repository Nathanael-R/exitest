import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useStressAnxiety } from "@/data/hooks/useTherapy";
import { Loader, BookOpenText, RefreshCcw } from "lucide-react";
import { format as formatDate } from "date-fns";
import { t } from "i18next";
import { Button } from "../button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../accordion";
import { TherapyStateCard } from "./TherapyStateCard";

interface StressAnxietyChartProps {
  conversationId: string;
}

export function StressAnxietyChart({
  conversationId,
}: StressAnxietyChartProps) {
  const { data, isLoading, isError, error, refetch, isFetching, isRefetching } =
    useStressAnxiety(conversationId);
  const cardClassName =
    "rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 mb-6";
  const isRetrying = !isLoading && (isFetching || isRefetching);
  const errorMessage = error
    ? String((error as Error)?.message ?? "Unknown error")
    : undefined;

  const safeSessions = Array.isArray(data) ? data : [];
  const toRecord = (value: unknown): Record<string, unknown> | undefined =>
    typeof value === "object" && value !== null
      ? (value as Record<string, unknown>)
      : undefined;
  const primarySession = toRecord(safeSessions[0]);
  const analysisTimelineSource = primarySession?.analysisTimeline;
  const analysisTimeline = Array.isArray(analysisTimelineSource)
    ? (analysisTimelineSource as unknown[])
    : [];

  const getMetricValue = (item: Record<string, unknown>, keys: string[]) => {
    for (const key of keys) {
      if (!Object.prototype.hasOwnProperty.call(item, key)) continue;
      const raw = item[key];
      if (typeof raw === "number" && Number.isFinite(raw)) return raw;
      if (typeof raw === "string") {
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) {
          return parsed;
        }
      }
    }
    return undefined;
  };

  const formatTimestamp = (timestamp: string | number | undefined | null) => {
    if (timestamp === null || timestamp === undefined) {
      return { display: "", full: "" } as const;
    }

    const rawValue = String(timestamp).trim();
    if (!rawValue) {
      return { display: "", full: "" } as const;
    }

    const numericMatch = /^\d+$/.test(rawValue);
    if (numericMatch) {
      const numericValue = Number(rawValue);
      const milliseconds =
        rawValue.length >= 13 ? numericValue : numericValue * 1000;
      const date = new Date(milliseconds);
      if (!Number.isNaN(date.getTime())) {
        return {
          display: formatDate(date, "HH:mm"),
          full: formatDate(date, "PPP p"),
        } as const;
      }
    }

    const parts = rawValue.split(":");
    if (parts.length >= 2) {
      if (parts.length === 3) {
        return { display: `${parts[1]}:${parts[2]}`, full: rawValue } as const;
      }
      return { display: rawValue, full: rawValue } as const;
    }

    return { display: rawValue, full: rawValue } as const;
  };

  const parseTimeToSeconds = (timeStr: string): number => {
    const parts = timeStr.split(":").map(Number);
    if (parts.length === 3) {
      const [hours, minutes, seconds] = parts;
      return hours * 3600 + minutes * 60 + seconds;
    }
    if (parts.length === 2) {
      const [minutes, seconds] = parts;
      return minutes * 60 + seconds;
    }
    return 0;
  };

  const formatSecondsToTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${mins
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const rawChartData = analysisTimeline.map((item) => {
    const record = item as Record<string, unknown>;
    const rawTimestamp =
      typeof record.timestamp === "string" ||
      typeof record.timestamp === "number"
        ? record.timestamp
        : undefined;
    const timestampInfo = formatTimestamp(rawTimestamp);

    let seconds = 0;
    if (typeof rawTimestamp === "string" && rawTimestamp.includes(":")) {
      seconds = parseTimeToSeconds(rawTimestamp);
    } else {
      seconds = parseTimeToSeconds(timestampInfo.display);
    }

    return {
      time: timestampInfo.display,
      fullTime: timestampInfo.full || timestampInfo.display,
      seconds,
      stress: getMetricValue(record, ["stress", "estrés", "estres"]),
      anxiety: getMetricValue(record, ["anxiety", "ansiedad"]),
      defensive: getMetricValue(record, [
        "defensive_behaviour",
        "conducta_defensiva",
      ]),
    };
  });

  const aggregatedDataMap = new Map<
    number,
    {
      time: string;
      fullTime: string;
      seconds: number;
      stress: number | undefined;
      anxiety: number | undefined;
      defensive: number | undefined;
      count: number;
    }
  >();

  for (const point of rawChartData) {
    const existing = aggregatedDataMap.get(point.seconds);
    if (existing) {
      existing.stress =
        point.stress !== undefined
          ? Math.max(existing.stress ?? 0, point.stress)
          : existing.stress;
      existing.anxiety =
        point.anxiety !== undefined
          ? Math.max(existing.anxiety ?? 0, point.anxiety)
          : existing.anxiety;
      existing.defensive =
        point.defensive !== undefined
          ? Math.max(existing.defensive ?? 0, point.defensive)
          : existing.defensive;
      existing.count += 1;
    } else {
      aggregatedDataMap.set(point.seconds, {
        ...point,
        count: 1,
      });
    }
  }

  const chartData = Array.from(aggregatedDataMap.values())
    .sort((a, b) => a.seconds - b.seconds)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .map(({ count, ...rest }) => ({
      ...rest,
      stress: rest.stress ?? 0,
      anxiety: rest.anxiety ?? 0,
      defensive: rest.defensive ?? 0,
    }));

  const hasChartData = chartData.length > 0;

  const maxSeconds = hasChartData
    ? Math.max(...chartData.map((d) => d.seconds))
    : 0;

  let taperSeconds = maxSeconds;
  if (hasChartData) {
    const lastPoint = chartData[chartData.length - 1];
    const lastSeconds = lastPoint.seconds;

    taperSeconds = Math.ceil((lastSeconds + 10) / 15) * 15;

    const taperPoint = {
      time: formatSecondsToTime(taperSeconds),
      fullTime: formatSecondsToTime(taperSeconds),
      seconds: taperSeconds,
      stress: 0,
      anxiety: 0,
      defensive: 0,
    };

    chartData.push(taperPoint);
  }

  const ticks: number[] = [];
  const tickMax = hasChartData ? taperSeconds : 0;
  for (let i = 0; i <= tickMax; i += 30) {
    ticks.push(i);
  }

  const fallbackInsightText = t(
    "workflows.therapy.sections.first.insightBlock.noData",
    "No insight available."
  );
  const emptyStateMessage = t(
    "workflows.therapy.sections.first.emptyState",
    "No stress, anxiety, or defensive trends are available for this session yet."
  );

  const resolveInsightValue = (keys: string[]) => {
    if (!primarySession) return undefined;
    const record = primarySession;
    for (const key of keys) {
      const value = record[key];
      if (typeof value === "string" && value.trim().length > 0) {
        return value;
      }
    }
    return undefined;
  };

  const insightItems = [
    {
      key: "body_language",
      label: t("workflows.therapy.sections.first.insightBlock.bodyLanguage"),
      colorClass: "bg-yellow-300",
      value: resolveInsightValue([
        "body_language",
        "bodyLanguage",
        "lenguaje corporal",
        "Lenguaje corporal",
        "Lenguaje Corporal",
        "lenguaje_corporal",
        "lenguajeCorporal",
      ]),
    },
    {
      key: "posture",
      label: t("workflows.therapy.sections.first.insightBlock.posture"),
      colorClass: "bg-blue-500",
      value: resolveInsightValue(["posture", "postura", "postura_es"]),
    },
    {
      key: "presence",
      label: t("workflows.therapy.sections.first.insightBlock.presence"),
      colorClass: "bg-green-500",
      value: resolveInsightValue([
        "presence",
        "presencia",
        "opresencia",
        "o_presencia",
      ]),
    },
    {
      key: "wording",
      label: t("workflows.therapy.sections.first.insightBlock.wording"),
      colorClass: "bg-purple-500",
      value: resolveInsightValue(["wording", "palabras"]),
    },
  ];

  const titleText = `7.1 – ${t("workflows.therapy.sections.first.title")}`;
  const loadingMessage = t(
    "workflows.therapy.sections.first.loadingMessage",
    "Fetching the stress, anxiety, and defensive timeline."
  );
  const loadingDetails = t(
    "workflows.therapy.sections.first.loadingDetails",
    "This typically only takes a moment."
  );
  const errorMessageTitle = t(
    "workflows.therapy.sections.first.errorState.title",
    "We couldn't load this insight"
  );
  const errorDetails = t(
    "workflows.therapy.sections.first.errorState.details",
    "Something interrupted the stress and anxiety timeline. You can try again, or check back in a moment."
  );
  const errorFooter = t(
    "workflows.therapy.sections.first.error.support",
    "If this keeps happening, contact your coach or support team."
  );
  const retryLabel = isRetrying
    ? t("common.retrying", "Retrying...")
    : t("common.retry", "Try again");
  const refreshLabel = isRetrying
    ? t("common.refreshing", "Refreshing...")
    : t("common.refresh", "Refresh data");
  const actionIcon = isRetrying ? (
    <Loader className="h-4 w-4 animate-spin" aria-hidden="true" />
  ) : (
    <RefreshCcw className="h-4 w-4" aria-hidden="true" />
  );

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="loading"
        message={loadingMessage}
        details={loadingDetails}
      />
    );
  }

  if (isError) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="error"
        message={errorMessageTitle}
        details={
          <>
            <span>{errorDetails}</span>
            {errorMessage ? (
              <span className="mt-3 block rounded-md bg-red-950/30 px-3 py-2 text-xs text-red-100/80">
                {errorMessage}
              </span>
            ) : null}
          </>
        }
        actionLabel={retryLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
        footer={errorFooter}
      />
    );
  }

  if (!hasChartData) {
    return (
      <TherapyStateCard
        title={titleText}
        variant="empty"
        message={emptyStateMessage}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  return (
    <Card className={cardClassName}>
      <CardHeader className="space-y-3">
        <div className="flex justify-between gap-3 items-center flex-wrap">
          <CardTitle className="text-white text-lg md:text-xl">
            7.1 – {t("workflows.therapy.sections.first.title")}
          </CardTitle>
          <CardDescription>
            {t("admin.xtm.selection.sections.7.1.description")}
          </CardDescription>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                className="self-start bg-transparent text-white"
                variant="outline"
              >
                {t("student.moreInfo")}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#111827] border-white/10 text-white sm:max-w-2xl md:max-w-3xl">
              <DialogHeader>
                <DialogTitle className="text-white text-xl md:text-2xl">
                  7.1 – {t("workflows.therapy.sections.first.title")}
                </DialogTitle>
              </DialogHeader>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 md:p-6">
                <div className="flex items-center gap-2 text-white/90 mb-3 md:mb-4">
                  <BookOpenText className="w-4 h-4" />
                  <span className="font-medium">{t("table.insight")}</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-3">
                  {t("workflows.therapy.sections.info")}
                </p>
                <div className="space-y-3">
                  <div className="hidden md:block">
                    <ul className="space-y-2">
                      {insightItems.map(({ key, label, colorClass, value }) => (
                        <li
                          key={key}
                          className="text-white list-disc pl-6 md:pl-8 marker:text-white"
                        >
                          <p className="text-sm leading-relaxed text-gray-200">
                            <span className="font-semibold text-white align-middle">
                              {label}
                            </span>
                            <span
                              className={`mx-2 inline-block align-middle w-2 h-2 md:w-3 md:h-3 ${colorClass} rounded-full`}
                              aria-hidden="true"
                            ></span>
                            <span className="align-middle">
                              {": "}
                              {value ?? fallbackInsightText}
                            </span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:hidden space-y-2">
                    <Accordion
                      type="single"
                      collapsible
                      className="w-full space-y-2 text-white"
                    >
                      {insightItems.map(({ key, label, colorClass, value }) => (
                        <AccordionItem
                          key={key}
                          value={key}
                          className="border border-white/10 bg-white/5 text-white rounded-lg overflow-hidden"
                        >
                          <AccordionTrigger className="p-3 text-sm font-medium">
                            <span className="flex w-full items-center gap-3">
                              <span>{label}</span>
                              <span
                                className={`inline-block w-2 h-2 ${colorClass} rounded-full flex-shrink-0`}
                                aria-hidden="true"
                              ></span>
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="p-3 text-sm text-gray-200 leading-relaxed">
                            {value ?? fallbackInsightText}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mt-4 overflow-auto max-h-20">
                  {(typeof primarySession?.chart_insight === "string" &&
                  primarySession.chart_insight.trim().length > 0
                    ? (primarySession.chart_insight as string)
                    : undefined) ||
                    t(
                      "workflows.therapy.sections.first.insightFallback",
                      "No insights available for this session."
                    )}
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="flex flex-wrap gap-2 md:gap-4 md:text-sm">
          <span className="flex items-center text-white gap-1 md:gap-2">
            <div className="w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full"></div>
            <span>{t("workflows.therapy.sections.first.graph.stress")}</span>
          </span>
          <span className="flex items-center text-white gap-1 md:gap-2">
            <div className="w-2 h-2 md:w-3 md:h-3 bg-yellow-500 rounded-full"></div>
            <span>{t("workflows.therapy.sections.first.graph.anxiety")}</span>
          </span>
          <span className="flex items-center text-white gap-1 md:gap-2">
            <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full"></div>
            <span>{t("workflows.therapy.sections.first.graph.defensive")}</span>
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="h-64 min-w-[1000px] sm:min-w-[900px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 14, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="seconds"
                  type="number"
                  domain={[0, "dataMax"]}
                  ticks={ticks}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 10 }}
                  tickMargin={8}
                  minTickGap={0}
                  tickFormatter={formatSecondsToTime}
                />
                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 10 }}
                  label={{
                    value: "Intensity (%)",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#9CA3AF",
                    fontSize: 12,
                    textAnchor: "middle",
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(17, 24, 39, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "0.5rem",
                    fontSize: "12px",
                    padding: "8px 12px",
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  }}
                  labelStyle={{
                    color: "#E5E7EB",
                    fontWeight: 500,
                    marginBottom: "4px",
                  }}
                  labelFormatter={(label, payload) => {
                    if (!payload || payload.length === 0)
                      return formatSecondsToTime(label as number);
                    return `${t("xtm.time", "Time")}: ${formatSecondsToTime(
                      label as number
                    )}`;
                  }}
                  formatter={(value: number, name: string) => {
                    const formattedValue = `${Math.round(value)}%`;
                    return [formattedValue, name];
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="defensive"
                  name={t(
                    "workflows.therapy.sections.first.graph.defensive",
                    "Defensive"
                  )}
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.2}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
                <Area
                  type="monotone"
                  dataKey="anxiety"
                  name={t(
                    "workflows.therapy.sections.first.graph.anxiety",
                    "Anxiety"
                  )}
                  stroke="#eab308"
                  fill="#F1E15B33"
                  fillOpacity={0.2}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
                <Area
                  type="monotone"
                  dataKey="stress"
                  name={t(
                    "workflows.therapy.sections.first.graph.stress",
                    "Stress"
                  )}
                  stroke="#ef4444"
                  fill="#C9514C33"
                  fillOpacity={0.2}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
