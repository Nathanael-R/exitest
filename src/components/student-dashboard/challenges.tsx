import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useTopChallenges } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { useTranslation } from "react-i18next";

export default function Challenges() {
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { t } = useTranslation();
  const { data, isLoading, isFetching, isError, refetch } = useTopChallenges(userId);
  const payload = Array.isArray(data) && data.length > 0 ? data[0] : undefined;
  const challenges = payload?.output?.topChallenges ?? [];
  const topics = payload?.output?.topTopics ?? [];
  return (
    <Card className="border-white/20 bg-transparent backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white text-center font-orbitron text-lg">
          {t("student.topChallenges")}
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
        ) : challenges.length === 0 && topics.length === 0 ? (
          <div className="p-4 text-center text-gray-400">{t("student.noDataFound")}</div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-white/90 font-medium mb-2">Top Challenges</h3>
              <ul className="space-y-3">
                {challenges.slice(0, 3).map((c, idx) => (
                  <li key={idx} className="bg-white/5 rounded-md p-3 border border-white/10">
                    <p className="text-sm leading-snug">{c.challenge}</p>
                    <p className="text-xs text-white/60 mt-1">Occurrence: {c.occurrence}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white/90 font-medium mb-2">Top Topics</h3>
              <ul className="space-y-3">
                {topics.slice(0, 3).map((tpc, idx) => (
                  <li key={idx} className="bg-white/5 rounded-md p-3 border border-white/10">
                    <p className="text-sm leading-snug">{tpc.topic}</p>
                    <p className="text-xs text-white/60 mt-1">Frequency: {tpc.frequency}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
