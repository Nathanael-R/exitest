import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useAvatarReactions } from "@/data/hooks/useTherapy";
import { Card, CardContent, CardHeader, CardTitle } from "../card";
import { Loader, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TherapyStateCard } from "./TherapyStateCard";

export function AvatarReactionsTable({
  conversationId,
}: {
  conversationId: string;
}) {
  const {
    data = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAvatarReactions(conversationId);
  const { t } = useTranslation();
  const titleText = `7.4.1 – ${t("workflows.therapy.sections.fourth.title")}`;
  const subtitleText = t(
    "workflows.therapy.sections.fourth.subtitle",
    "Avatar reactions timeline"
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
  const columns: InfoTableColumn[] = [
    { header: t("workflows.therapy.sections.fourth.table.timestamp"), accessor: "timestamp" },
    { header: t("workflows.therapy.sections.fourth.table.trigger"), accessor: "trigger" },
    { header: t("workflows.therapy.sections.fourth.table.response"), accessor: "response" },
  ];

  if (isLoading) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="loading"
        message={t(
          "workflows.therapy.sections.fourth.loadingMessage",
          "Gathering avatar reaction cues."
        )}
        details={t(
          "workflows.therapy.sections.fourth.loadingDetails",
          "We’re pulling the key reaction triggers from this session."
        )}
      />
    );
  }
  if (isError) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="error"
        message={t(
          "workflows.therapy.sections.fourth.errorTitle",
          "We couldn’t load the avatar reactions"
        )}
        details={
          <>
            <span>
              {t(
                "workflows.therapy.sections.fourth.errorBody",
                "The reaction timeline hit a snag. Try again to reload the table."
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

  if (!data.length) {
    return (
      <TherapyStateCard
        title={titleText}
        subtitle={subtitleText}
        variant="empty"
        message={t(
          "workflows.therapy.sections.fourth.emptyState",
          "No avatar reactions were captured for this session."
        )}
        details={t(
          "workflows.therapy.sections.fourth.emptyAction",
          "Refresh or review another session to see reaction triggers."
        )}
        actionLabel={refreshLabel}
        actionIcon={actionIcon}
        disableAction={isRetrying}
        onAction={() => refetch()}
      />
    );
  }

  const rows = data.map((r) => ({ ...r } as Record<string, unknown>));
  return (
    <Card className="bg-white/5 border-brand-border">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white px-6 pt-6">
          7.4.1 – {t("workflows.therapy.sections.fourth.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <InfoTable columns={columns} data={rows} className="bg-white/5" />
      </CardContent>
    </Card>
  );
}
