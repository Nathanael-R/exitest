import { fetchStudentEmotionalJourney } from "@/data/fetchers/student-dashboard/emotional-journey";
import type { EmotionalJourneySessionV2 } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";

export function useEmotionalJourney(userId: string) {
  return useQuery<EmotionalJourneySessionV2[] | undefined>({
    queryKey: ["emotional-journey", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentEmotionalJourney(userId),
  });
}

