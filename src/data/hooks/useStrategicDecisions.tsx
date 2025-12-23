import { useQuery } from "@tanstack/react-query";
import { fetchStrategicDecisions } from "../fetchers/strategic-decision-fetchers";

export const useStrategicDecisionExtraction = (conversationId: string) => {
  return useQuery({
    queryKey: ["strategic-decisions", conversationId],
    queryFn: () => fetchStrategicDecisions(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};
