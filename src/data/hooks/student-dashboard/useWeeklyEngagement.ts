import { fetchStudentWeekEngagement } from "@/data/fetchers/student-dashboard/weekly-engagement";
import type { fetchStudentWeeklyEngagementResponse } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useStudentWeeklyEngagement(userId: string) {
  return useQuery<fetchStudentWeeklyEngagementResponse[] | undefined>({
    queryKey: ["weekly-engagement", userId],
    enabled: !!userId,
    staleTime: 60_000,
    queryFn: () => fetchStudentWeekEngagement(userId),
  });
}
