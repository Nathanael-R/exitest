import React, { useEffect } from "react";

type Props = {
  status: "In progress" | "Completed" | string;
  className?: string;
};

export const StatusBadge: React.FC<Props> = ({ status, className = "" }) => {
  useEffect(() => {
    console.log("StatusBadge rendered with status:", status);
  }, [status]);
  const cls =
    status === "In progress"
      ? "bg-orange-500/20 text-orange-400"
      : status === "Completed"
      ? "bg-green-500/20 text-green-400"
      : "bg-gray-500/20 text-gray-300";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls} ${className}`}>
      {status}
    </span>
  );
};

export default StatusBadge;