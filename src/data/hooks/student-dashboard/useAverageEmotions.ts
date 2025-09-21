import { fetchStudentsAverageEmotions } from "@/data/fetchers/student-dashboard/average-emotions";
import type { StudentAverageEmotionsDisplayed } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useAverageEmotions(userId: string) {
  return useQuery<StudentAverageEmotionsDisplayed[] | undefined>({
    queryKey: ["average-emotions", userId],
    enabled: !!userId,
    staleTime: 60_000,
    queryFn: () => fetchStudentsAverageEmotions(userId),
  });
}
