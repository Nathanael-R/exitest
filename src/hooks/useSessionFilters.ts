import { useEffect, useMemo, useState } from "react";
import { isAfter, isBefore, isSameDay, parse } from "date-fns";
import type { Session } from "@/hooks/useSessions";

export const statusOptions = ["All", "Completed", "In progress"] as const;
export type StatusFilter = (typeof statusOptions)[number];

export const durationOptions = [
  { label: "All", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "< 1 min", min: 0, max: 60 },
  { label: "1-5 min", min: 60, max: 300 },
  { label: "5-15 min", min: 300, max: 900 },
  { label: "> 15 min", min: 900, max: Number.POSITIVE_INFINITY },
] as const;
export type DurationFilter = (typeof durationOptions)[number]["label"];

type DateRangeState = Array<{
  startDate: Date | undefined;
  endDate: Date | undefined;
  key: string;
}>;

const defaultDateRangeState: DateRangeState = [
  {
    startDate: undefined,
    endDate: undefined,
    key: "selection",
  },
];

const durationToSeconds = (duration: string): number => {
  if (!duration) return 0;
  const parts = duration.split(":").map((part) => Number.parseInt(part, 10));
  if (parts.some(Number.isNaN)) {
    return 0;
  }

  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;
    return hours * 3600 + minutes * 60 + seconds;
  }

  if (parts.length === 2) {
    const [minutes, seconds] = parts;
    return minutes * 60 + seconds;
  }

  return parts[0] ?? 0;
};

export type SessionFiltersState = {
  dateRange: DateRangeState;
  setDateRange: React.Dispatch<React.SetStateAction<DateRangeState>>;
  statusFilter: StatusFilter;
  setStatusFilter: React.Dispatch<React.SetStateAction<StatusFilter>>;
  durationFilter: DurationFilter;
  setDurationFilter: React.Dispatch<React.SetStateAction<DurationFilter>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  filteredSessions: Session[];
  currentItems: Session[];
  clearDateRange: () => void;
  clearFilters: () => void;
  isAnyFilterActive: boolean;
  itemsPerPage: number;
  totalItems: number;
};

export const useSessionFilters = (
  sessions: Session[],
  itemsPerPage = 10
): SessionFiltersState => {
  const [dateRange, setDateRange] = useState<DateRangeState>(defaultDateRangeState);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [durationFilter, setDurationFilter] = useState<DurationFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredSessions = useMemo(() => {
    const searchLower = searchQuery.trim().toLowerCase();

    return sessions.filter((session) => {
      if (searchLower) {
        const matchesSearch =
          session.displayName?.toLowerCase().includes(searchLower) ||
          session.email?.toLowerCase().includes(searchLower) ||
          session.summary.toLowerCase().includes(searchLower) ||
          session.status.toLowerCase().includes(searchLower) ||
          session.date.includes(searchQuery);

        if (!matchesSearch) {
          return false;
        }
      }

      if (dateRange[0]?.startDate && dateRange[0]?.endDate) {
        const sessionDate = parse(session.date, "yyyy-MM-dd", new Date());
        const withinRange =
          isAfter(sessionDate, dateRange[0].startDate) &&
          isBefore(sessionDate, dateRange[0].endDate);

        if (!withinRange) {
          return false;
        }
      } else if (dateRange[0]?.startDate) {
        const sessionDate = parse(session.date, "yyyy-MM-dd", new Date());
        if (!isSameDay(sessionDate, dateRange[0].startDate)) {
          return false;
        }
      }

      if (statusFilter !== "All" && session.status !== statusFilter) {
        return false;
      }

      if (durationFilter !== "All") {
        const durationOption = durationOptions.find(
          (option) => option.label === durationFilter
        );

        if (durationOption) {
          const totalSeconds = durationToSeconds(session.duration);
          if (
            totalSeconds < durationOption.min ||
            totalSeconds > durationOption.max
          ) {
            return false;
          }
        }
      }

      return true;
    });
  }, [sessions, searchQuery, dateRange, statusFilter, durationFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [dateRange, statusFilter, durationFilter]);

  const clearDateRange = () => {
    setDateRange(defaultDateRangeState);
  };

  const clearFilters = () => {
    clearDateRange();
    setStatusFilter("All");
    setDurationFilter("All");
    setSearchQuery("");
  };

  const isAnyFilterActive = Boolean(
    dateRange[0]?.startDate ||
      searchQuery ||
      statusFilter !== "All" ||
      durationFilter !== "All"
  );

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSessions.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredSessions, currentPage, itemsPerPage]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredSessions.length / itemsPerPage));
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [filteredSessions.length, itemsPerPage, currentPage]);

  return {
    dateRange,
    setDateRange,
    statusFilter,
    setStatusFilter,
    durationFilter,
    setDurationFilter,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    filteredSessions,
    currentItems,
    clearDateRange,
    clearFilters,
    isAnyFilterActive,
    itemsPerPage,
    totalItems: filteredSessions.length,
  };
};
