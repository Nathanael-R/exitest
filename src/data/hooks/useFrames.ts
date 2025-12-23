import { useQuery } from '@tanstack/react-query';
import { fetchConversationFrames, FrameItem } from '../fetchers/frames';

interface UseFramesOptions {
  conversationId?: string;
  enabled?: boolean;
  apiUrl?: string;
  timeoutMs?: number;
}

export function useFrames({ conversationId, enabled = true, apiUrl, timeoutMs }: UseFramesOptions) {
  const query = useQuery<FrameItem[]>({
    queryKey: ['conversation-frames', conversationId],
    enabled: !!conversationId && enabled,
    staleTime: 60_000,
    queryFn: () => {
      if (!conversationId) return Promise.resolve([]);
      return fetchConversationFrames(conversationId, { apiUrl, timeoutMs });
    },
  });

  return {
    frames: query.data ?? [],
    isLoading: query.isLoading || query.isFetching,
    error: query.error ? (query.error as Error).message : null,
    refetch: query.refetch,
  };
}