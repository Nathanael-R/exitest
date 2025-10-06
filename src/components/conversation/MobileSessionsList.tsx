import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/ui/StatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";

export type StatusValue = "Completed" | "In Progress" | "Pending" | string;

export type MobileSession = {
  id: string;
  displayName?: string;
  summary?: string;
  duration?: string;
  status: StatusValue;
  date?: string;
};

type Props = {
  items: MobileSession[];
  totalItems: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onOpen: (conversationId: string) => void;
};

const MobileSessionsList: React.FC<Props> = ({
  items,
  totalItems,
  page,
  pageSize,
  onPageChange,
  onOpen,
}) => {
  const { t } = useTranslation();
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  return (
    <div className="flex-1 overflow-y-auto pb-4 px-2 space-y-3">
      {items.map((session) => (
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
                {session.summary && (
                  <p className="text-gray-300 text-sm mt-1">{session.summary}</p>
                )}
                <div className="flex items-center mt-2 space-x-2">
                  {session.duration && (
                    <span className="text-xs text-gray-400">{session.duration}</span>
                  )}
                  {session.duration && session.date && (
                    <span className="text-xs text-gray-400">•</span>
                  )}
                  {session.date && (
                    <span className="text-xs text-gray-400">{session.date}</span>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-700"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen(session.id);
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="mt-2">
              <StatusBadge status={session.status as StatusValue} />
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Mobile Pagination */}
      <div className="mt-4 px-2">
        <div className="flex items-center justify-between p-4 rounded-lg">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="bg-white text-black border-white hover:bg-gray-200 disabled:opacity-50 shadow-[0_0_2px_black]"
          >
            {t("pagination.previous", "Previous")}
          </Button>
          <span className="text-sm text-gray-300">
            {t("mobile.page", "Page")} {page} {t("pagination.of", "of")}{" "}
            {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page * pageSize >= totalItems}
            className="bg-white text-black border-white hover:bg-gray-200 disabled:opacity-50 shadow-[0_0_2px_black]"
          >
            {t("pagination.next", "Next")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileSessionsList;
