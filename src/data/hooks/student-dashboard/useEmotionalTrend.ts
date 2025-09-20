import { fetchStudentEmotionalJourney } from "@/data/fetchers/student-dashboard/emotional-journey";
import type { fetchStudentEmotionalJourneyResponse } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useEmotionalJourney(adminId: string, userId: string) {
  return useQuery<fetchStudentEmotionalJourneyResponse | undefined>({
    queryKey: ["emotional-journey", userId],
    enabled: !!userId && !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentEmotionalJourney(userId, adminId),
  });
}
