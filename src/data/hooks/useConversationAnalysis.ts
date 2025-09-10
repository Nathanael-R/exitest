import { useQuery } from '@tanstack/react-query';
import {
  fetchNeedsObjectionsIdeas,
  fetchEmotionalHighlights,
  fetchProtocolData,
  fetchFollowUpRecommendations,
  NeedsObjectionsIdeas,
  EmotionalHighlightsData,
  ProtocolData,
  FollowUpData
} from '../fetchers/conversation-analysis-fetchers';

const fiveMinutes = 5 * 60 * 1000;

export function useNeedsObjectionsIdeas(conversationId?: string, enabled: boolean = true) {
  return useQuery<NeedsObjectionsIdeas | null>({
    queryKey: ['conversation','needs-objections-ideas', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchNeedsObjectionsIdeas(conversationId as string)
  });
}

export function useEmotionalHighlights(conversationId?: string, enabled: boolean = true) {
  return useQuery<EmotionalHighlightsData | null>({
    queryKey: ['conversation','emotional-highlights', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchEmotionalHighlights(conversationId as string)
  });
}

export function useProtocolData(conversationId?: string, enabled: boolean = true) {
  return useQuery<ProtocolData | null>({
    queryKey: ['conversation','protocol', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchProtocolData(conversationId as string)
  });
}

export function useFollowUpRecommendations(conversationId?: string, enabled: boolean = true) {
  return useQuery<FollowUpData | null>({
    queryKey: ['conversation','follow-up', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchFollowUpRecommendations(conversationId as string)
  });
}
