import { fetchStudentSummary } from "@/data/fetchers/student-dashboard/student-summary";
import { fetchStudentSummaryResponse } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useStudentSummary(adminId: string, userId: string) {
  return useQuery<fetchStudentSummaryResponse[] | undefined>({
    queryKey: ["student-summary", userId],
    enabled: !!userId && !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentSummary(userId),
  });
}
