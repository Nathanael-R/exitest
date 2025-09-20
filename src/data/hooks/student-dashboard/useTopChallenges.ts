import { fetchStudentsTopChallenges } from "@/data/fetchers/student-dashboard/top-challenges";
import { EmotionalTrend } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
export function useTopChallenges(adminId: string, userId: string) {
  return useQuery<EmotionalTrend[] | undefined>({
    queryKey: ["top-challenges", userId],
    enabled: !!userId && !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentsTopChallenges(userId, adminId),
  });
}
