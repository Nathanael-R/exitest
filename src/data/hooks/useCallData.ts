import { useQuery } from '@tanstack/react-query';
import { getCallData } from '../fetchers/get-call-data';

export function useCallData(callId: string) {
  return useQuery({
    queryKey: ['call-data', callId],
    queryFn: () => getCallData(callId),
    enabled: !!callId,
  });
}
