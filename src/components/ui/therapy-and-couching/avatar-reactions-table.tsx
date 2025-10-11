import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";
import { useAvatarReactions } from "@/data/hooks/useTherapy";
import { Card, CardContent, CardHeader, CardTitle } from "../card";
import { Loader } from "lucide-react";
import { useTranslation } from "react-i18next";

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
  } = useAvatarReactions(conversationId);
  const { t } = useTranslation();
  const columns: InfoTableColumn[] = [
    { header: t("workflows.therapy.sections.fourth.table.timestamp"), accessor: "timestamp" },
    { header: t("workflows.therapy.sections.fourth.table.trigger"), accessor: "trigger" },
    { header: t("workflows.therapy.sections.fourth.table.response"), accessor: "response" },
  ];

  if (isLoading) {
    return (
      <div className="text-center py-4 text-gray-400">
        <Loader className="animate-spin" />
      </div>
    );
  }
  if (isError) {
    return (
      <div className="text-center py-4 text-red-400">
        {String((error as Error)?.message ?? "Failed to load reactions")}
      </div>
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
