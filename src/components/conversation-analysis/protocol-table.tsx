import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProtocolItem {
  timestamp: string;
  transcript: string;
  category: string;
  observed_signal: string;
  highlight: string;
  recommendation: string;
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
            <Button variant="outline" className="border-white/20 bg-transparent">
              {t("common.moreInfo", "More Info")}
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-black text-white max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold text-white">
                Understanding Protocol Categories
              </DialogTitle>
              <DialogDescription>
                These are visual tells that can be used to identify the speaker's emotional state and intent.
              </DialogDescription>
              <p className="mt-3">These categories are</p>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  category: "Authority",
                  description: "Posture, stability, space usage",
                  className: "bg-blue-500/10 border-blue-500/20 text-blue-200",
                  titleColor: "text-blue-400",
                },
                {
                  category: "Engagement",
                  description: "Eye contact, smiling, animation",
                  className:
                    "bg-emerald-500/10 border-emerald-500/20 text-emerald-200",
                  titleColor: "text-emerald-400",
                },
                {
                  category: "Congruence",
                  description: "Match between Face/Body and Words",
                  className:
                    "bg-purple-500/10 border-purple-500/20 text-purple-200",
                  titleColor: "text-purple-400",
                },
                {
                  category: "Clarity",
                  description: "Pacing, pauses, filler words visible in text",
                  className:
                    "bg-amber-500/10 border-amber-500/20 text-amber-200",
                  titleColor: "text-amber-400",
                },
                {
                  category: "Confidence",
                  description: "Nervous signals, fidgeting, blinking",
                  className: "bg-rose-500/10 border-rose-500/20 text-rose-200",
                  titleColor: "text-rose-400",
                },
              ].map((item) => (
                <div
                  key={item.category}
                  className={`p-4 rounded-xl border ${item.className} transition-all hover:bg-opacity-20`}
                >
                  <h4 className={`font-semibold mb-2 ${item.titleColor}`}>
                    {item.category}
                  </h4>
                  <p className="text-sm leading-relaxed opacity-90">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="sm:hidden space-y-3 w-full">
        {currentItems.map((item, index) => (
          <div
            key={`mobile-${index}`}
            className="bg-gray-900/50 rounded-lg p-3 border border-white/10 w-full"
          >
            <div className="flex justify-between items-start">
              <div className="font-medium text-sm">{item.timestamp}</div>
              <div className="text-xs bg-gray-800 p-2 rounded-full whitespace-nowrap">
                {item.category}
              </div>
            </div>
            <div className="mt-2 space-y-2">
              <div className="break-words">
                <div className="text-xs text-gray-400">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.bodyPosture"
                  )}
                </div>
                <div className="text-sm break-words">
                  {item.observed_signal}
                </div>
              </div>
              <div className="break-words">
                <div className="text-xs text-gray-400">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.highlight"
                  )}
                </div>
                <div className="text-sm break-words">{item.highlight}</div>
              </div>
              <div className="break-words">
                <div className="text-xs text-gray-400">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.recommendation"
                  )}
                </div>
                <div className="text-sm break-words">{item.recommendation}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden sm:block md:hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-white/20">
                <th className="px-2 py-2 text-xs w-20">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.timestamp"
                  )}
                </th>
                <th className="px-2 py-2 text-xs w-24">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.category",
                    "category"
                  )}
                </th>
                <th className="px-2 py-2 text-xs min-w-[200px]">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.bodyPosture"
                  )}
                </th>
                <th className="px-2 py-2 text-xs min-w-[250px]">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.highlight"
                  )}
                </th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <tr
                  key={`tablet-${index}`}
                  className="border-b border-white/10"
                >
                  <td className="px-2 py-2 text-sm align-top">
                    {item.timestamp}
                  </td>
                  <td className="px-2 py-2 text-sm align-top">
                    <span className="inline-block bg-gray-800 px-2 py-0.5 rounded-full text-xs">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-sm break-words min-w-[200px]">
                    {item.observed_signal}
                  </td>
                  <td className="px-2 py-2 text-sm break-words min-w-[250px]">
                    {item.highlight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="hidden md:block">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1024px] lg:w-full lg:min-w-0">
            <thead>
              <tr className="text-left border-b border-white/20">
                <th className="p-3 text-sm w-[8%] whitespace-nowrap">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.timestamp"
                  )}
                </th>
                <th className="p-3 text-sm w-[12%] whitespace-nowrap">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.category"
                  )}
                </th>
                <th className="p-3 text-sm w-[15%] min-w-[120px]">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.bodyPosture"
                  )}
                </th>
                <th className="p-3 text-sm w-[30%] min-w-[200px]">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.highlight"
                  )}
                </th>
                <th className="p-3 text-sm w-[35%] min-w-[250px]">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.recommendation"
                  )}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {currentItems.map((item, index) => (
                <tr
                  key={`desktop-${index}`}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="p-3 text-sm align-top whitespace-nowrap">
                    {item.timestamp}
                  </td>
                  <td className="p-3 text-sm align-top">
                    <span className="inline-flex items-center  p-2-0.5 rounded-full text-xs leading-5 font-medium text-gray-100">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-gray-300 align-top">
                    {item.observed_signal}
                  </td>
                  <td className="p-3 text-sm text-gray-300 align-top ">
                    <div className="max-h-24 overflow-y-auto pr-2 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
                      {item.highlight}
                    </div>
                  </td>
                  <td className="p-3 text-sm text-gray-300 align-top">
                    <div className="max-h-24 overflow-y-auto pr-2 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
                      {item.recommendation}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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
