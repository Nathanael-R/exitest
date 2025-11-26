import { useQuery } from "@tanstack/react-query";
import {
  fetchDeceptionProbability,
  fetchHiddenEmotions,
  fetchStressDynamics,
  type StressAnalysisData,
  type DeceptionProbabilityData,
  type HiddenEmotionsData,
  ObjectionAuthenticityData,
  fetchObjectionAuthenticity,
  SpeechConvictionData,
  fetchSpeechConvictionAnalysis,
} from "../fetchers/extended-truth-matrix-fetchers";

export const useDeceptionProbability = (conversationId: string) => {
  return useQuery<DeceptionProbabilityData>({
    queryKey: ["deception-probability", conversationId],
    queryFn: () => fetchDeceptionProbability(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};

export const useHiddenEmotions = (conversationId: string) => {
  return useQuery<HiddenEmotionsData[]>({
    queryKey: ["hidden-emotions", conversationId],
    queryFn: () => fetchHiddenEmotions(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};

export const useStressAnalysis = (conversationId: string) => {
  return useQuery<StressAnalysisData>({
    queryKey: ["stress-analysis", conversationId],
    queryFn: () => fetchStressDynamics(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};

export const useObjectionAuthenticity = (conversationId: string) => {
  return useQuery<ObjectionAuthenticityData>({
    queryKey: ["objection-authenticity", conversationId],
    queryFn: () => fetchObjectionAuthenticity(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};

export const useSpeechConvictionAnalysis = (conversationId: string) => {
  return useQuery<SpeechConvictionData>({
    queryKey: ["speech-conviction-analysis", conversationId],
    queryFn: () => fetchSpeechConvictionAnalysis(conversationId),
    staleTime: 5 * 60 * 1000,
    enabled: !!conversationId,
  });
};
