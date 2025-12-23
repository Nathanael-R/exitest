import { useQuery } from "@tanstack/react-query";
import {
  fetchBodyLanguage,
  fetchDetectionUncertainty,
  fetchLearningFlow,
  fetchSalesEmotional,
  type BodyLanguageData,
  type DetectionUncertaintyResponse,
  type LearningFlowData,
  type SalesEmotionalResponse,
} from "../fetchers/training-fetchers";

const fiveMinutes = 5 * 60 * 1000;

export const useBodyLanguage = (conversationId?: string) =>
  useQuery<BodyLanguageData>({
    queryKey: ["training", "body-language", conversationId],
    queryFn: () => fetchBodyLanguage(conversationId as string),
    enabled: !!conversationId,
    staleTime: fiveMinutes,
  });

export const useDetectionUncertainty = (conversationId?: string) =>
  useQuery<DetectionUncertaintyResponse>({
    queryKey: ["training", "detection-uncertainty", conversationId],
    queryFn: () => fetchDetectionUncertainty(conversationId as string),
    enabled: !!conversationId,
    staleTime: fiveMinutes,
  });

export const useLearningFlow = (conversationId?: string) =>
  useQuery<LearningFlowData[]>({
    queryKey: ["training", "learning-flow", conversationId],
    queryFn: () => fetchLearningFlow(conversationId as string),
    enabled: !!conversationId,
    staleTime: fiveMinutes,
  });

export const useSalesEmotional = (conversationId?: string) =>
  useQuery<SalesEmotionalResponse>({
    queryKey: ["training", "sales-emotional", conversationId],
    queryFn: () => fetchSalesEmotional(conversationId as string),
    enabled: !!conversationId,
    staleTime: fiveMinutes,
  });
