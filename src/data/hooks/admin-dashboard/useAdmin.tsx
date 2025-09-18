import { fetchActiveStudents, fetchTotalSessions, fetchTotalStudents } from "@/data/fetchers/admin-dashboard/admin";
import { useQuery } from "@tanstack/react-query";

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
  return useQuery<TotalStudentsPoint[] | null>({
    queryKey: ["total-students"],
    enabled: true,
    staleTime: fiveMinutes,
    queryFn: fetchTotalStudents,
  });
}
export function useTotalSessions() {
  return useQuery<TotalSessionsPoint[] | null>({
    queryKey: ["total-sessions"],
    enabled: true,
    staleTime: fiveMinutes,
    queryFn: fetchTotalSessions,
  });
}
export function useActiveStudents() {
  return useQuery<ActiveStudentsPoint[] | null>({
    queryKey: ["active-students"],
    enabled: true,
    staleTime: fiveMinutes,
    queryFn: fetchActiveStudents,
  });
}
