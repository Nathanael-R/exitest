import BackToDashboardButton from "@/components/BackToDashboardButton";
import MobileSessionsList from "@/components/conversation/MobileSessionsList";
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
import {
  durationOptions,
  statusOptions,
  type DurationFilter,
  type SessionFiltersState,
  type StatusFilter,
  useSessionFilters,
} from "@/hooks/useSessionFilters";
import { useSessions, type Session } from "@/hooks/useSessions";
import { checkSessionStatus } from "@/api/conversation";
import { format } from "date-fns";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { Calendar, ChevronDown, Filter, HelpCircle, X } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { RangeKeyDict } from "react-date-range";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import dateRangePickerStyles from "../DateRangePicker.module.css";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import type { SessionStatusResponse } from "@/api/types";

type WorkflowBreadcrumb = {
  pageName: string;
  pageHref: string;
  sessionLabel?: string;
};

type WorkflowLabels = {
  datePlaceholder: string;
  clearDates: string;
  filter: string;
  filters: string;
  clearAll: string;
  status: string;
  statusOptions: Record<StatusFilter, string>;
  duration: string;
  durationOptions: Record<DurationFilter, string>;
  searchPlaceholder: string;
  applyFilters: string;
  mobileFiltersTitle: string;
  mobileStatusTitle: string;
  mobileDurationTitle: string;
  errorPrefix: string;
};

type WorkflowSessionsPageProps = {
  title: string;
  breadcrumb: WorkflowBreadcrumb;
  itemsPerPage?: number;
  mobileTitle?: string;
  labels?: Partial<WorkflowLabels> & {
    statusOptions?: Partial<Record<StatusFilter, string>>;
    durationOptions?: Partial<Record<DurationFilter, string>>;
  };
  headerActions?: React.ReactNode;
  description?: React.ReactNode;
  renderModal?: (options: {
    conversationId: string;
    isOpen: boolean;
    onClose: () => void;
  }) => React.ReactNode;
  onSessionOpen?: (conversationId: string) => void;
  emptyState?: React.ReactNode;
};

const buildDefaultLabels = (
  t: ReturnType<typeof useTranslation>["t"]
): WorkflowLabels => ({
  datePlaceholder: t("admin.xtm.date", "Date"),
  clearDates: t("admin.xtm.clearDates", "Clear dates"),
  filter: t("admin.xtm.filter", "Filter"),
  filters: t("admin.xtm.filters", "Filters"),
  clearAll: t("admin.xtm.clearAll", "Clear all"),
  status: t("admin.xtm.status", "Status"),
  statusOptions: {
    All: t("admin.xtm.statusOptions.all", "All"),
    Completed: t("admin.xtm.statusOptions.completed", "Completed"),
    "In progress": t("admin.xtm.statusOptions.inProgress", "In progress"),
  },
  duration: t("admin.xtm.duration", "Duration"),
  durationOptions: {
    All: t("admin.xtm.durationOptions.all", "All"),
    "< 1 min": t("admin.xtm.durationOptions.lt1", "< 1 min"),
    "1-5 min": t("admin.xtm.durationOptions.m1_5", "1-5 min"),
    "5-15 min": t("admin.xtm.durationOptions.m5_15", "5-15 min"),
    "> 15 min": t("admin.xtm.durationOptions.gt15", "> 15 min"),
  },
  searchPlaceholder: t("admin.xtm.searchPlaceholder", "Search"),
  applyFilters: t("admin.xtm.applyFilters", "Apply filters"),
  mobileFiltersTitle: t("admin.xtm.filters", "Filters"),
  mobileStatusTitle: t("admin.xtm.status", "Status"),
  mobileDurationTitle: t("admin.xtm.duration", "Duration"),
  errorPrefix: t("admin.xtm.errorLoading", "Error loading sessions:"),
});

const mergeLabels = (
  base: WorkflowLabels,
  overrides?: WorkflowSessionsPageProps["labels"]
): WorkflowLabels => ({
  ...base,
  ...overrides,
  statusOptions: {
    ...base.statusOptions,
    ...(overrides?.statusOptions ?? {}),
  },
  durationOptions: {
    ...base.durationOptions,
    ...(overrides?.durationOptions ?? {}),
  },
});

type FiltersController = ReturnType<typeof useSessionFilters>;

const mergeClassNames = (
  ...classes: Array<string | false | null | undefined>
) => classes.filter(Boolean).join(" ");

type SearchInputProps = {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onClear: () => void;
  wrapperClassName?: string;
  inputClassName?: string;
};

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  placeholder,
  onChange,
  onClear,
  wrapperClassName,
  inputClassName,
}) => (
  <div className={mergeClassNames("relative", wrapperClassName)}>
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={mergeClassNames(
        "w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-md text-white placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",
        inputClassName
      )}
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
    {value && (
      <button
        onClick={onClear}
        className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>
    )}
  </div>
);

type DateRangeSelectorProps = {
  dateRange: SessionFiltersState["dateRange"];
  setDateRange: (range: SessionFiltersState["dateRange"]) => void;
  formattedLabel: string | null;
  placeholder: string;
  hasSelection: boolean;
  onClear: () => void;
  clearLabel: string;
};

const DateRangeSelector: React.FC<DateRangeSelectorProps> = ({
  dateRange,
  setDateRange,
  formattedLabel,
  placeholder,
  hasSelection,
  onClear,
  clearLabel,
}) => (
  <div className="flex items-center space-x-2">
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center px-3 py-2 bg-white/5 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors text-sm">
          <Calendar className="mr-2 h-4 w-4" />
          {formattedLabel ?? placeholder}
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
            showPreview
            moveRangeOnFirstSelection={false}
            months={2}
            direction="horizontal"
            rangeColors={["#3b82f6"]}
            showDateDisplay={false}
            showMonthAndYearPickers
            editableDateInputs
            ranges={dateRange}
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
    {hasSelection && (
      <button
        onClick={onClear}
        className="text-xs text-red-400 hover:text-red-300"
      >
        {clearLabel}
      </button>
    )}
  </div>
);

type FilterDropdownProps = {
  labels: WorkflowLabels;
  filtersState: FiltersController;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  filterCount: number;
};

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  labels,
  filtersState,
  isOpen,
  onOpenChange,
  filterCount,
}) => (
  <DropdownMenu onOpenChange={onOpenChange}>
    <DropdownMenuTrigger asChild>
      <button className="flex items-center px-4 py-2 bg-white/5 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors">
        <Filter className="mr-2 h-4 w-4" />
        {labels.filter}
        {filterCount > 0 && (
          <span className="ml-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {filterCount}
          </span>
        )}
        <ChevronDown
          className={`ml-2 h-4 w-4 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-72 p-4 backdrop-blur-md bg-white/10 border border-white/10 text-white">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium">{labels.filters}</span>
          {filtersState.isAnyFilterActive && (
            <button
              onClick={(event) => {
                event.stopPropagation();
                filtersState.clearFilters();
              }}
              className="text-xs text-blue-400 hover:text-blue-300"
            >
              {labels.clearAll}
            </button>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            {labels.status}
          </label>
          <div className="space-y-2">
            {statusOptions.map((status) => (
              <label key={status} className="flex items-center space-x-2">
                <input
                  type="radio"
                  checked={filtersState.statusFilter === status}
                  onChange={() => filtersState.setStatusFilter(status)}
                  className="h-4 w-4 text-blue-600 border-gray-600 focus:ring-blue-500 bg-gray-700"
                />
                <span className="text-sm">
                  {labels.statusOptions[status] ?? status}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            {labels.duration}
          </label>
          <div className="space-y-2">
            {durationOptions.map((option) => (
              <label key={option.label} className="flex items-center space-x-2">
                <input
                  type="radio"
                  checked={filtersState.durationFilter === option.label}
                  onChange={() => filtersState.setDurationFilter(option.label)}
                  className="h-4 w-4 text-blue-600 border-gray-600 focus:ring-blue-500 bg-gray-700"
                />
                <span className="text-sm">
                  {labels.durationOptions[option.label] ?? option.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
);

type MobileFiltersSheetProps = {
  open: boolean;
  onClose: () => void;
  labels: WorkflowLabels;
  filtersState: FiltersController;
};

const MobileFiltersSheet: React.FC<MobileFiltersSheetProps> = ({
  open,
  onClose,
  labels,
  filtersState,
}) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-gray-900/80 flex justify-end">
      <div className="w-4/5 max-w-sm bg-gray-800 h-full overflow-y-auto">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-lg font-medium text-white">
            {labels.mobileFiltersTitle}
          </h3>
          <div className="flex items-center space-x-2">
            {filtersState.isAnyFilterActive && (
              <button
                onClick={filtersState.clearFilters}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                {labels.clearAll}
              </button>
            )}
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-2">
              {labels.mobileStatusTitle}
            </h4>
            <div className="space-y-2">
              {statusOptions.map((status) => (
                <label key={status} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    checked={filtersState.statusFilter === status}
                    onChange={() => filtersState.setStatusFilter(status)}
                    className="h-4 w-4 border-gray-600 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-300">
                    {labels.statusOptions[status] ?? status}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-2">
              {labels.mobileDurationTitle}
            </h4>
            <div className="space-y-2">
              {durationOptions.map((option) => (
                <label
                  key={option.label}
                  className="flex items-center space-x-2"
                >
                  <input
                    type="radio"
                    checked={filtersState.durationFilter === option.label}
                    onChange={() =>
                      filtersState.setDurationFilter(option.label)
                    }
                    className="h-4 w-4 border-gray-600 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-300">
                    {labels.durationOptions[option.label] ?? option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-700">
          <Button onClick={onClose} className="w-full">
            {labels.applyFilters}
          </Button>
        </div>
      </div>
    </div>
  );
};

const getSessions = (data: Session[] | undefined): Session[] =>
  Array.isArray(data) ? data : [];

const filterBadgeCount = (
  filtersState: Pick<SessionFiltersState, "statusFilter" | "durationFilter">
) =>
  [
    filtersState.statusFilter !== "All",
    filtersState.durationFilter !== "All",
  ].filter(Boolean).length;

const mobileBadgeCount = (
  filtersState: Pick<
    SessionFiltersState,
    "statusFilter" | "durationFilter" | "dateRange" | "searchQuery"
  >
) =>
  [
    filtersState.statusFilter !== "All",
    filtersState.durationFilter !== "All",
    Boolean(filtersState.dateRange[0]?.startDate),
    Boolean(filtersState.searchQuery),
  ].filter(Boolean).length;

const WorkflowSessionsPage: React.FC<WorkflowSessionsPageProps> = ({
  title,
  breadcrumb,
  itemsPerPage = 10,
  mobileTitle,
  labels,
  headerActions,
  description,
  renderModal,
  onSessionOpen,
  emptyState,
}) => {
  const { t } = useTranslation();
  const defaultLabels = React.useMemo(() => buildDefaultLabels(t), [t]);
  const mergedLabels = React.useMemo(
    () => mergeLabels(defaultLabels, labels),
    [defaultLabels, labels]
  );

  const { data, isLoading, error } = useSessions();
  const sessions = useMemo(() => getSessions(data), [data]);
  const filtersState = useSessionFilters(sessions, itemsPerPage);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sessionStatusMutation = useMutation<
    SessionStatusResponse,
    Error,
    string
  >({
    mutationFn: (conversationId) => checkSessionStatus(conversationId),
  });
  const filterCount = filterBadgeCount(filtersState);
  const mobileFilterCount = mobileBadgeCount(filtersState);
  const hasDateRangeSelection = Boolean(
    filtersState.dateRange[0]?.startDate || filtersState.dateRange[0]?.endDate
  );
  const formattedDateRange = React.useMemo(() => {
    const [range] = filtersState.dateRange;
    if (!range?.startDate) {
      return null;
    }

    if (range.endDate) {
      return `${format(range.startDate, "MMM d, yyyy")} - ${format(
        range.endDate,
        "MMM d, yyyy"
      )}`;
    }

    return format(range.startDate, "MMM d, yyyy");
  }, [filtersState.dateRange]);

  const handleSearchChange = (value: string) => {
    filtersState.setSearchQuery(value);
  };

  const handleSearchClear = () => {
    filtersState.setSearchQuery("");
  };

  const openMobileFilters = () => setIsMobileFilterOpen(true);
  const closeMobileFilters = () => setIsMobileFilterOpen(false);

  const { start } = useWalkthrough({
    steps: [
      {
        intro: t("workflows.intro.welcome"),
        element: '[data-tour="workflow-title"]',
      },
      {
        intro:
          t("workflows.intro.filter"),
        element: '[data-tour="workflow-filters"]',
      },
      {
        intro:
          t("workflows.intro.view"),
        element: '[data-tour="workflow-table"]',
      },
    ],
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenWorkflowSessionsTour");
    if (!hasSeenTour) {
      // Set flag before starting to prevent race conditions with other components
      localStorage.setItem("hasSeenWorkflowSessionsTour", "true");
      const timer = setTimeout(() => {
        start();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [start]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      const previousOverflow = document.body.style.overflowX;
      document.body.style.overflowX = "auto";
      return () => {
        document.body.style.overflowX = previousOverflow;
      };
    }
    return undefined;
  }, []);

  const handleSessionOpen = async (conversationId: string) => {
    try {
      const result = await sessionStatusMutation.mutateAsync(conversationId);
      if (!result.processed) {
        toast(
          result.status ||
            t(
              "workflows.sessionTable.notReady",
              "This session is not ready for viewing yet."
            )
        );
        return;
      }

      setSelectedConversationId(conversationId);
      onSessionOpen?.(conversationId);
      if (renderModal) {
        setIsModalOpen(true);
      }
    } catch (mutationError) {
      console.error("Failed to check session status", mutationError);
      toast.error(
        t(
          "workflows.sessionTable.statusError",
          "We couldn't check this session's status. Please try again."
        )
      );
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedConversationId(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-500">
        <BackToDashboardButton className="mb-2" />
        <p>
          {mergedLabels.errorPrefix} {error.message}
        </p>
      </div>
    );
  }

  const desktopView = (
    <div className="hidden lg:block">
      <div className="flex flex-col space-y-4 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <CardTitle
              className="text-white text-xl sm:text-2xl font-bold"
              data-tour="workflow-title"
            >
              {title}
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white/50 hover:text-white hover:bg-white/10 rounded-full"
              onClick={start}
              title="Start Tour"
            >
              <HelpCircle className="h-5 w-5" />
            </Button>
          </div>

          <div
            className="flex items-center space-x-3"
            data-tour="workflow-filters"
          >
            {headerActions}
            <DateRangeSelector
              dateRange={filtersState.dateRange}
              setDateRange={filtersState.setDateRange}
              formattedLabel={formattedDateRange}
              placeholder={mergedLabels.datePlaceholder}
              hasSelection={hasDateRangeSelection}
              onClear={filtersState.clearDateRange}
              clearLabel={mergedLabels.clearDates}
            />
            <FilterDropdown
              labels={mergedLabels}
              filtersState={filtersState}
              isOpen={isFilterOpen}
              onOpenChange={setIsFilterOpen}
              filterCount={filterCount}
            />
            <SearchInput
              value={filtersState.searchQuery}
              placeholder={mergedLabels.searchPlaceholder}
              onChange={handleSearchChange}
              onClear={handleSearchClear}
              wrapperClassName="relative flex-1 max-w-md"
            />
          </div>
        </div>
        {description}
      </div>

      <Card
        className="w-full backdrop-blur-md bg-white/5 border border-white/20 text-white"
        data-tour="workflow-table"
      >
        <CardContent className="p-0">
          {filtersState.totalItems === 0 && emptyState ? (
            emptyState
          ) : (
            <SessionsTable
              items={filtersState.currentItems}
              totalItems={filtersState.totalItems}
              page={filtersState.currentPage}
              pageSize={filtersState.itemsPerPage}
              onPageChange={filtersState.setCurrentPage}
              onOpen={handleSessionOpen}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );

  const mobileView = (() => {
    const currentSessions = filtersState.currentItems;

    return (
      <div className="lg:hidden flex flex-col flex-1 overflow-hidden">
        <div>
          <div className="flex justify-between items-center mb-4">
            <CardTitle className="text-white text-xl font-bold">
              {mobileTitle ?? title}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={openMobileFilters}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4 text-gray-900" />
              {mobileFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-blue-600 text-gray-900 text-xs flex items-center justify-center">
                  {mobileFilterCount}
                </span>
              )}
            </Button>
          </div>

          <SearchInput
            value={filtersState.searchQuery}
            placeholder={mergedLabels.searchPlaceholder}
            onChange={handleSearchChange}
            onClear={handleSearchClear}
            wrapperClassName="relative mb-4"
          />
        </div>

        <MobileFiltersSheet
          open={isMobileFilterOpen}
          onClose={closeMobileFilters}
          labels={mergedLabels}
          filtersState={filtersState}
        />

        <MobileSessionsList
          items={currentSessions}
          totalItems={filtersState.totalItems}
          page={filtersState.currentPage}
          pageSize={filtersState.itemsPerPage}
          onPageChange={filtersState.setCurrentPage}
          onOpen={handleSessionOpen}
        />
      </div>
    );
  })();

  return (
    <div className="min-h-screen w-full overflow-hidden">
      <div className="container mx-auto max-w-6xl p-4 h-full flex flex-col space-y-6">
        <PageBreadcrumb
          pageName={breadcrumb.pageName}
          pageHref={breadcrumb.pageHref}
          sessionLabel={breadcrumb.sessionLabel}
        />
        {desktopView}
        {mobileView}
      </div>
      {renderModal &&
        selectedConversationId &&
        renderModal({
          conversationId: selectedConversationId,
          isOpen: isModalOpen,
          onClose: closeModal,
        })}
    </div>
  );
};

export default WorkflowSessionsPage;
