import React from "react";
import { useTranslation } from "react-i18next";

type Props = {
  status: "In progress" | "Completed" | string;
  className?: string;
};

export const StatusBadge: React.FC<Props> = ({ status, className = "" }) => {
  const { t } = useTranslation();
  const cls =
    status === "In progress"
      ? "bg-orange-500/20 text-orange-400"
      : status === "Completed"
      ? "bg-green-500/20 text-green-400"
      : "bg-gray-500/20 text-gray-300";

      const getStatusText = (status: string) => {
        switch (status) {
          case "In progress":
            return t("workflows.sessionTable.status.progress", "In progress");
          case "Completed":
            return t("workflows.sessionTable.status.completed", "Completed");
          default:
            return status;
        }
      };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls} ${className}`}>
      {getStatusText(status)}
    </span>
  );
};

export default StatusBadge;