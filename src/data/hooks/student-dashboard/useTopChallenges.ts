import { fetchStudentsTopChallenges } from "@/data/fetchers/student-dashboard/top-challenges";
import { fetchStudentsTopChallengesResponse } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useTopChallenges(userId: string) {
  return useQuery<fetchStudentsTopChallengesResponse[] | undefined>({
    queryKey: ["top-challenges", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, 
    queryFn: () => fetchStudentsTopChallenges(userId),
  });
}
