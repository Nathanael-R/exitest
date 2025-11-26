import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import InfoTable, { type InfoTableColumn } from "@/components/ui/info-table";

import { useBodyLanguage } from "@/data/hooks/useTraining";
import { useTranslation } from "react-i18next";

export function BodyLanguageCoaching({
  conversationId,
}: {
  conversationId: string;
}) {
  const { data, isLoading, isError, error } = useBodyLanguage(conversationId);
  const result = useMemo(() => data?.result ?? [], [data]);
  const { t } = useTranslation();
  const formatTime = (timestamp: string) => {
    return timestamp;
  };

  const formatSeverity = (severity: string) => {
    return severity?.charAt(0).toUpperCase() + severity?.slice(1);
  };

  if (isLoading) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="flex items-center justify-center h-32">
          <div className="animate-pulse text-gray-400">
            Loading body language data...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-red-400">
          Error loading body language data:{" "}
          {String((error as Error)?.message || error)}
        </CardContent>
      </Card>
    );
  }

  if (!result.length) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-gray-400">
          No body language data available for this session.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden mb-6">
      <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
        <CardTitle className="text-white text-lg sm:text-xl">
          8.1 – {t("workflows.training.sections.8.1.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* Desktop Table View (InfoTable) */}
        <div className="hidden md:block p-4">
          {/**
           * Map incoming result into rows consumable by InfoTable.
           * InfoTable supports accessor strings or {title, description} pairs —
           * we'll show the gesture as the title and tip as the description.
           */}
          {(() => {
            const columns: InfoTableColumn<
              {
                timestamp: string;
                gesture: string;
                severity: string;
                tip: string;
              },
              "timestamp" | "gesture" | "severity" | "tip"
            >[] = [
              {
                header: t("workflows.training.sections.8.1.table.headers.timestamp"),
                accessor: "timestamp",
                className: "w-[15%]",
              },
              {
                header: t("workflows.training.sections.8.1.table.headers.gesture"),
                accessor: "gesture",
                className: "w-[20%]",
              },
              {
                header: t("workflows.training.sections.8.1.table.headers.severity"),
                accessor: "severity",
                className: "w-[15%]",
              },
              {
                header: t("workflows.training.sections.8.1.table.headers.tip"),
                accessor: "tip",
                className: "50%",
              },
            ];

            const rows = result.map((item) => ({
              timestamp: formatTime(item.timestamp),
              gesture: item.gesture.split("_").join(" "),
              severity: formatSeverity(item.severity),
              tip: item.tip,
            }));

            return (
              <InfoTable columns={columns} data={rows} className="bg-white/5" />
            );
          })()}
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden">
          {result.map((item, index) => (
            <div
              key={index}
              className="border-b border-white/10 p-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-gray-400 text-sm">
                  {formatTime(item.timestamp)}
                </span>
                <div>
                  <span className="text-gray-300">
                    {formatSeverity(item.severity)}
                  </span>
                </div>
              </div>

              <div className="mb-2">
                <h4 className="text-white font-medium text-base mb-1 capitalize">
                  {item.gesture.split("_").join(" ")}
                </h4>
                <p className="text-gray-300 text-sm">{item.tip}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
