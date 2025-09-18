import { useQuery } from "@tanstack/react-query";
import { fetchStudentsProgressDistribution } from "../../fetchers/admin-dashboard/admin";
import { ProgressDistributionApiResponse } from "@/types/data/admin";

export interface ProgressDistribution {
  beginner: number;
  advanced: number;
  pro: number;
}

export function useProgressDistribution() {
  return useQuery<ProgressDistributionApiResponse | undefined>({
    queryKey: ["progress-distribution"],
    enabled: true,
    staleTime: 60_000,
    queryFn: () => fetchStudentsProgressDistribution(),
  });
}
