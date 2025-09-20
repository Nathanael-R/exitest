import { fetchStudentWeekEngagement } from "@/data/fetchers/student-dashboard/weekly-engagement";
import { WeeklyEngagementItem } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
export function useStudentWeeklyEngagement(adminId: string, userId: string) {
  return useQuery<WeeklyEngagementItem | undefined>({
    queryKey: ["weekly-engagement", userId],
    enabled: !!userId && !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentWeekEngagement(userId, adminId),
  });
}
