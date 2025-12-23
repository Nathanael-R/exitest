import { fetchStudentsWeeklyProgress } from "@/data/fetchers/admin-dashboard/weekly-engagement";
import { WeeklyEngagementItem } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/useAuth";

export interface WeeklyEngagementPoint {
  day: string;
  value: number;
}

export function useWeeklyEngagement() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<WeeklyEngagementItem[]>({
    queryKey: ["weekly-engagement", adminId],
    enabled: !!adminId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentsWeeklyProgress(adminId),
  });
}
