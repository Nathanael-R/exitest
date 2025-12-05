import { Button } from "@/components/ui/button";
import { InfoTable, InfoTableColumn } from "@/components/ui/info-table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

interface ProtocolItem {
  timestamp: string;
  transcript: string;
  category: string;
  observed_signal: string;
  highlight: string;
  recommendation: string;
  [key: string]: unknown;
}

interface ProtocolTableProps {
  data: ProtocolItem[];
  itemsPerPage?: number;
}

const DEFAULT_ITEMS_PER_PAGE = 10;

export function ProtocolTable({
  data,
  itemsPerPage = DEFAULT_ITEMS_PER_PAGE,
}: ProtocolTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useTranslation();

  const sortedData = useMemo(() => {
    const parseTimestamp = (timestamp: string) => {
      if (!timestamp) {
        return Number.POSITIVE_INFINITY;
      }
      const [rawTimePart] = timestamp.trim().split(/\s+/);
      if (!rawTimePart) {
        return Number.POSITIVE_INFINITY;
      }

      const timePart = rawTimePart.replace(/[^0-9:.]/g, "");
      const segments = timePart.split(":").filter(Boolean);

      if (segments.length < 2) {
        return Number.POSITIVE_INFINITY;
      }

      const secondsSegment = segments.pop()!;
      const minutesSegment = segments.pop()!;
      const hoursSegment = segments.length ? segments.join("") : "0";

      const [secondsPart, fractionPart] = secondsSegment.split(".");
      const hours = Number(hoursSegment || "0");
      const minutes = Number(minutesSegment || "0");
      const seconds = Number(secondsPart || "0");
      const fraction = fractionPart ? Number(`0.${fractionPart}`) : 0;

      const asNumber = hours * 3600 + minutes * 60 + seconds + fraction;

      return Number.isFinite(asNumber) ? asNumber : Number.POSITIVE_INFINITY;
    };

    return [...data].sort(
      (a, b) => parseTimestamp(a.timestamp) - parseTimestamp(b.timestamp)
    );
  }, [data]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / itemsPerPage));

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, itemsPerPage, sortedData]);

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToFirstPage = () => goToPage(1);
  const goToLastPage = () => goToPage(totalPages);
  const goToNextPage = () => goToPage(currentPage + 1);
  const goToPrevPage = () => goToPage(currentPage - 1);

  const columns: InfoTableColumn<ProtocolItem>[] = [
    {
      header: t(
        "workflows.conversationAnalysis.sections.2.5.table.headers.timestamp"
      ),
      accessor: "timestamp",
      className: "whitespace-nowrap",
    },
    {
      header: t(
        "workflows.conversationAnalysis.sections.2.5.table.headers.category"
      ),
      accessor: "category",
      className: "whitespace-nowrap",
      render: (value) => (
        <span className="inline-flex items-center p-2-0.5 rounded-full text-xs leading-5 font-medium text-gray-100">
          {value as string}
        </span>
      ),
    },
    {
      header: t(
        "workflows.conversationAnalysis.sections.2.5.table.headers.bodyPosture"
      ),
      accessor: "observed_signal",
    },
    {
      header: t(
        "workflows.conversationAnalysis.sections.2.5.table.headers.highlight"
      ),
      accessor: "highlight",
      render: (value) => (
        <div className="max-h-24 overflow-y-auto pr-2 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {value as string}
        </div>
      ),
    },
    {
      header: t(
        "workflows.conversationAnalysis.sections.2.5.table.headers.recommendation"
      ),
      accessor: "recommendation",
      render: (value) => (
        <div className="max-h-24 overflow-y-auto pr-2 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {value as string}
        </div>
      ),
    },
  ];

  return (
    <div className="w-full border border-white/20 p-4 sm:p-5 md:p-6 rounded-2xl">
      <div className="mb-3 space-y-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold mb-2">
            2.5 {t("admin.xtm.selection.sections.2.5.title")}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            {t("admin.xtm.selection.sections.2.5.description")}
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="border-white/20 bg-transparent"
            >
              {t("student.moreInfo", "More Info")}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-black text-white max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold text-white">
                {t(
                  "workflows.conversationAnalysis.sections.2.5.dialog.title",
                  "Understanding Non-Verbal Communication"
                )}
              </DialogTitle>
              <DialogDescription>
                {t(
                  "workflows.conversationAnalysis.sections.2.5.dialog.description",
                  "These are visual tells that can be used to identify the speaker's emotional state and intent."
                )}
              </DialogDescription>
              <p className="mt-3">
                {t(
                  "workflows.conversationAnalysis.sections.2.5.dialog.text",
                  "These categories are"
                )}
              </p>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  category: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.authority.title",
                    "Authority"
                  ),
                  question: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.authority.question",
                    "Authority"
                  ),
                  description: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.authority.exp",
                    "Authority"
                  ),
                  example: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.authority.example",
                    "Posture, stability, space usage"
                  ),
                  points: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.authority.points",
                    "Posture, stability, space usage"
                  ),
                  className: "bg-blue-500/10 border-blue-500/20 text-blue-200",
                  titleColor: "text-blue-400",
                },
                {
                  category: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.engagement.title",
                    "Engagement"
                  ),
                  question: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.engagement.question",
                    "Engagement"
                  ),
                  description: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.engagement.exp",
                    "Eye contact, smiling, animation"
                  ),
                  example: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.engagement.example",
                    "Eye contact, smiling, animation"
                  ),
                  points: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.engagement.points",
                    "Posture, stability, space usage"
                  ),
                  className:
                    "bg-emerald-500/10 border-emerald-500/20 text-emerald-200",
                  titleColor: "text-emerald-400",
                },
                {
                  category: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.congruence.title",
                    "Congruence"
                  ),
                  question: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.congruence.question",
                    "Congruence"
                  ),
                  description: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.congruence.exp",
                    "Match between Face/Body and Words"
                  ),
                  example: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.congruence.example",
                    "Match between Face/Body and Words"
                  ),
                  points: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.congruence.points",
                    "Posture, stability, space usage"
                  ),
                  className:
                    "bg-purple-500/10 border-purple-500/20 text-purple-200",
                  titleColor: "text-purple-400",
                },
                {
                  category: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.clarity.title",
                    "Clarity"
                  ),
                  question: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.clarity.question",
                    "Clarity"
                  ),
                  description: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.clarity.exp",
                    "Pacing, pauses, filler words visible in text"
                  ),
                  example: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.clarity.example",
                    "Pacing, pauses, filler words visible in text"
                  ),
                  points: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.clarity.points",
                    "Posture, stability, space usage"
                  ),
                  className:
                    "bg-amber-500/10 border-amber-500/20 text-amber-200",
                  titleColor: "text-amber-400",
                },
                {
                  category: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.confidence.title",
                    "Confidence"
                  ),
                  question: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.confidence.question",
                    "Confidence"
                  ),
                  description: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.confidence.exp",
                    "Confidence"
                  ),
                  example: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.confidence.example",
                    "Nervous signals, fidgeting, blinking"
                  ),
                  points: t(
                    "workflows.conversationAnalysis.sections.2.5.dialog.categories.confidence.points",
                    "Posture, stability, space usage"
                  ),
                  className: "bg-rose-500/10 border-rose-500/20 text-rose-200",
                  titleColor: "text-rose-400",
                },
              ].map((item) => (
                <div
                  key={item.category}
                  className={`p-4 rounded-xl border ${item.className} transition-all hover:bg-opacity-20 space-y-3`}
                >
                  <h4 className={`font-semibold mb-2 ${item.titleColor}`}>
                    {item.category}
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p className="">
                      {t(
                        "workflows.conversationAnalysis.sections.2.5.dialog.categories.titles.question"
                      )}
                      :
                    </p>
                    <p>
                      {item.question}
                    </p>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="">
                      {t(
                        "workflows.conversationAnalysis.sections.2.5.dialog.categories.titles.items"
                      )}:
                    </p>
                    <p className="">{item.description}</p>
                  </div>
                  <div className="text-sm space-y-1">
                    <p>
                      {t(
                        "workflows.conversationAnalysis.sections.2.5.dialog.categories.titles.example"
                      )}:
                    </p>
                    <p className="leading-relaxed opacity-90">
                      {item.example}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <InfoTable
        columns={columns}
        data={currentItems}
        className="border-none"
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          {/* Left controls */}
          <div className="flex space-x-1">
            <Button
              variant="outline"
              size="sm"
              onClick={goToFirstPage}
              disabled={currentPage === 1}
              className="bg-white text-gray-800 hover:bg-white hover:text-gray-800 border border-gray-300 shadow-none"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="bg-white text-gray-800 hover:bg-white hover:text-gray-800 border border-gray-300 shadow-none"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>

          {/* Page info */}
          <div className="text-sm text-gray-800">
            Page {currentPage} of {totalPages}
          </div>

          {/* Right controls */}
          <div className="flex space-x-1">
            <Button
              variant="outline"
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="bg-white text-gray-800 hover:bg-white hover:text-gray-800 border border-gray-300 shadow-none"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={goToLastPage}
              disabled={currentPage === totalPages}
              className="bg-white text-gray-800 hover:bg-white hover:text-gray-800 border border-gray-300 shadow-none"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
