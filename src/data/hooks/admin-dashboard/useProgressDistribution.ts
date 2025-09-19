import { useQuery } from "@tanstack/react-query";
import { fetchStudentsProgressDistribution } from "../../fetchers/admin-dashboard/admin";
import { useAuth } from "@/lib/useAuth";
import { ProgressDistributionApiResponse } from "@/types/data/admin";

export interface ProgressDistribution {
  beginner: number;
  advanced: number;
  pro: number;
}

export function useProgressDistribution() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<ProgressDistributionApiResponse | undefined>({
    queryKey: ["progress-distribution", adminId],
    enabled: !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchStudentsProgressDistribution(adminId),
  });
}
