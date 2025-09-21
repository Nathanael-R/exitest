import { fetchStudentMilestones } from "@/data/fetchers/student-dashboard/milestones";
import { StudentMilestoneBadges } from "@/types/data/student";
import { useQuery } from "@tanstack/react-query";
export function useMilestones(userId: string) {
  return useQuery<StudentMilestoneBadges[] | undefined>({
    queryKey: ["milestones", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentMilestones(userId),
  });
}
