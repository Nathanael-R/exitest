import { useQuery } from '@tanstack/react-query';
import { CrmDescriptionData, CrmFollowUpTriggersData, CrmPersonaData, CrmScoringData, CrmTagsData } from '@/types/data/crm-types';
import { fetchCrmLeadDescription, fetchCrmLeadScores, fetchCrmPersonaMap, fetchCrmTags, fetchFollowUpTriggers } from '../fetchers/crm-fetchers';

export function useCrmTags(conversationId?: string) {
  return useQuery<CrmTagsData[]>({
    queryKey: ['crm', 'tags', conversationId],
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchCrmTags(conversationId as string),
  });
}

export function useCrmFollowUpTriggers(conversationId?: string) {
  return useQuery<CrmFollowUpTriggersData[] | null>({
    queryKey: ['crm', 'follow-up-triggers', conversationId],
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchFollowUpTriggers(conversationId as string),
  });
}

export function useCrmLeadScores(conversationId?: string) {
  return useQuery<CrmScoringData | null>({
    queryKey: ["crm", "scoring", conversationId],
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchCrmLeadScores(conversationId as string),
  });
}

export function useCrmLeadDescription(conversationId?: string) {
  return useQuery<CrmDescriptionData | null>({
    queryKey: ["crm", "description", conversationId],
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchCrmLeadDescription(conversationId as string),
  });
}

export function useCrmPersonaMap(conversationId?: string) {
  return useQuery<CrmPersonaData | null>({
    queryKey: ["crm", "persona-map", conversationId],
    enabled: !!conversationId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchCrmPersonaMap(conversationId as string),
  });
}

