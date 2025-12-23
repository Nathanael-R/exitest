import { fetchStudentsTopChallenges, fetchStudentsTopChallengesSessions, fetchStudentsTopTopicsSessions } from "@/data/fetchers/student-dashboard/top-challenges";
import { fetchStudentsTopChallengesResponse, StudentTopChallengesSessionsV2, StudentTopTopicsSessionsV2 } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useTopChallenges(userId: string) {
  return useQuery<fetchStudentsTopChallengesResponse[] | undefined>({
    queryKey: ["top-challenges", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentsTopChallenges(userId),
  });
}
export function useTopChallengesSessions(userId: string) {
  return useQuery<StudentTopChallengesSessionsV2[] | undefined>({
    queryKey: ["top-challenges-sessions", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentsTopChallengesSessions(userId),
  });
}
export function useTopTopicsSessions(userId: string) {
  return useQuery<StudentTopTopicsSessionsV2[] | undefined>({
    queryKey: ["top-topics-sessions", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentsTopTopicsSessions(userId),
  });
}
