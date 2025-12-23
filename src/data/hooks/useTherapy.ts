import { useQuery } from "@tanstack/react-query";
import {
  fetchStressAnxiety,
  fetchEmotionalPatterns,
  fetchLongTermProgress,
  fetchPromptSuggestions,
  fetchAvatarReactions,
  fetchEmotionalIntensity,
  type StressAnxietyData,
  type EmotionalPatternsData,
  type LongTermProgressApiResponse,
  type PromptSuggestion,
  type AvatarReactionRow,
  type EmotionalIntensityResponse,
} from "../fetchers/therapy-fetchers";
import { ConversationPersona } from "../fetchers/conversation-analysis-fetchers";

export const useStressAnxiety = (conversationId?: string) =>
  useQuery<StressAnxietyData[]>({
    queryKey: ["therapy", "stress-anxiety", conversationId],
    queryFn: () => fetchStressAnxiety(conversationId as string),
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
  });

export const useEmotionalPatterns = (conversationId?: string) =>
  useQuery<EmotionalPatternsData[]>({
    queryKey: ["therapy", "emotional-patterns", conversationId],
    queryFn: () => fetchEmotionalPatterns(conversationId as string),
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
  });

export const useEmotionalIntensity = (conversationId?: string) =>
  useQuery<EmotionalIntensityResponse[]>({
    queryKey: ["therapy", "emotional-intensity", conversationId],
    queryFn: () => fetchEmotionalIntensity(conversationId as string),
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
  });

export const useLongTermProgress = (
  conversationId?: string,
  sessionNumber: number = 10
) =>
  useQuery<LongTermProgressApiResponse[]>({
    queryKey: ["therapy", "long-term", conversationId, sessionNumber],
    queryFn: () => fetchLongTermProgress(conversationId as string, sessionNumber),
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
  });

export const usePromptSuggestions = (conversationId?: string, persona?: ConversationPersona) =>
  useQuery<PromptSuggestion[]>({
    queryKey: ["therapy", "prompt-suggestions", conversationId, persona],
    queryFn: () => fetchPromptSuggestions(conversationId as string, persona),
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
  });

export const useAvatarReactions = (conversationId?: string) =>
  useQuery<AvatarReactionRow[]>({
    queryKey: ["therapy", "avatar-reactions", conversationId],
    queryFn: () => fetchAvatarReactions(/* conversationId as string */),
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
  });
