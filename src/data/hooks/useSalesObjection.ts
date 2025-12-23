import { useQuery } from '@tanstack/react-query';
import { fetchWaveform, fetchFollowUp, fetchObjectionAnalysis, WaveformItem, FollowUpDataNorm, ObjectionAnalysisData } from '../fetchers/sales-objection-fetchers';

const fiveMinutes = 5 * 60 * 1000;

export function useWaveform(conversationId?: string, enabled: boolean = true) {
  return useQuery<WaveformItem[]>({
    queryKey: ['sales-objection','waveform', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchWaveform(conversationId as string)
  });
}

export function useFollowUp(conversationId?: string, enabled: boolean = true) {
  return useQuery<FollowUpDataNorm | null>({
    queryKey: ['sales-objection','follow-up', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchFollowUp(conversationId as string)
  });
}

export function useObjectionAnalysis(conversationId?: string, enabled: boolean = true) {
  return useQuery<ObjectionAnalysisData[]>({
    queryKey: ['sales-objection','objection-analysis', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: fiveMinutes,
    queryFn: () => fetchObjectionAnalysis(conversationId as string)
  });
}
