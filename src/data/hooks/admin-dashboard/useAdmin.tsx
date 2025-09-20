import { fetchActiveStudents, fetchTotalSessions, fetchTotalStudents } from "@/data/fetchers/admin-dashboard/admin";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/useAuth";

const fiveMinutes = 5 * 60 * 1000;
export interface TotalStudentsPoint {
  month: string;
  userCount: number;
}
export interface TotalSessionsPoint {
  month: string;
  conversationCount: number;
}
export interface ActiveStudentsPoint {
  month: string;
  totalConversationCount: number;
}
export function useTotalStudents() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<TotalStudentsPoint[] | null>({
    queryKey: ["total-students", adminId],
    enabled: !!adminId,
    staleTime: fiveMinutes,
    queryFn: () => fetchTotalStudents(adminId),
  });
}
export function useTotalSessions() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<TotalSessionsPoint[] | null>({
    queryKey: ["total-sessions", adminId],
    enabled: !!adminId,
    staleTime: fiveMinutes,
    queryFn: () => fetchTotalSessions(adminId),
  });
}
export function useActiveStudents() {
  const { user } = useAuth();
  const adminId = user?.uid || "";
  return useQuery<ActiveStudentsPoint[] | null>({
    queryKey: ["active-students", adminId],
    enabled: !!adminId,
    staleTime: fiveMinutes,
    queryFn: () => fetchActiveStudents(adminId),
  });
}
