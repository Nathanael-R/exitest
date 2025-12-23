
import { fetchExtendedTruthFlags } from "@/data/fetchers/admin-dashboard/extended-truth-flags";
import { ExtendedTruthFlagsItem } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/useAuth";

export function useExtendedTruthFlags() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<ExtendedTruthFlagsItem | null>({
    queryKey: ["extended-truth-flags", adminId],
    enabled: !!adminId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchExtendedTruthFlags(adminId),
  });
}
