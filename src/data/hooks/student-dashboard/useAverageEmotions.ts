import { fetchStudentsAverageMismatches } from "@/data/fetchers/student-dashboard/average-mismatches";
import type { StudentAverageMimatches } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useAverageMismatches(userId: string, sort?: number) {
  return useQuery<StudentAverageMimatches[] | undefined>({
    queryKey: ["average-mismatches", userId, sort ?? null],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentsAverageMismatches(userId, sort),
  });
}
