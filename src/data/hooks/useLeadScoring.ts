import { useQuery } from "@tanstack/react-query";
import { fetchLeadScoring, LeadScoringData } from "../fetchers/crm-fetchers";

const fiveMinutes = 5 * 60 * 1000;

export function useLeadScoring(conversationId?: string, enabled: boolean = true) {
  return useQuery<LeadScoringData | null>({
    queryKey: ["crm", "lead-scoring", conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchLeadScoring(conversationId as string),
  });
}

export type { LeadScoringData };
