import { useQuery } from '@tanstack/react-query';
import {
  fetchBehaviorTimeline,
  fetchVisualSummaries,
  fetchObjectRecognition,
  type BehaviorTimelineItem,
  type VisualSummaryItem,
  type ObjectRecognitionItem,
} from '../fetchers/observation-fetchers';

const fiveMinutes = 5 * 60 * 1000;

export function useBehaviorTimeline(conversationId?: string, enabled: boolean = true) {
  return useQuery<BehaviorTimelineItem[]>({
    queryKey: ['observation', 'behavior-timeline', conversationId],
    queryFn: () => fetchBehaviorTimeline(conversationId as string),
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
  });
}

export function useVisualSummaries(conversationId?: string, enabled: boolean = true) {
  return useQuery<VisualSummaryItem[]>({
    queryKey: ['observation', 'visual-summaries', conversationId],
    queryFn: () => fetchVisualSummaries(conversationId as string),
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
  });
}

export function useObjectRecognition(conversationId?: string, enabled: boolean = true) {
  return useQuery<ObjectRecognitionItem[]>({
    queryKey: ['observation', 'object-recognition', conversationId],
    queryFn: () => fetchObjectRecognition(conversationId as string),
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
  });
}
