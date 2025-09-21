
import { computeTrend } from "@/lib/computeTrend";
import Metric from "./components/student-metrics";
import { ActiveStudentsPoint, TotalSessionsPoint, TotalStudentsPoint, useActiveStudents, useTotalSessions, useTotalStudents } from "@/data/hooks/admin-dashboard/useAdmin";
import { useTranslation } from "react-i18next";

export default function StudentMetrics() {
  const { t } = useTranslation();
  const { data, isLoading } = useTotalStudents();
  const { data: totalSessionsData, isLoading: isLoadingTotalSessions } =
    useTotalSessions();
  const { data: activeStudentsData, isLoading: isLoadingActiveStudents } =
    useActiveStudents();

  if (isLoading || isLoadingTotalSessions || isLoadingActiveStudents) {
    return <div>Loading...</div>;
  }

  const totalStudents = Array.isArray(data) ? data : [];
  const { latest, trend } = computeTrend<TotalStudentsPoint>(
    data ?? undefined,
    (d) => d?.userCount,
    0
  );

  const totalSessions = Array.isArray(totalSessionsData)
    ? totalSessionsData
    : [];
  const { latest: latestTotalSessions, trend: trendTotalSessions } =
    computeTrend<TotalSessionsPoint>(
      totalSessions ?? undefined,
      (d) => d?.conversationCount,
      0
    );
  const activeStudents = Array.isArray(activeStudentsData)
    ? activeStudentsData
    : [];
  const { latest: latestActiveStudents, trend: trendActiveStudents } =
    computeTrend<ActiveStudentsPoint>(
      activeStudents ?? undefined,
      (d) => d?.totalConversationCount,
      0
    );
  return (
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
      <Metric
        label={t("admin.totalStudents")}
        value={String(latest)}
        trend={trend}
        chartData={totalStudents}
        dataKey="userCount"
      />
      <Metric
        label={t("admin.totalSessions")}
        value={String(latestTotalSessions)}
        trend={trendTotalSessions}
        dataKey="conversationCount"
        chartData={totalSessions}
      />
      <div className="" />
      <Metric
        label={t("admin.activeStudents")}
        value={String(latestActiveStudents)}
        trend={trendActiveStudents}
        dataKey="totalConversationCount"
        chartData={activeStudents}
      />
    </div>
  );
}
