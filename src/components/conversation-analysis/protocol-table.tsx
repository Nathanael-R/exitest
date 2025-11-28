"use client";

import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

interface ProtocolItem {
  timestamp: string;
  transcript: string;
  emotion: string;
  body_posture: string;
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
  useEffect(() => {
    console.log("data", data);
  }, [data]);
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
      <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 md:mb-4">
        2.5 {t("admin.xtm.selection.sections.2.5.title")}
      </h2>
      <p className="text-gray-400 mb-4 sm:mb-5 text-sm sm:text-base">
        {t("admin.xtm.selection.sections.2.5.description")}
      </p>

      <div className="sm:hidden space-y-3 w-full">
        {currentItems.map((item, index) => (
          <div
            key={`mobile-${index}`}
            className="bg-gray-900/50 rounded-lg p-3 border border-white/10 w-full"
          >
            <div className="flex justify-between items-start">
              <div className="font-medium text-sm">
                {item.timestamp?.split(".")[0] || ""}
              </div>
              <div className="text-xs bg-gray-800 p-2 rounded-full whitespace-nowrap">
                {item.emotion}
              </div>
            </div>
            <div className="mt-2 space-y-2">
              <div className="break-words">
                <div className="text-xs text-gray-400">
                  {t(
                    "workflows.conversationAnalysis.sections.2.5.table.headers.bodyPosture"
                  )}
                </div>
                <div className="text-sm break-words">{item.body_posture}</div>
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
                    "workflows.conversationAnalysis.sections.2.5.table.headers.emotion"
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
                    {item.timestamp?.split(".")[0] || ""}{" "}
                    {/* Show only HH:MM:SS part */}
                  </td>
                  <td className="px-2 py-2 text-sm align-top">
                    <span className="inline-block bg-gray-800 px-2 py-0.5 rounded-full text-xs">
                      {item.emotion}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-sm break-words min-w-[200px]">
                    {item.body_posture}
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
                    "workflows.conversationAnalysis.sections.2.5.table.headers.emotion"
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
                    {item.timestamp.split(":")[0]}
                  </td>
                  <td className="p-3 text-sm align-top">
                    <span className="inline-flex items-center  p-2-0.5 rounded-full text-xs leading-5 font-medium text-gray-100">
                      {item.emotion}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-gray-300 align-top">
                    {item.body_posture}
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
