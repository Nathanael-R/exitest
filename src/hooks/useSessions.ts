import { fetchStudentSessions } from "@/api/conversation";
import type { ApiSession, Session, StudentSessionResponse } from "@/api/types";
import { useAuth } from "@/lib/useAuth";
import { useQuery } from "@tanstack/react-query";
import {
  differenceInSeconds,
  format,
  parseISO,
} from "date-fns";

const mapToSession = (session: ApiSession): Session => {
  let duration = "0:00";
  if (session.timeOfStart && session.timeOfEnd) {
    const start = new Date(session.timeOfStart);
    const end = new Date(session.timeOfEnd);
    const totalSeconds = Math.max(0, differenceInSeconds(end, start));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    duration =
      hours > 0
        ? `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`
        : `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }
  
  let baseStart = session.timeOfStart ? parseISO(session.timeOfStart) : new Date();
  if (Number.isNaN(baseStart.getTime())) {
    baseStart = new Date();
  }

  const date = format(baseStart, "yyyy-MM-dd");
  const time = format(baseStart, "HH:mm");

  const status: Session["status"] = session.timeOfEnd
    ? "Completed"
    : "In progress";

  let summary = "No analysis available";
  if (session.analysis) {
    const maxLength = 60;
    summary =
      session.analysis.length > maxLength
        ? `${session.analysis.substring(0, maxLength)}...`
        : session.analysis;
  }

  return {
    id: session.conversationId,
    summary,
    duration,
    status,
    date,
    time,
    fullAnalysis: session.analysis || "",
    displayName: session.displayName || "Unknown User",
    email: session.email || "",
  };
};

export const useSessions = () => {
  const { user } = useAuth();
  const userId = user?.uid || "";
  return useQuery<Session[], Error>({
    queryKey: ["sessions", userId],
    enabled: !!userId,
    queryFn: async () => {
      const data: StudentSessionResponse = await fetchStudentSessions(userId);
      // Be defensive: ensure output is an array of ApiSession-like objects before mapping
      const out: unknown = (data as StudentSessionResponse)?.output;
      const rawList: unknown[] = Array.isArray(out) ? out : [];
      const isApiSession = (s: unknown): s is ApiSession =>
        !!s && typeof s === "object" && typeof (s as { conversationId?: unknown }).conversationId === "string";
      const list = rawList.filter(isApiSession);
      return list.map(mapToSession);
    },
    staleTime: 5 * 10 * 6000,
  });
};

export type { Session };

