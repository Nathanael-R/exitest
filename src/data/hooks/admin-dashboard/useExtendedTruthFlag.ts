
import { fetchExtendedTruthFlags } from "@/data/fetchers/admin-dashboard/extended-truth-flags";
import { ExtendedTruthFlagsItem } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";

export function useExtendedTruthFlags() {
  return useQuery<ExtendedTruthFlagsItem | null>({
    queryKey: ["extended-truth-flags"],
    enabled: true,
    staleTime: 5 * 60 * 1000,
    queryFn: fetchExtendedTruthFlags,
  });
}
