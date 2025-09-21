import { fetchAllStudents } from "@/data/fetchers/admin-dashboard/all-students";
import { useAuth } from "@/lib/useAuth";
import { AllStudentsProps } from "@/types/data/admin";
import { useQuery } from "@tanstack/react-query";
export function useAllStudents() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<AllStudentsProps[] | undefined>({
    queryKey: ["all-students", adminId],
    enabled: !!adminId,
    staleTime: 60_000,
    queryFn: () => fetchAllStudents(adminId),
  });
}
