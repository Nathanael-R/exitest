import { EmotionalDataPoint } from "@/components/conversation-analysis/ConversationDetailContent";
import { fetchStudentEmotionalJourney } from "@/data/fetchers/student-dashboard/emotional-journey";
import { useQuery } from "@tanstack/react-query";
export function useEmotionalJourney(adminId: string, userId: string) {
  return useQuery<EmotionalDataPoint | undefined>({
    queryKey: ["emotional-journey", userId],
    enabled: !!userId && !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentEmotionalJourney(userId, adminId),
  });
}
