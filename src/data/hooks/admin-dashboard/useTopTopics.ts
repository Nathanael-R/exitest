import { fetchTopEmotions, fetchTopTopics } from "@/data/fetchers/admin-dashboard/topics";
import { TopEmotionsShown, TopTopicsDiscussed } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/useAuth";

export function useTopEmotions() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<TopEmotionsShown | undefined>({
    queryKey: ["top-emotions", adminId],
    enabled: !!adminId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchTopEmotions(adminId),
  });
}


export function useTopTopics() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<TopTopicsDiscussed | undefined>({
    queryKey: ["top-topics", adminId],
    enabled: !!adminId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchTopTopics(adminId),
  });
}
