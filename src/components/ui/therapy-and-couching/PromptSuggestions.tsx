import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable from "@/components/ui/info-table";
import { usePromptSuggestions } from "@/data/hooks/useTherapy";
import { Loader, RefreshCcw } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { TherapyStateCard } from "./TherapyStateCard";
import { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";

interface PromptSuggestionsProps {
  conversationId: string;
  persona?: ConversationPersona
}

export function PromptSuggestions({ conversationId, persona }: PromptSuggestionsProps) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    usePromptSuggestions(conversationId, persona);

  const parseTimestamp = (value: unknown): number => {
    if (value == null) {
      return Number.POSITIVE_INFINITY;
    }

    const raw = String(value).trim();
    if (!raw) {
      return Number.POSITIVE_INFINITY;
    }

    const hmsMatch = raw.match(/^(\d{1,2}):(\d{2}):(\d{2})$/);
    if (hmsMatch) {
      const [, hours, minutes, seconds] = hmsMatch;
      const totalSeconds = Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
      return totalSeconds * 1000;
    }

    const msMatch = raw.match(/^(\d{1,2}):(\d{2})$/);
    if (msMatch) {
      const [, minutes, seconds] = msMatch;
      const totalSeconds = Number(minutes) * 60 + Number(seconds);
      return totalSeconds * 1000;
    }

    const date = new Date(raw);
    if (!Number.isNaN(date.getTime())) {
      return date.getTime();
    }

    return Number.POSITIVE_INFINITY;
  };

  const suggestions = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) {
      return [];
    }

    const safeEntries = data.filter(
      (entry): entry is NonNullable<(typeof data)[number]> =>
        entry != null && typeof entry === "object"
    );

    return [...safeEntries].sort((a, b) => {
      const timeA = parseTimestamp((a as { timestamp?: unknown }).timestamp);
      const timeB = parseTimestamp((b as { timestamp?: unknown }).timestamp);

      if (timeA === timeB) {
        return 0;
      }

      return timeA - timeB;
    });
  }, [data]);
  const { t } = useTranslation();
  const titleText = `7.4 – ${t("workflows.therapy.sections.fifth.title")}`;
  const subtitleText = t(
    "workflows.therapy.sections.fifth.subtitle",
    "Suggested coaching prompts"
  );
  const isRetrying = !isLoading && isFetching;
  const actionIcon = isRetrying ? (
    <Loader className="h-4 w-4 animate-spin" aria-hidden="true" />
  ) : (
    <RefreshCcw className="h-4 w-4" aria-hidden="true" />
  );
  const retryLabel = isRetrying
    ? t("common.retrying", "Retrying...")
    : t("common.retry", "Try again");
  const refreshLabel = isRetrying
    ? t("common.refreshing", "Refreshing...")
    : t("common.refresh", "Refresh data");
  const errorMessage = error instanceof Error ? error.message : t("common.error");
  const rows = useMemo(() =>
    suggestions.map((s) => ({
      timestamp: (s as { timestamp?: unknown }).timestamp ?? "",
      persona_context: (s as { persona_context?: unknown }).persona_context ?? "",
      observed_signal: (s as { observed_signal?: unknown }).observed_signal ?? "",
      actionable_suggestion: (s as { actionable_suggestion?: unknown }).actionable_suggestion ?? "",
    })),
  [suggestions]);
  const formatTime = (timeString: string) => {
    if (/^\d{1,2}:\d{2}:\d{2}$/.test(timeString)) {
      return timeString;
    }

    if (/^\d{1,2}:\d{2}$/.test(timeString)) {
      return timeString;
    }

    try {
      const date = new Date(timeString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
      }
    } catch {
      console.warn("Could not parse time string:", timeString);
    }

    return timeString;
  };

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.fifth.loadingMessage",
          "Generating tailored coaching prompts."
        )}
        details={t(
          "workflows.therapy.sections.fifth.loadingDetails",
          "We’re reviewing the conversation to surface helpful follow-ups."
        )}
      />
    );
  }

  if (isError) {
    console.log("got an error", error)
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.fifth.errorTitle",
          "We couldn’t load the prompt suggestions"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.fifth.errorBody",
                "The suggestion engine paused unexpectedly. Try again to refresh."
              )}
            </span>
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
      />
    );
  }

  if (suggestions.length === 0) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.fifth.emptyState",
          "No prompt suggestions are available for this session yet."
        )}
        details={t(
          "workflows.therapy.sections.fifth.emptyAction",
          "Refresh once more context is available to see coaching prompts."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  return (
    <Card className="rounded-2xl backdrop-blur-md bg-white/10 border border-white/20">
      <CardHeader>
        <CardTitle className="text-white">
          7.4 – {t("workflows.therapy.sections.fifth.title")}
        </CardTitle>
        <CardDescription className="text-white/80">
          {t("workflows.therapy.sections.fifth.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-2xl">
          <InfoTable
            className="border-none bg-transparent"
            rowKey={(r, i) => i}
            columns={[
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.timestamp",
                  "Timestamp"
                ),
                accessor: "timestamp",
                render: (v: unknown) => formatTime(String(v ?? "")),
              },
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.persona",
                  "Persona"
                ),
                accessor: "persona_context",
                render: (v: unknown) => (
                  <span className="capitalize">{String(v ?? "")}</span>
                ),
              },
              
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.behavior",
                  "Behavior"
                ),
                accessor: "observed_signal",
                render: (v: unknown) => (
                  <span className="capitalize">{String(v ?? "")}</span>
                ),
              },
              {
                header: t(
                  "workflows.therapy.sections.fifth.table.prompt",
                  "Prompt"
                ),
                accessor: "actionable_suggestion",
                render: (v: unknown) => String(v ?? ""),
              },
            ]}
            data={rows}
          />
        </div>
      </CardContent>
    </Card>
  );
}
