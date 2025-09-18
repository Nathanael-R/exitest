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
    staleTime: 60_000,
    queryFn: () => fetchStudentsWeeklyProgress(),
  });
}
