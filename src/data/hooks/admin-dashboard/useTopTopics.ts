import { fetchTopEmotions, fetchTopTopics } from "@/data/fetchers/admin-dashboard/topics";
import { TopEmotionsShown, TopTopicsDiscussed } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";

export function useTopEmotions() {
  return useQuery<TopEmotionsShown | undefined>({
    queryKey: ["top-emotions"],
    enabled: true,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchTopEmotions(),
  });
}


export function useTopTopics() {
  return useQuery<TopTopicsDiscussed | undefined>({
    queryKey: ["top-topics"],
    enabled: true,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchTopTopics(),
  });
}
