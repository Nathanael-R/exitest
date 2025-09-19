import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sendCallData } from '../fetchers/send-call-data';

export function useSendCallData(callId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationKey: ['send-call-data', callId],
    mutationFn: (body: unknown) => sendCallData(callId, body),
    onSuccess: async () => {
      // Optionally refresh related data
      await qc.invalidateQueries({ queryKey: ['call-data', callId] });
    },
  });
}
