import { fetchStudentWeekEngagement, fetchStudentWeekEngagementDetails } from "@/data/fetchers/student-dashboard/weekly-engagement";
import { useAuth } from "@/lib/useAuth";
import type { fetchStudentWeeklyEngagementResponse, fetchStudentWeeklyEngagementResponseDetails } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useStudentWeeklyEngagement() {
   const { user } = useAuth();
   const userId = user?.uid || "";
  return useQuery<fetchStudentWeeklyEngagementResponse[] | undefined>({
    queryKey: ["weekly-engagement", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentWeekEngagement(userId),
  });
}
export function useStudentWeeklyEngagementDetails() {
   const { user } = useAuth();
   const userId = user?.uid || "";
  return useQuery<fetchStudentWeeklyEngagementResponseDetails[] | undefined>({
    queryKey: ["weekly-engagement-details", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentWeekEngagementDetails(userId),
  });
}
