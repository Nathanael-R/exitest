import type { ApiSession, Session } from "@/api/types";
import { fetchStudentSessions } from "@/data/fetchers/student-dashboard/student-sessions";
import { useQuery } from "@tanstack/react-query";
import { differenceInSeconds, format, parseISO } from "date-fns";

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

  const startedAt = baseStart.toISOString();
  const date = format(baseStart, "yyyy-MM-dd");
  const time = format(baseStart, "HH:mm");

  const status: Session["status"] = session.hasConversationEnded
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
    startedAt,
  };
};

export const useStudentSessions = (user_id: string) => {
  return useQuery<Session[], Error>({
    queryKey: ["student-sessions", user_id],
    queryFn: async () => {
      const data = await fetchStudentSessions(user_id);
      return data.map(mapToSession);
    },
    staleTime: 5 * 60 * 1000, 
  });
};

export type { Session };

