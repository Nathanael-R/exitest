import { fetchStudentsAverageEmotions } from "@/data/fetchers/student-dashboard/average-emotions";
import { EmotionalTrend } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
export function useAverageEmotions(adminId: string, userId: string) {
  return useQuery<EmotionalTrend[] | undefined>({
    queryKey: ["average-emotions", userId],
    enabled: !!userId && !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentsAverageEmotions(userId, adminId),
  });
}
