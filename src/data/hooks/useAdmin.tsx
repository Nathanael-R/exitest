import { useQuery } from "@tanstack/react-query";
import { fetchTotalStudents } from "../fetchers/admin";

const fiveMinutes = 5 * 60 * 1000;
export interface TotalStudentsPoint {
  month: string;
  userCount: number;
}
export function useTotalStudents() {
  return useQuery<TotalStudentsPoint[] | null>({
    queryKey: ["total-students"],
    enabled: true,
    staleTime: fiveMinutes,
    queryFn: fetchTotalStudents,
  });
}
