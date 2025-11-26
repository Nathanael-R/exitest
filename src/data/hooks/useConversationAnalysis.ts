import { useQuery } from '@tanstack/react-query';
import {
  fetchNeedsObjectionsIdeas,
  fetchEmotionalHighlights,
  fetchProtocolData,
  fetchFollowUpRecommendations,
  NeedsObjectionsIdeas,
  EmotionalHighlightsData,
  ProtocolData,
  FollowUpData,
  ConversationPersona
} from '../fetchers/conversation-analysis-fetchers';

const fiveMinutes = 5 * 60 * 1000;

export function useNeedsObjectionsIdeas(
  conversationId?: string,
  persona?: ConversationPersona,
  enabled: boolean = true
) {
  return useQuery<NeedsObjectionsIdeas | null>({
    queryKey: ['conversation','needs-objections-ideas', conversationId, persona],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchNeedsObjectionsIdeas(conversationId as string, persona)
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

export function useFollowUpRecommendations(
  conversationId?: string,
  persona?: ConversationPersona,
  enabled: boolean = true
) {
  return useQuery<FollowUpData | null>({
    queryKey: ['conversation','follow-up', conversationId, persona],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchFollowUpRecommendations(conversationId as string, persona)
  });
}
