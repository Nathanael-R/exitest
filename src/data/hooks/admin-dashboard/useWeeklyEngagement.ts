import { fetchStudentsWeeklyProgress } from "@/data/fetchers/admin-dashboard/weekly-engagement";
import { WeeklyEngagementItem } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";

export interface WeeklyEngagementPoint {
  day: string;
  value: number;
}

export function useWeeklyEngagement() {
  return useQuery<WeeklyEngagementItem[]>({
    queryKey: ["weekly-engagement"],
    enabled: true,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentsWeeklyProgress(),
  });
}
