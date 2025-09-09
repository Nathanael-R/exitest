import { useQuery } from "@tanstack/react-query";
import {
  fetchDeceptionProbability,
  fetchHiddenEmotions,
  fetchStressDynamics,
} from "../fetchers/extended-truth-matrix-fetchers";

export const useDeceptionProbability = (conversationId: string) => {
  return useQuery({
    queryKey: ["deception-probability", conversationId],
    queryFn: () => fetchDeceptionProbability(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};

export const useHiddenEmotions = (conversationId: string) => {
  return useQuery({
    queryKey: ["hidden-emotions", conversationId],
    queryFn: () => fetchHiddenEmotions(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};

export const useStressAnalysis = (conversationId: string) => {
  return useQuery({
    queryKey: ["stress-analysis", conversationId],
    queryFn: () => fetchStressDynamics(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};
