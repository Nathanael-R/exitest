import { fetchStudentLevel } from "@/data/fetchers/student-dashboard/student-level";
import type { StudentCardData } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useStudentLevel(userId: string) {
  return useQuery<StudentCardData | undefined>({
    queryKey: ["student-level", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentLevel(userId),
  });
}
