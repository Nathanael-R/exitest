import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/authStore";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import React from "react";

export function BackToDashboardButton({
  className = "",
}: {
  className?: string;
}) {
  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate("/student-dashboard")}
      className={`mb-6 text-white/80 hover:text-white hover:bg-white/5 transition-all border border-white/50 duration-300 group ${className}`}
    >
      <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
      <span>Back to Dashboard</span>
    </Button>
  );
}

export default BackToDashboardButton;
