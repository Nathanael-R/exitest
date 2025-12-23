import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Session } from "@/hooks/useSessions";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { useAuthStore } from "@/lib/authStore";
import dayjs from "dayjs";
import timezonePlugin from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Loader,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent } from "../ui/dialog";
import { useQueries } from "@tanstack/react-query";
import { checkSessionStatus } from "@/api/conversation";
import type { SessionStatusResponse } from "@/api/types";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

const formatSessionDateTime = (session: Session, timezone?: string | null) => {
  if (session.startedAt) {
    const parsed = dayjs(session.startedAt);
    if (parsed.isValid()) {
      const preferredTimezone =
        timezone && timezone.trim() ? timezone : dayjs.tz.guess();

      try {
        const converted = parsed.tz(preferredTimezone);
        return {
          date: converted.format("YYYY-MM-DD"),
          time: converted.format("HH:mm"),
        };
      } catch (error) {
        console.warn("Failed to convert session time to timezone", {
          error,
          timezone: preferredTimezone,
        });
        return {
          date: parsed.format("YYYY-MM-DD"),
          time: parsed.format("HH:mm"),
        };
      }
    }
  }

  return {
    date: session.date,
    time: session.time,
  };
};

export type ColumnKey =
  | "session"
  | "summary"
  | "duration"
  | "status"
  | "date"
  | "time"
  | "actions";

type Props = {
  items: Session[];
  totalItems: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onOpen: (conversationId: string) => void;
  columns?: ColumnKey[];
  action?: () => void;
};

const defaultColumns: ColumnKey[] = [
  "session",
  "summary",
  "duration",
  "status",
  "date",
  "time",
  "actions",
];

export const SessionsTable: React.FC<Props> = ({
  items,
  totalItems,
  page,
  pageSize,
  onPageChange,
  onOpen,
  action,
  columns = defaultColumns,
}) => {
  const { t } = useTranslation();
  const storedTimezone = useAuthStore((state) => state.timezone);
  const timezonePreference = useMemo(() => {
    if (storedTimezone && storedTimezone.trim()) {
      return storedTimezone;
    }
    try {
      return dayjs.tz.guess();
    } catch (error) {
      console.warn("Failed to guess timezone", error);
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
        return undefined;
      }
    }
  }, [storedTimezone]);
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const colVisible = Object.fromEntries(
    columns.map((c) => [c, true])
  ) as Record<ColumnKey, boolean>;
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const statusQueries = useQueries({
    queries: items.map((session) => ({
      queryKey: ["session-status", session.id] as const,
      queryFn: () => checkSessionStatus(session.id),
      staleTime: 15_000,
      refetchInterval: 5_000,
    })),
  });

  const statusMap = useMemo(() => {
    const map = new Map<string, SessionStatusResponse | undefined>();
    statusQueries.forEach((query, index) => {
      const id = items[index]?.id;
      if (!id) return;
      map.set(id, query.data as SessionStatusResponse | undefined);
    });
    return map;
  }, [items, statusQueries]);

  const { start } = useWalkthrough({
    steps: [
      {
        intro: "This table shows all your sessions with key details.",
        element: '[data-tour="table-header"]',
      },
      {
        intro: "Each row represents a session. Click to view more details.",
        element: '[data-tour="table-row-0"]',
      },
      {
        intro:
          "Click 'View Summary' for a quick overview or the arrow to see full analysis.",
        element: '[data-tour="table-actions"]',
      },
      {
        intro:
          "Use these controls to navigate through multiple pages of sessions.",
        element: '[data-tour="table-pagination"]',
      },
    ],
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenSessionsTableTour");
    if (!hasSeenTour && items.length > 0) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        start();
        localStorage.setItem("hasSeenSessionsTableTour", "true");
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [start, items.length]);

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader data-tour="table-header">
            <TableRow className="border-white/10 hover:bg-transparent">
              {colVisible.session && (
                <TableHead className="text-gray-400 p-3 sm:px-6 whitespace-nowrap">
                  {t("admin.xtm.sessionLabel", "Session")}
                </TableHead>
              )}
              {colVisible.summary && (
                <TableHead className="text-gray-400 p-3 sm:px-6 whitespace-nowrap">
                  {t("table.summary", "Summary")}
                </TableHead>
              )}
              {colVisible.duration && (
                <TableHead className="text-gray-400 p-3 sm:px-6 whitespace-nowrap">
                  {t("admin.xtm.duration", "Duration")}
                </TableHead>
              )}
              {colVisible.status && (
                <TableHead className="text-gray-400 p-3 sm:px-6 whitespace-nowrap">
                  {t("admin.xtm.status", "Status")}
                </TableHead>
              )}
              {colVisible.date && (
                <TableHead className="text-gray-400 p-3 sm:px-6 whitespace-nowrap">
                  {t("admin.xtm.date", "Date")}
                </TableHead>
              )}
              {colVisible.time && (
                <TableHead className="text-gray-400 p-3 sm:px-6 whitespace-nowrap">
                  {t("admin.xtm.time", "Time")}
                </TableHead>
              )}
              {colVisible.actions && (
                <TableHead className="text-gray-400 p-3 sm:px-6 w-10"></TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((session, idx) => {
              const { date: displayDate, time: displayTime } =
                formatSessionDateTime(session, timezonePreference);
              const statusInfo = statusMap.get(session.id);
              const isProcessing = statusInfo
                ? statusInfo.processed === false
                : session.status !== "Completed";
              const statusLabel = isProcessing
                ? t("workflows.sessionTable.processing", "Analyzing")
                : session.status;
              return (
                <TableRow
                  key={session.id}
                  className={`border-white/10 ${
                    isProcessing ? "bg-white/5" : "hover:bg-white/10"
                  }`}
                  data-tour={idx === 0 ? "table-row-0" : undefined}
                >
                  {colVisible.session && (
                    <TableCell className="px-3 py-4 sm:px-6 font-medium text-sm sm:text-base whitespace-nowrap">
                      {session.displayName || session.id}
                    </TableCell>
                  )}
                  {colVisible.summary && (
                    <TableCell className="px-3 py-4 sm:px-6 text-gray-300 text-sm">
                      {session.summary !== "No analysis available"
                        ? session.summary.substring(0, 100) + "..."
                        : t(
                            "workflows.sessionTable.noAnalysis",
                            "No analysis available"
                          )}
                    </TableCell>
                  )}
                  {colVisible.duration && (
                    <TableCell className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm">
                      {session.duration}
                    </TableCell>
                  )}
                  {colVisible.status && (
                    <TableCell className="px-3 py-4 sm:px-6 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={statusLabel} />
                        {isProcessing && (
                          <Loader className="animate-spin size-4" />
                        )}
                      </div>
                    </TableCell>
                  )}
                  {colVisible.date && (
                    <TableCell className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm">
                      <span>{displayDate}</span>
                    </TableCell>
                  )}
                  {colVisible.time && (
                    <TableCell className="sm:px-1 whitespace-nowrap text-sm">
                      {displayTime && (
                        <span className="ml-2 ">{displayTime}</span>
                      )}
                    </TableCell>
                  )}
                  {colVisible.actions && (
                    <TableCell
                      className="px-3 py-4 sm:px-6"
                      data-tour={idx === 0 ? "table-actions" : undefined}
                    >
                      <div className="flex items-center gap-2 justify-end">
                        <Button
                          variant="outline"
                          className="bg-transparent"
                          disabled={isProcessing}
                          onClick={() => {
                            setSelectedSession(session);
                          }}
                        >
                          {t("common.summary", "View Summary")}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpen(session.id);
                            if (action) {
                              action();
                            }
                          }}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <Dialog
        open={!!selectedSession}
        onOpenChange={(open) => !open && setSelectedSession(null)}
      >
        <DialogContent className="bg-black text-white">
          <p>{selectedSession?.summary}</p>
        </DialogContent>
      </Dialog>

      <div
        className="flex items-center justify-between px-4 py-3 border-t border-gray-700"
        data-tour="table-pagination"
      >
        <div className="flex-1 flex justify-between sm:hidden">
          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className={`relative inline-flex items-center px-4 py-2 border border-gray-700 text-sm font-medium rounded-md ${
              page === 1
                ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                : "bg-gray-900 text-white hover:bg-gray-800"
            }`}
          >
            {t("pagination.previous", "Previous")}
          </button>
          <button
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-700 text-sm font-medium rounded-md ${
              page === totalPages
                ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                : "bg-gray-900 text-white hover:bg-gray-800"
            }`}
          >
            {t("pagination.next", "Next")}
          </button>
        </div>
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-400">
              {t("pagination.showing", "Showing")}{" "}
              <span className="font-medium">
                {totalItems === 0 ? 0 : (page - 1) * pageSize + 1}
              </span>{" "}
              {t("pagination.to", "to")}
              <span className="font-medium">
                {" "}
                {Math.min(page * pageSize, totalItems)}
              </span>{" "}
              {t("pagination.of", "of")}
              <span className="font-medium"> {totalItems}</span>{" "}
              {totalItems === 1
                ? t("pagination.result", "result")
                : t("pagination.results", "results")}
            </p>
          </div>
          <div>
            <nav
              className="relative z-0 inline-flex rounded-md shadow-xs -space-x-px"
              aria-label="Pagination"
            >
              <button
                onClick={() => onPageChange(1)}
                disabled={page === 1}
                className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-700 text-sm font-medium ${
                  page === 1
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                }`}
              >
                <span className="sr-only">
                  {t("pagination.first", "First")}
                </span>
                <ChevronsLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                onClick={() => onPageChange(Math.max(1, page - 1))}
                disabled={page === 1}
                className={`relative inline-flex items-center px-2 py-2 border border-gray-700 text-sm font-medium ${
                  page === 1
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                }`}
              >
                <span className="sr-only">
                  {t("pagination.previous", "Previous")}
                </span>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => onPageChange(pageNum)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      page === pageNum
                        ? "z-10 bg-blue-600 border-blue-600 text-white"
                        : "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => onPageChange(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className={`relative inline-flex items-center px-2 py-2 border border-gray-700 text-sm font-medium ${
                  page === totalPages
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                }`}
              >
                <span className="sr-only">{t("pagination.next", "Next")}</span>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                onClick={() => onPageChange(totalPages)}
                disabled={page === totalPages}
                className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-700 text-sm font-medium ${
                  page === totalPages
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                }`}
              >
                <span className="sr-only">{t("pagination.last", "Last")}</span>
                <ChevronsRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionsTable;
