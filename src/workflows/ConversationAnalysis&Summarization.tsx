import { ConversationSelectionModal } from "@/components/conversation-analysis/conversationSelectionModal";
import SessionsTable from "@/components/conversation/SessionsTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import PageBreadcrumb from "@/components/ui/page-breadcrumb";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import MobileSessionsList from "@/components/conversation/MobileSessionsList";
import { useSessions } from "@/hooks/useSessions";
import { format, isAfter, isBefore, parse } from "date-fns";
import { Calendar, ChevronDown, Filter, X } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import type { RangeKeyDict } from "react-date-range";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import dateRangePickerStyles from "./DateRangePicker.module.css";
import BackToDashboardButton from "@/components/BackToDashboardButton";
import { useTranslation } from "react-i18next";
import type { Session } from "@/hooks/useSessions";

const statusOptions = ["All", "Completed", "In progress"] as const;
type StatusFilter = (typeof statusOptions)[number];

const durationOptions = [
  { label: "All", min: 0, max: Infinity },
  { label: "< 1 min", min: 0, max: 60 },
  { label: "1-5 min", min: 60, max: 300 },
  { label: "5-15 min", min: 300, max: 900 },
  { label: "> 15 min", min: 900, max: Infinity },
] as const;
type DurationFilter = (typeof durationOptions)[number]["label"];

export default function ConversationAnalysisAndSummary() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedConversationIdForModal, setSelectedConversationIdForModal] =
    useState<string | null>(null);
  const { data, isLoading, error } = useSessions();
  const sessions = useMemo<Session[]>(
    () => (Array.isArray(data) ? (data as Session[]) : []),
    [data]
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [dateRange, setDateRange] = useState([
    {
      startDate: undefined as Date | undefined,
      endDate: undefined as Date | undefined,
      key: "selection",
    },
  ]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [durationFilter, setDurationFilter] = useState<DurationFilter>("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const itemsPerPage = 10;

  // Filter sessions based on current filters and search query
  const filteredSessions = useMemo(() => {
    const searchLower = searchQuery.toLowerCase();
    return sessions.filter((session) => {
      // Filter by search query
      if (searchQuery) {
        const matchesSearch =
          session.displayName?.toLowerCase().includes(searchLower) ||
          session.email?.toLowerCase().includes(searchLower) ||
          session.summary.toLowerCase().includes(searchLower) ||
          session.status.toLowerCase().includes(searchLower) ||
          session.date.includes(searchQuery);

        if (!matchesSearch) return false;
      }
      // Filter by date range
      if (dateRange[0].startDate && dateRange[0].endDate) {
        const sessionDate = parse(session.date, "yyyy-MM-dd", new Date());
        if (
          !(
            isAfter(sessionDate, dateRange[0].startDate) &&
            isBefore(sessionDate, dateRange[0].endDate)
          )
        ) {
          return false;
        }
      } else if (dateRange[0].startDate) {
        const sessionDate = parse(session.date, "yyyy-MM-dd", new Date());
        if (!isSameDay(sessionDate, dateRange[0].startDate)) {
          return false;
        }
      }

      // Filter by status
      if (statusFilter !== "All" && session.status !== statusFilter) {
        return false;
      }

      // Filter by duration
      if (durationFilter !== "All") {
        const durationOption = durationOptions.find(
          (opt) => opt.label === durationFilter
        );
        if (durationOption) {
          const parts = session.duration.split(":").map(Number);
          const totalSeconds =
            parts.length === 3
              ? parts[0] * 3600 + parts[1] * 60 + parts[2]
              : parts.length === 2
              ? parts[0] * 60 + parts[1]
              : 0;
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
  }, [sessions, dateRange, statusFilter, durationFilter, searchQuery]);

  // Calculate total pages based on filtered results
  // total pages computed in SessionsTable for desktop; mobile uses sessions.length

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [dateRange, statusFilter, durationFilter]);

  // Clear date range filter
  const clearDateRange = () => {
    setDateRange([
      {
        startDate: undefined,
        endDate: undefined,
        key: "selection",
      },
    ]);
  };

  // Current items to display
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSessions.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredSessions, currentPage, itemsPerPage]);

  // Helper function to check if two dates are the same day
  function isSameDay(date1: Date, date2: Date): boolean {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  }

  // Clear all filters
  const clearFilters = () => {
    clearDateRange();
    setStatusFilter("All");
    setDurationFilter("All");
    setSearchQuery("");
  };

  // Check if any filter is active
  const isAnyFilterActive =
    dateRange[0].startDate ||
    statusFilter !== "All" ||
    durationFilter !== "All" ||
    searchQuery !== "";

  // Data fetching moved to React Query (useSessions)

  const handleRowClick = (conversationId: string) => {
    setSelectedConversationIdForModal(conversationId);
    setIsModalOpen(true);
  };

  // Mobile scroll prevention
  React.useEffect(() => {
    if (window.innerWidth < 768) {
      // md breakpoint
      document.body.style.overflowX = "auto";
      return () => {
        document.body.style.overflow = "auto";
      };
    }
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-500">
        <BackToDashboardButton className="mb-2" />
        <p>{t("admin.xtm.errorLoading")} {error.message}</p>
      </div>
    );
  }

  // selected session derived when needed

  const renderDesktopView = () => (
    <div className="hidden md:block">
      <div className="flex flex-col space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <CardTitle className="text-white text-xl sm:text-2xl font-bold">
            {t("workflows.conversationAnalysis.title")}
          </CardTitle>

          <div className="flex items-center space-x-3">
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center px-3 py-2 bg-white/5 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors text-sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  {dateRange[0].startDate && dateRange[0].endDate
                    ? `${format(
                        dateRange[0].startDate,
                        "MMM d, yyyy"
                      )} - ${format(dateRange[0].endDate, "MMM d, yyyy")}`
                    : dateRange[0].startDate
                    ? format(dateRange[0].startDate, "MMM d, yyyy")
                    : t("admin.xtm.date")}
                  <ChevronDown className="ml-2 h-4 w-4 text-gray-900" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 border-gray-600 overflow-visible">
                <div className={dateRangePickerStyles.dateRangePicker}>
                  <DateRangePicker
                    onChange={(item: RangeKeyDict) =>
                      setDateRange([
                        {
                          startDate: item.selection.startDate,
                          endDate: item.selection.endDate,
                          key: "selection",
                        },
                      ])
                    }
                    showPreview={true}
                    moveRangeOnFirstSelection={false}
                    months={2}
                    direction="horizontal"
                    rangeColors={["#3b82f6"]}
                    showDateDisplay={false}
                    showMonthAndYearPickers={true}
                    editableDateInputs={true}
                    ranges={[
                      {
                        startDate: dateRange[0].startDate,
                        endDate: dateRange[0].endDate,
                        key: "selection",
                      },
                    ]}
                    ariaLabels={{
                      dateInput: {
                        selection1: {
                          startDate: "start date input of selection 1",
                          endDate: "end date input of selection 1",
                        },
                        selection2: {
                          startDate: "start date input of selection 2",
                          endDate: "end date input of selection 2",
                        },
                      },
                      monthPicker: "month picker",
                      yearPicker: "year picker",
                      prevButton: "previous month button",
                      nextButton: "next month button",
                    }}
                  />
                </div>
              </PopoverContent>
            </Popover>

            {(dateRange[0].startDate || dateRange[0].endDate) && (
              <button
                onClick={clearDateRange}
                className="text-xs text-red-400 hover:text-red-300"
              >
                {t("admin.xtm.clearDates")}
              </button>
            )}

            {/* Filter Button */}
            <DropdownMenu onOpenChange={setIsFilterOpen}>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center px-4 py-2 bg-white/5 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors">
                  <Filter className="mr-2 h-4 w-4" />
                  {t("admin.xtm.filter")}
                  {isAnyFilterActive && (
                    <span className="ml-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {
                        [
                          statusFilter !== "All",
                          durationFilter !== "All",
                        ].filter(Boolean).length
                      }
                    </span>
                  )}
                  <ChevronDown
                    className={`ml-2 h-4 w-4 transition-transform ${
                      isFilterOpen ? "transform rotate-180" : ""
                    }`}
                  />
                </button>
              </DropdownMenuTrigger>

              {/* ✅ Date Range picker stays inside filter menu */}
              <DropdownMenuContent className="w-72 p-4 backdrop-blur-md bg-white/10 border border-white/10 text-white">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{t("admin.xtm.filters")}</span>
                    {isAnyFilterActive && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          clearFilters();
                        }}
                        className="text-xs text-blue-400 hover:text-blue-300"
                      >
                        {t("admin.xtm.clearAll")}
                      </button>
                    )}
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      {t("admin.xtm.status")}
                    </label>
                    <div className="space-y-2">
                      {statusOptions.map((status) => (
                        <label
                          key={status}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            checked={statusFilter === status}
                            onChange={() => setStatusFilter(status)}
                            className="h-4 w-4 text-blue-600 border-gray-600 focus:ring-blue-500 bg-gray-700"
                          />
                          <span className="text-sm">
                            {status === "All"
                              ? t("admin.xtm.statusOptions.all")
                              : status === "Completed"
                              ? t("admin.xtm.statusOptions.completed")
                              : t("admin.xtm.statusOptions.inProgress")}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      {t("admin.xtm.duration")}
                    </label>
                    <div className="space-y-2">
                      {durationOptions.map((option) => (
                        <label
                          key={option.label}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            checked={durationFilter === option.label}
                            onChange={() => setDurationFilter(option.label)}
                            className="h-4 w-4 text-blue-600 border-gray-600 focus:ring-blue-500 bg-gray-700"
                          />
                          <span className="text-sm">
                            {option.label === "All"
                              ? t("admin.xtm.durationOptions.all")
                              : option.label === "< 1 min"
                              ? t("admin.xtm.durationOptions.lt1")
                              : option.label === "1-5 min"
                              ? t("admin.xtm.durationOptions.m1_5")
                              : option.label === "5-15 min"
                              ? t("admin.xtm.durationOptions.m5_15")
                              : t("admin.xtm.durationOptions.gt15")}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("admin.xtm.searchPlaceholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-md text-white placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <svg
                  className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 text-white">
        <CardContent className="p-0">
          <SessionsTable
            items={currentItems}
            totalItems={filteredSessions.length}
            page={currentPage}
            pageSize={itemsPerPage}
            onPageChange={setCurrentPage}
            onOpen={handleRowClick}
          />
        </CardContent>
      </Card>
    </div>
  );

  const renderMobileView = () => {
    const currentSessions = filteredSessions.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );

    return (
      <div className="md:hidden flex flex-col flex-1 overflow-hidden">
        <div className="px-4 pt-4">
          <div className="flex justify-between items-center mb-4">
            <CardTitle className="text-white text-xl font-bold">
              {t("workflows.conversationAnalysis.title")}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4 text-gray-900" /> {/* 👈 dark icon */}
              {isAnyFilterActive && (
                <span className="w-5 h-5 rounded-full bg-blue-600 text-gray-900 text-xs flex items-center justify-center">
                  {
                    [
                      statusFilter !== "All",
                      durationFilter !== "All",
                      dateRange[0].startDate,
                      searchQuery !== "",
                    ].filter(Boolean).length
                  }
                </span>
              )}
            </Button>
          </div>

          {/* Mobile Search Bar */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder={t("admin.xtm.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-md text-white placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            <svg
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
        {/* Mobile Filter Panel */}
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-gray-900/80 flex justify-end">
            <div className="w-4/5 max-w-sm bg-gray-800 h-full overflow-y-auto">
              <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                <h3 className="text-lg font-medium text-white">{t("admin.xtm.filters")}</h3>
                <div className="flex items-center space-x-2">
                  {isAnyFilterActive && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-blue-400 hover:text-blue-300"
                    >
                      {t("admin.xtm.clearAll")}
                    </button>
                  )}
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-6">
                {/* Date Range Picker */}

                {/* Status Filter */}
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-2">
                    {t("admin.xtm.status")}
                  </h4>
                  <div className="space-y-2">
                    {statusOptions.map((status) => (
                      <label
                        key={status}
                        className="flex items-center space-x-2"
                      >
                        <input
                          type="radio"
                          checked={statusFilter === status}
                          onChange={() => setStatusFilter(status)}
                          className="h-4 w-4 border-gray-600 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-300">
                          {status === "All"
                            ? t("admin.xtm.statusOptions.all")
                            : status === "Completed"
                            ? t("admin.xtm.statusOptions.completed")
                            : t("admin.xtm.statusOptions.inProgress")}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Duration Filter */}
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-2">
                    {t("admin.xtm.duration")}
                  </h4>
                  <div className="space-y-2">
                    {durationOptions.map((option) => (
                      <label
                        key={option.label}
                        className="flex items-center space-x-2"
                      >
                        <input
                          type="radio"
                          checked={durationFilter === option.label}
                          onChange={() =>
                            setDurationFilter(option.label as DurationFilter)
                          }
                          className="h-4 w-4 border-gray-600 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-300">
                          {option.label === "All"
                            ? t("admin.xtm.durationOptions.all")
                            : option.label === "< 1 min"
                            ? t("admin.xtm.durationOptions.lt1")
                            : option.label === "1-5 min"
                            ? t("admin.xtm.durationOptions.m1_5")
                            : option.label === "5-15 min"
                            ? t("admin.xtm.durationOptions.m5_15")
                            : t("admin.xtm.durationOptions.gt15")}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-700">
                <Button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full"
                >
                  {t("admin.xtm.applyFilters")}
                </Button>
              </div>
            </div>
          </div>
        )}

        <MobileSessionsList
          items={currentSessions}
          totalItems={filteredSessions.length}
          page={currentPage}
          pageSize={itemsPerPage}
          onPageChange={setCurrentPage}
          onOpen={handleRowClick}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full overflow-hidden">
      <div className="container mx-auto max-w-6xl p-4 h-full flex flex-col space-y-6">
        <PageBreadcrumb
          pageName={t("workflows.conversationAnalysis.title")}
          pageHref="/workflows/conversation-analysis"
          sessionLabel={t("admin.xtm.sessionLabel")}
        />
        {renderDesktopView()}
        {renderMobileView()}

        {/* Modal */}
        {selectedConversationIdForModal && (
          <ConversationSelectionModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            conversationId={selectedConversationIdForModal}
          />
        )}
      </div>
    </div>
  );
}
