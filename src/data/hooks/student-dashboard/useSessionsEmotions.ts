import { useMemo, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchStudentSessionsEmotions } from "@/data/fetchers/student-dashboard/sessions-emotions";
import type {
  FetchStudentSessionsEmotionsResponse,
  StudentSessionEmotionsItem,
} from "@/types/data/student";

export type SessionsWindow = number;

const MAX_SESSIONS_TO_DISPLAY = 7;

const toNumber = (value: unknown) => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

const normPercent = (value: unknown) => {
  const numeric = toNumber(value);
  return numeric <= 1 ? numeric * 100 : numeric;
};

export function useSessionsEmotions(userId: string) {
  const [windowSize, setWindowSize] = useState<SessionsWindow>(
    MAX_SESSIONS_TO_DISPLAY
  );
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const query = useQuery<FetchStudentSessionsEmotionsResponse[] | undefined>({
    queryKey: ["sessions-emotions", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentSessionsEmotions(userId),
  });

  const ordered = useMemo(() => {
    const arr = (query.data && Array.isArray(query.data)) ? query.data : [];
    arr.sort(
      (a, b) =>
        new Date(a.timeOfStart).getTime() - new Date(b.timeOfStart).getTime()
    );
    return arr;
  }, [query.data]);

  const normalizedSessions = useMemo(() => {
    return ordered.map((session) => {
      const normalizedEmotions: StudentSessionEmotionsItem["emotions"] = [];

      if (Array.isArray(session?.emotions)) {
        for (const emotion of session.emotions) {
          const emotionName =
            typeof emotion?.emotion === "string"
              ? emotion.emotion.trim()
              : "";
          const percentageValue = normPercent(emotion?.percentage ?? 0);

          if (!emotionName || percentageValue <= 0) {
            continue;
          }

          const countValue =
            typeof emotion?.count === "number" ||
            typeof emotion?.count === "string"
              ? emotion.count
              : null;

          normalizedEmotions.push({
            emotion: emotionName,
            count: countValue,
            percentage: percentageValue,
          });
        }
      }

      return {
        ...session,
        emotions: normalizedEmotions,
      } satisfies StudentSessionEmotionsItem;
    });
  }, [ordered]);

  const usableSessions = useMemo(
    () =>
      normalizedSessions.filter(
        (session) =>
          Array.isArray(session.emotions)
      ),
    [normalizedSessions]
  );

  const availableSessionsCount = usableSessions.length;

  const effectiveWindowSize = useMemo(() => {
    if (availableSessionsCount === 0) {
      return 0;
    }

    if (availableSessionsCount > MAX_SESSIONS_TO_DISPLAY) {
      return Math.min(windowSize, MAX_SESSIONS_TO_DISPLAY);
    }

    return Math.min(windowSize, availableSessionsCount);
  }, [availableSessionsCount, windowSize]);

  // Only initialize windowSize once when sessions are first available
  const [hasInitialized, setHasInitialized] = useState(false);
  
  useEffect(() => {
    if (availableSessionsCount === 0) {
      return;
    }

    // Only set initial window size once
    if (!hasInitialized) {
      const desiredSize = Math.min(
        availableSessionsCount,
        MAX_SESSIONS_TO_DISPLAY
      );
      setWindowSize(desiredSize);
      setHasInitialized(true);
    }
  }, [availableSessionsCount, hasInitialized]);


  const sessions = useMemo(() => {
    return effectiveWindowSize
      ? usableSessions.slice(-effectiveWindowSize)
      : [];
  }, [effectiveWindowSize, usableSessions]);

  useEffect(() => {
    if (sessions.length) {
      setSelectedIndex(sessions.length - 1);
    } else {
      setSelectedIndex(0);
    }
  }, [sessions.length]);

  const highestPerSession = useMemo(
    () =>
      sessions.map((s) => {
        const top = [...s.emotions]
          .map((e) => ({ ...e, percentage: normPercent(e.percentage) }))
          .sort((a, b) => b.percentage - a.percentage)[0];
        return {
          emotion: top?.emotion ?? "",
          percentage: Math.round(top?.percentage ?? 0),
          timeOfStart: s.timeOfStart,
        };
      }),
    [sessions]
  );

  const clampedSelectedIndex = Math.min(
    Math.max(selectedIndex, 0),
    Math.max(sessions.length - 1, 0)
  );

  const selectedSession: StudentSessionEmotionsItem | undefined =
    sessions[clampedSelectedIndex];

  const top3 = useMemo(() => {
    if (!selectedSession) return [] as { name: string; value: number }[];
    return [...selectedSession.emotions]
      .map((e) => ({ name: e.emotion, value: Math.round(normPercent(e.percentage)) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [selectedSession]);

  return {
    query,
    windowSize: effectiveWindowSize,
    setWindowSize,
    sessions,
    highestPerSession,
    selectedIndex: clampedSelectedIndex,
    setSelectedIndex,
    top3,
    availableSessionsCount,
    displayedSessionsCount: effectiveWindowSize,
  } as const;
}

export default useSessionsEmotions;
