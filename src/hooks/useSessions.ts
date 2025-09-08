import { useQuery } from "@tanstack/react-query";
import { differenceInMinutes, differenceInSeconds, format, parseISO } from "date-fns";
import { fetchSessions } from "@/api/conversation";
import type { ApiSession, Session } from "@/api/types";

const mapToSession = (session: ApiSession): Session => {
  let duration = "00:00";
  if (session.timeOfStart && session.timeOfEnd) {
    const start = new Date(session.timeOfStart);
    const end = new Date(session.timeOfEnd);
    const minutes = differenceInMinutes(end, start);
    const seconds = differenceInSeconds(end, start) % 60;
    duration = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }

  const date = session.timeOfStart
    ? format(parseISO(session.timeOfStart), "yyyy-MM-dd")
    : format(new Date(), "yyyy-MM-dd");

  const status: Session["status"] = session.hasConversationEnded ? "Completed" : "In progress";

  let summary = "No analysis available";
  if (session.analysis) {
    const maxLength = 60;
    summary = session.analysis.length > maxLength
      ? `${session.analysis.substring(0, maxLength)}...`
      : session.analysis;
  }

  return {
    id: session.conversationId,
    summary,
    duration,
    status,
    date,
    fullAnalysis: session.analysis || "",
    displayName: session.displayName || "Unknown User",
    email: session.email || "",
  };
};

export const useSessions = () => {
  return useQuery<Session[], Error>({
    queryKey: ["sessions"],
    queryFn: async () => {
      const data = await fetchSessions();
      return data.map(mapToSession);
    },
    staleTime: 60_000,
  });
};

export type { Session };