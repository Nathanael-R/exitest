import { useQuery } from '@tanstack/react-query';
import { fetchCrmTags, fetchCrmAutomation, CrmAutomationDataRaw, CrmTagsData } from '../fetchers/crm-fetchers';

const fiveMinutes = 5 * 60 * 1000;

export function useCrmTags(conversationId?: string, enabled: boolean = true) {
  return useQuery<CrmTagsData>({
    queryKey: ['crm','tags', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchCrmTags(conversationId as string),
  });
}

export function useCrmAutomation(conversationId?: string, enabled: boolean = true) {
  return useQuery<CrmAutomationDataRaw | null>({
    queryKey: ['crm','automation', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchCrmAutomation(conversationId as string),
  });
}
