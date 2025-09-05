import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbSeparator,
    BreadcrumbPage,
  } from "@/components/ui/breadcrumb";
  import { Button } from "@/components/ui/button";
  import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
  import { SectionSelectionModal as SectionModal } from "@/components/ui/observation/SectionSelectionModal";
  import { SidebarTrigger } from "@/components/ui/sidebar";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
  import { Separator } from "@radix-ui/react-separator";
  import {
    ChevronRight,
    Home,
    ChevronLeft,
    ChevronsLeft,
    ChevronsRight,
    ChevronRightIcon,
    Filter,
    X,
    Calendar,
    Clock,
    Check,
    ChevronDown,
    ArrowRight,
  } from "lucide-react";
  import { DateRangePicker } from "react-date-range";
  import "react-date-range/dist/styles.css";
  import "react-date-range/dist/theme/default.css";
  import React, { useState, useEffect, useMemo } from "react";
  import {
    format,
    parseISO,
    differenceInMinutes,
    differenceInSeconds,
    isAfter,
    isBefore,
    parse,
    isSameDay,
    addDays,
  } from "date-fns";
  import { cn } from "@/lib/utils";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
  import { Input } from "@/components/ui/input";
  import dateRangePickerStyles from "./DateRangePicker.module.css";
  
  // Simple Popover implementation
  const PopoverContext = React.createContext<{
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
  } | null>(null);
  
  interface PopoverProps {
    children: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
  }
  
  interface PopoverTriggerProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
    asChild?: boolean;
    onClick?: (e: React.MouseEvent) => void;
  }
  
  interface PopoverContentProps {
    children: React.ReactNode;
    className?: string;
    align?: "start" | "center" | "end";
    sideOffset?: number;
  }
  
  const Popover = ({ children, open, onOpenChange }: PopoverProps) => {
    const [isOpen, setIsOpen] = useState(open || false);
  
    useEffect(() => {
      if (open !== undefined) {
        setIsOpen(open);
      }
    }, [open]);
  
    const handleOpenChange = (newOpen: boolean) => {
      setIsOpen(newOpen);
      onOpenChange?.(newOpen);
    };
  
    return (
      <PopoverContext.Provider value={{ isOpen, setIsOpen: handleOpenChange }}>
        <div className="relative">{children}</div>
      </PopoverContext.Provider>
    );
  };
  
  const PopoverTrigger = ({
    children,
    className = "",
    asChild = false,
    ...props
  }: PopoverTriggerProps) => {
    const context = React.useContext(PopoverContext);
  
    if (!context) {
      throw new Error("PopoverTrigger must be used within a Popover");
    }
  
    const { isOpen, setIsOpen } = context;
  
    const handleClick = (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest('[role="dialog"]')) {
        return;
      }
      setIsOpen(!isOpen);
    };
  
    if (asChild && React.isValidElement(children)) {
      type ChildProps = {
        onClick?: (e: React.MouseEvent) => void;
        className?: string;
        [key: string]: any;
      };
  
      const childElement = children as React.ReactElement<ChildProps>;
      const childProps: ChildProps = {
        ...props,
        onClick: (e: React.MouseEvent) => {
          handleClick(e);
          if (typeof childElement.props.onClick === "function") {
            childElement.props.onClick(e);
          }
        },
        className: `${
          childElement.props.className || ""
        } ${className} cursor-pointer`.trim(),
        "aria-expanded": isOpen,
        "aria-haspopup": "dialog",
      };
  
      return React.cloneElement(childElement, childProps);
    }
  
    return (
      <button
        className={`${className} cursor-pointer`}
        onClick={handleClick}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        {...props}
      >
        {children}
      </button>
    );
  };
  
  const PopoverContent = ({
    children,
    className = "",
    align = "center",
    sideOffset = 4,
    ...props
  }: PopoverContentProps) => {
    const context = React.useContext(PopoverContext);
  
    if (!context) {
      throw new Error("PopoverContent must be used within a Popover");
    }
  
    const { isOpen } = context;
  
    if (!isOpen) return null;
  
    return (
      <div
        role="dialog"
        className={`absolute z-50 min-w-[200px] bg-gray-800 border border-gray-700 rounded-md shadow-lg p-1 ${className}`}
        style={{
          ...(align === "center" && {
            left: "50%",
            transform: "translateX(-50%)",
          }),
          ...(align === "start" && { left: 0 }),
          ...(align === "end" && { right: 0 }),
          marginTop: `${sideOffset}px`,
        }}
        {...props}
      >
        {children}
      </div>
    );
  };
  
  // Calendar component with proper TypeScript types
  interface CalendarProps {
    mode: "single" | "range" | "multiple";
    selected: Date | undefined;
    onSelect: (date: Date | undefined) => void;
    className?: string;
    classNames?: {
      day_selected?: string;
      day_today?: string;
    };
  }
  
  const CalendarComp = ({
    mode,
    selected,
    onSelect,
    className = "",
    classNames = {},
  }: CalendarProps) => {
    const [date, setDate] = useState<Date | undefined>(selected);
  
    useEffect(() => {
      setDate(selected);
    }, [selected]);
  
    return (
      <div className={`p-3 ${className}`}>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-400"
            >
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 31 }).map((_, i) => {
            const day = i + 1;
            const currentDate = new Date();
            currentDate.setDate(day);
  
            const isSelected = date && date.getDate() === day;
            const isToday = new Date().getDate() === day;
  
            return (
              <button
                key={day}
                onClick={() => {
                  const newDate = new Date();
                  newDate.setDate(day);
                  setDate(newDate);
                  onSelect(newDate);
                }}
                className={`h-8 w-8 flex items-center justify-center rounded-full text-sm
                  ${isSelected ? "bg-blue-600 text-white" : ""}
                  ${isToday && !isSelected ? "bg-gray-700" : ""}
                  hover:bg-gray-600`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };
  import { ConversationSelectionModal } from "@/components/ui/conversation-analysis/conversationSelectionModal";
  import { SaleObjectionSelectionModal } from "@/components/ui/Sales&Objection/SaleObjectionSelectionModal";
import { TrainingSectionModal } from "@/components/ui/TrainingAndLearning/TrainingSectionModal";
  
  interface Session {
    id: string;
    summary: string;
    duration: string;
    status: string;
    date: string;
    fullAnalysis: string;
    displayName: string;
    email: string;
  }
  
  interface ApiSession {
    conversationId: string;
    timeOfStart?: string;
    timeOfEnd?: string;
    hasConversationEnded?: boolean;
    displayName?: string;
    email?: string;
    analysis?: string;
  }
  
  // Status options for filtering
  const statusOptions = ["All", "Completed", "In progress"] as const;
  type StatusFilter = (typeof statusOptions)[number];
  
  // Duration options for filtering
  const durationOptions = [
    { label: "All", min: 0, max: Infinity },
    { label: "< 1 min", min: 0, max: 60 },
    { label: "1-5 min", min: 60, max: 300 },
    { label: "5-15 min", min: 300, max: 900 },
    { label: "> 15 min", min: 900, max: Infinity },
  ] as const;
  type DurationFilter = (typeof durationOptions)[number]["label"];
  
  export default function TrainingAndLearning() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSessionIdForModal, setSelectedSessionIdForModal] = useState<
      string | null
    >(null);
    const [sessions, setSessions] = useState<Session[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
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
            const [minutes, seconds] = session.duration.split(":").map(Number);
            const totalSeconds = minutes * 60 + seconds;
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
    const totalPages = Math.ceil(filteredSessions.length / itemsPerPage);
  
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
  
    useEffect(() => {
      const fetchSessions = async () => {
        try {
          const response = await fetch(
            "https://n8n-nzgas-u27047.vm.elestio.app/webhook/c2d9bbe6-cdad-480e-b846-8bdac4c8486b"
          );
          if (!response.ok) {
            throw new Error("Failed to fetch sessions");
          }
          const data = await response.json();
  
          const formattedSessions: Session[] = data.map((session: ApiSession) => {
            // Calculate duration in MM:SS format
            let duration = "00:00";
            if (session.timeOfStart && session.timeOfEnd) {
              const start = new Date(session.timeOfStart);
              const end = new Date(session.timeOfEnd);
              const minutes = differenceInMinutes(end, start);
              const seconds = differenceInSeconds(end, start) % 60;
              duration = `${minutes.toString().padStart(2, "0")}:${seconds
                .toString()
                .padStart(2, "0")}`;
            }
  
            // Format date as YYYY-MM-DD
            const date = session.timeOfStart
              ? format(parseISO(session.timeOfStart), "yyyy-MM-dd")
              : format(new Date(), "yyyy-MM-dd");
  
            // Get status based on hasConversationEnded
            const status = session.hasConversationEnded
              ? "Completed"
              : "In progress";
  
            // Create summary from analysis or use a default message
            let summary = "No analysis available";
            if (session.analysis) {
              // Take first 60 characters of analysis or the whole thing if shorter
              const maxLength = 60;
              summary =
                session.analysis.length > maxLength
                  ? `${session.analysis.substring(0, maxLength)}...`
                  : session.analysis;
            }
  
            return {
              id: session.conversationId,
              summary,
              duration,
              status,
              date,
              fullAnalysis: session.analysis || "",
              displayName: session.displayName || "Unknown User",
              email: session.email || "",
            };
          });
  
          setSessions(formattedSessions);
        } catch (err: any) {
          setError(err?.message || "An error occurred");
          console.error("Error fetching sessions:", err);
        } finally {
          setIsLoading(false);
        }
      };
  
      fetchSessions();
    }, []);
  
    const handleRowClick = (sessionId: string) => {
      setSelectedSessionIdForModal(sessionId);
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
        <div className="p-4 text-red-500">Error loading sessions: {error}</div>
      );
    }
  
    const selectedSession = selectedSessionIdForModal
      ? sessions.find((s: Session) => s.id === selectedSessionIdForModal)
      : undefined;
  
   const renderDesktopView = () => (
     <div className="hidden md:block">
       <div className="flex flex-col space-y-4 mb-6">
         <div className="flex justify-between items-center">
           <CardTitle className="text-white text-xl sm:text-2xl font-bold">
             Conversation Analysis and Summary 
           </CardTitle>
 
           <div className="flex items-center space-x-3">
             {/* Date Range Picker */}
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
                     : "Date"}
                   <ChevronDown className="ml-2 h-4 w-4 text-gray-900" />
                 </button>
               </PopoverTrigger>
               <PopoverContent className="w-auto p-0 border-gray-600 overflow-visible">
                 <div className={dateRangePickerStyles.dateRangePicker}>
                   <DateRangePicker
                     onChange={(item: any) => setDateRange([item.selection])}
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
                 Clear dates
               </button>
             )}
 
             {/* Filter Button */}
             <DropdownMenu onOpenChange={setIsFilterOpen}>
               <DropdownMenuTrigger asChild>
                 <button className="flex items-center px-4 py-2 bg-white/5 border border-white/20 rounded-md text-white hover:bg-white/10 transition-colors">
                   <Filter className="mr-2 h-4 w-4" />
                   Filter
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
                     <span className="font-medium">Filters</span>
                     {isAnyFilterActive && (
                       <button
                         onClick={(e) => {
                           e.stopPropagation();
                           clearFilters();
                         }}
                         className="text-xs text-blue-400 hover:text-blue-300"
                       >
                         Clear all
                       </button>
                     )}
                   </div>
 
                   {/* Status */}
                   <div>
                     <label className="block text-sm font-medium mb-1">
                       Status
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
                           <span className="text-sm">{status}</span>
                         </label>
                       ))}
                     </div>
                   </div>
 
                   {/* Duration */}
                   <div>
                     <label className="block text-sm font-medium mb-1">
                       Duration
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
                           <span className="text-sm">{option.label}</span>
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
                   placeholder="Search conversations..."
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
           <div className="overflow-x-auto">
             <Table>
               <TableHeader className="">
                 <TableRow className="border-white/10 hover:bg-transparent">
                   <TableHead className="text-gray-400 px-3 py-3 sm:px-6 whitespace-nowrap">
                     Session
                   </TableHead>
                   <TableHead className="text-gray-400 px-3 py-3 sm:px-6 whitespace-nowrap">
                     Summary
                   </TableHead>
                   <TableHead className="text-gray-400 px-3 py-3 sm:px-6 whitespace-nowrap">
                     Duration
                   </TableHead>
                   <TableHead className="text-gray-400 px-3 py-3 sm:px-6 whitespace-nowrap">
                     Status
                   </TableHead>
                   <TableHead className="text-gray-400 px-3 py-3 sm:px-6 whitespace-nowrap">
                     Date
                   </TableHead>
                   <TableHead className="text-gray-400 px-3 py-3 sm:px-6 w-10"></TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {currentItems.map((session, index) => (
                   <TableRow
                     key={session.id}
                     className="border-white/10 hover:bg-white/10 cursor-pointer transition-colors"
                   >
                     <TableCell className="px-3 py-4 sm:px-6 font-medium text-sm sm:text-base whitespace-nowrap">
                       {session.displayName || session.id}
                     </TableCell>
                     <TableCell className="px-3 py-4 sm:px-6 text-gray-300 text-sm">
                       {session.summary}
                     </TableCell>
                     <TableCell className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm">
                       {session.duration}
                     </TableCell>
                     <TableCell className="px-3 py-4 sm:px-6 whitespace-nowrap">
                       <span
                         className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                           session.status === "In progress"
                             ? "bg-orange-500/20 text-orange-400"
                             : "bg-green-500/20 text-green-400"
                         }`}
                       >
                         {session.status}
                       </span>
                     </TableCell>
                     <TableCell className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm">
                       {session.date}
                     </TableCell>
                     <TableCell
                       className="px-3 py-4 sm:px-6 text-right"
                       onClick={(e) => {
                         e.stopPropagation();
                         handleRowClick(session.id);
                       }}
                     >
                       <Button
                         variant="ghost"
                         size="icon"
                         className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10"
                       >
                         <ArrowRight className="w-4 h-4" />
                       </Button>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
 
             {/* Pagination */}
             <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700">
               <div className="flex-1 flex justify-between sm:hidden">
                 <button
                   onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                   disabled={currentPage === 1}
                   className={`relative inline-flex items-center px-4 py-2 border border-gray-700 text-sm font-medium rounded-md ${
                     currentPage === 1
                       ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                       : "bg-gray-900 text-white hover:bg-gray-800"
                   }`}
                 >
                   Previous
                 </button>
                 <button
                   onClick={() =>
                     setCurrentPage((p) => Math.min(totalPages, p + 1))
                   }
                   disabled={currentPage === totalPages}
                   className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-700 text-sm font-medium rounded-md ${
                     currentPage === totalPages
                       ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                       : "bg-gray-900 text-white hover:bg-gray-800"
                   }`}
                 >
                   Next
                 </button>
               </div>
               <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                 <div>
                   <p className="text-sm text-gray-400">
                     Showing{" "}
                     <span className="font-medium">
                       {filteredSessions.length === 0
                         ? 0
                         : (currentPage - 1) * itemsPerPage + 1}
                     </span>{" "}
                     to{" "}
                     <span className="font-medium">
                       {Math.min(
                         currentPage * itemsPerPage,
                         filteredSessions.length
                       )}
                     </span>{" "}
                     of{" "}
                     <span className="font-medium">
                       {filteredSessions.length}
                     </span>{" "}
                     {filteredSessions.length === 1 ? "result" : "results"}
                     {isAnyFilterActive &&
                       filteredSessions.length < sessions.length && (
                         <span className="ml-2 text-xs text-blue-400">
                           (filtered from {sessions.length})
                         </span>
                       )}
                   </p>
                 </div>
                 <div>
                   <nav
                     className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                     aria-label="Pagination"
                   >
                     <button
                       onClick={() => setCurrentPage(1)}
                       disabled={currentPage === 1}
                       className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-700 text-sm font-medium ${
                         currentPage === 1
                           ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                           : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                       }`}
                     >
                       <span className="sr-only">First</span>
                       <ChevronsLeft className="h-5 w-5" aria-hidden="true" />
                     </button>
                     <button
                       onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                       disabled={currentPage === 1}
                       className={`relative inline-flex items-center px-2 py-2 border border-gray-700 text-sm font-medium ${
                         currentPage === 1
                           ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                           : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                       }`}
                     >
                       <span className="sr-only">Previous</span>
                       <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                     </button>
 
                     {/* Page numbers */}
                     {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                       let pageNum;
                       if (totalPages <= 5) {
                         pageNum = i + 1;
                       } else if (currentPage <= 3) {
                         pageNum = i + 1;
                       } else if (currentPage >= totalPages - 2) {
                         pageNum = totalPages - 4 + i;
                       } else {
                         pageNum = currentPage - 2 + i;
                       }
 
                       return (
                         <button
                           key={pageNum}
                           onClick={() => setCurrentPage(pageNum)}
                           className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                             currentPage === pageNum
                               ? "z-10 bg-blue-600 border-blue-600 text-white"
                               : "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800"
                           }`}
                         >
                           {pageNum}
                         </button>
                       );
                     })}
 
                     <button
                       onClick={() =>
                         setCurrentPage((p) => Math.min(totalPages, p + 1))
                       }
                       disabled={currentPage === totalPages}
                       className={`relative inline-flex items-center px-2 py-2 border border-gray-700 text-sm font-medium ${
                         currentPage === totalPages
                           ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                           : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                       }`}
                     >
                       <span className="sr-only">Next</span>
                       <ChevronRight className="h-5 w-5" aria-hidden="true" />
                     </button>
                     <button
                       onClick={() => setCurrentPage(totalPages)}
                       disabled={currentPage === totalPages}
                       className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-700 text-sm font-medium ${
                         currentPage === totalPages
                           ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                           : "bg-gray-900 text-gray-300 hover:bg-gray-800"
                       }`}
                     >
                       <span className="sr-only">Last</span>
                       <ChevronsRight className="h-5 w-5" aria-hidden="true" />
                     </button>
                   </nav>
                 </div>
               </div>
             </div>
           </div>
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
                Conversation Analysis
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
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                  <h3 className="text-lg font-medium text-white">Filters</h3>
                  <div className="flex items-center space-x-2">
                    {isAnyFilterActive && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-blue-400 hover:text-blue-300"
                      >
                        Clear all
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
                      Status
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
                          <span className="text-sm text-gray-300">{status}</span>
                        </label>
                      ))}
                    </div>
                  </div>
  
                  {/* Duration Filter */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-2">
                      Duration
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
                            {option.label}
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
                    Apply Filters
                  </Button>
                </div>
              </div>
            </div>
          )}
  
          <div className="flex-1 overflow-y-auto pb-4 px-2 space-y-3">
            {currentSessions.map((session) => (
              <Card
                key={session.id}
                className="mb-3 mx-3 backdrop-blur-md bg-white/5 border-white/20 text-white"
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-sm">
                        {session.displayName || session.id}
                      </p>
                      <p className="text-gray-300 text-sm mt-1">
                        {session.summary}
                      </p>
                      <div className="flex items-center mt-2 space-x-2">
                        <span className="text-xs text-gray-400">
                          {session.duration}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400">
                          {session.date}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRowClick(session.id);
                      }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="mt-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        session.status === "In progress"
                          ? "bg-orange-500/20 text-orange-400"
                          : "bg-green-500/20 text-green-400"
                      }`}
                    >
                      {session.status}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {/* Mobile Pagination */}
          <div className="mt-4 px-2">
            <div className="flex items-center justify-between p-4 rounded-lg">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="bg-white text-black border-white hover:bg-gray-200 disabled:opacity-50 shadow-[0_0_2px_black]"
              >
                Previous
              </Button>
              <span className="text-sm text-gray-300">
                Page {currentPage} of {Math.ceil(sessions.length / itemsPerPage)}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((p) =>
                    Math.min(Math.ceil(sessions.length / itemsPerPage), p + 1)
                  )
                }
                disabled={currentPage * itemsPerPage >= sessions.length}
                className="bg-white text-black border-white hover:bg-gray-200 disabled:opacity-50 shadow-[0_0_2px_black]"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      );
    };
  
    return (
      <div
        className="min-h-screen bg-cove bg-cente bg-no-repeat"
        style={{ backgroundImage: "url(/bg.png)" }}
      >
        <div className="min-h-screen bg-black/70 overflow-hidden">
          <div className="container mx-auto p-4 h-full flex flex-col">
            <header className="h-16 shrink-0 items-center mb-6">
              <div className="flex w-full items-center">
                <Breadcrumb>
                  <BreadcrumbList className="flex items-center space-x-2">
                    <BreadcrumbItem className="flex items-center">
                      <BreadcrumbLink
                        href="/"
                        className="flex items-center hover:text-gray-300"
                      >
                        <Home className="w-4 h-4" />
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="text-gray-400 mx-1" />
                    <BreadcrumbItem>
                      <BreadcrumbLink className="text-gray-400 hover:text-gray-300 text-sm">
                        Account
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="text-gray-400 mx-1" />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="text-white text-sm">
                        Category
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
                <SidebarTrigger className="ml-auto" />
              </div>
            </header>
            {renderDesktopView()}
            {renderMobileView()}
  
            {/* Modal */}
            {selectedSessionIdForModal && (
              <TrainingSectionModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              trainingId={selectedSessionIdForModal}
            />
            )}
          </div>
        </div>
      </div>
    );
  }
  