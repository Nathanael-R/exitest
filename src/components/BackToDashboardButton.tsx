import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/authStore";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import React from "react";

export function BackToDashboardButton({ className = "" }: { className?: string }) {
  const role = useAuthStore((s) => s.role);
  const navigate = useNavigate();

  const dashboardPath = role === "admin" ? "/admin-dashboard" : "/student-dashboard";

  return (
    <Button
      onClick={() => navigate(dashboardPath)}
      variant="outline"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <ArrowLeft className="h-4 w-4" />
      <span>Back to Dashboard</span>
    </Button>
  );
}

export default BackToDashboardButton;
