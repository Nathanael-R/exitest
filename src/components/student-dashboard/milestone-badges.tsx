import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { useMilestones } from "@/data/hooks/student-dashboard/useMilestones";
import { useAuthStore } from "@/lib/authStore";

export default function MilestoneBadges() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const { data: milestones, isLoading, isFetching, isError, refetch } = useMilestones(userId);
  return (
    <Card className="border-white/10 bg-transparent backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white text-center font-orbitron text-lg">
          {t("student.milestoneBadges")}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-white/80 space-y-4">
        {isError ? (
          <div className="p-4 text-center">
            <div className="text-sm text-red-400 p-3 bg-red-900/20 rounded-lg">
              {t("student.emotionalJourneyError")}
            </div>
            <div className="mt-3">
              <button
                type="button"
                onClick={() => refetch()}
                className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-500"
              >
                {t("student.retry")}
              </button>
            </div>
          </div>
        ) : isLoading || isFetching ? (
          <div className="flex items-center justify-center h-24">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
          </div>
        ) : !Array.isArray(milestones) || milestones.length === 0 ? (
          <div className="p-4 text-center text-gray-400">{t("student.noDataFound")}</div>
        ) : (
          <ul className="grid sm:grid-cols-2 gap-4">
            {milestones.map((m) => (
              <li key={m._id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                <p className="text-sm text-white/90 font-medium capitalize">{m.badge}</p>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">{m.desc}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
