import { fetchEmotionalTrend } from "@/data/fetchers/admin-dashboard/emotional-trend";
import { EmotionalTrend } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/useAuth";
export function useEmotionalTrend() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<EmotionalTrend[] | undefined>({
    queryKey: ["emotional-trend", adminId],
    enabled: !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchEmotionalTrend(adminId),
  });
}
