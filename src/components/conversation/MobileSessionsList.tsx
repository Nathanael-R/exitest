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
  time?: string;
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
    <div className="">
      {items.map((session) => (
        <Card
          key={session.id}
          className="backdrop-blur-md bg-white/5 mb-4 border-white/20 text-white"
        >
          <CardContent className="p-4">
            <div className="space-y-2">
              <p className="font-medium text-sm">
                {session.displayName || session.id}
              </p>
              {session.summary && (
                <p className="text-gray-300 text-sm mt-1">{session.summary}</p>
              )}
              {session.duration && (
                <span className="text-xs text-gray-400">
                  {session.duration}
                </span>
              )}
              <div className="flex items-center mt-2 space-x-2">
                {session.date && (
                  <span className="text-xs text-gray-400">
                    {session.time
                      ? `${session.date} • ${session.time}`
                      : session.date}
                  </span>
                )}
              </div>
              <StatusBadge status={session.status as StatusValue} />
            </div>
            <Button
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(session.id);
              }}
              className="rounded-full bg-transparent mt-3 text-xs"
            >
              {t("student.viewSession", "View Session")}
              <ChevronRight />
            </Button>
          </CardContent>
        </Card>
      ))}

      <div className="mt-4">
        <div className="flex items-center justify-between py-2 rounded-lg">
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
