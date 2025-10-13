import { useMemo, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchStudentSessionsEmotions } from "@/data/fetchers/student-dashboard/sessions-emotions";
import type {
  FetchStudentSessionsEmotionsResponse,
  StudentSessionEmotionsItem,
} from "@/types/data/student";

export type SessionsWindow = 7 | 14;

export function useSessionsEmotions(userId: string) {
  const [windowSize, setWindowSize] = useState<SessionsWindow>(7);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const query = useQuery<FetchStudentSessionsEmotionsResponse | undefined>({
    queryKey: ["sessions-emotions", userId],
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchStudentSessionsEmotions(userId),
  });

  const ordered = useMemo(() => {
    const raw = Array.isArray(query.data) ? query.data : [];
    const arr = [...raw];
    arr.sort(
      (a, b) =>
        new Date(a.timeOfStart).getTime() - new Date(b.timeOfStart).getTime()
    );
    return arr;
  }, [query.data]);

  const sessions = useMemo(() => {
    const sliceCount = Math.min(windowSize, ordered.length || 0);
    const windowed = sliceCount ? ordered.slice(-sliceCount) : [];
    // Only keep sessions that have at least one emotion with a positive count/percentage
    return windowed.filter(
      (s) =>
        Array.isArray(s.emotions) &&
        s.emotions.some((e) => {
          const pct = typeof e.percentage === "number" ? e.percentage : 0;
          const cnt = typeof e.count === "number" ? e.count : 0;
          return pct > 0 || cnt > 0;
        })
    );
  }, [ordered, windowSize]);

  useEffect(() => {
    // default to the latest session when data/window changes
    if (sessions.length) {
      setSelectedIndex(sessions.length - 1);
    } else {
      setSelectedIndex(0);
    }
  }, [sessions.length]);

  const normPercent = (p: number) => (p <= 1 ? p * 100 : p);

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
      .map((e) => ({ ...e, percentage: normPercent(e.percentage) }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 3)
      .map((e) => ({ name: e.emotion, value: Math.round(e.percentage) }));
  }, [selectedSession]);

  return {
    query,
    windowSize,
    setWindowSize,
    sessions,
    highestPerSession,
    selectedIndex: clampedSelectedIndex,
    setSelectedIndex,
    top3,
  } as const;
}

export default useSessionsEmotions;
