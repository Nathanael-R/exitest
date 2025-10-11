import { useStudentWeeklyEngagement } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
import type { fetchStudentWeeklyEngagementResponse } from "@/types/data/student";
import dayjs from "dayjs";
import React from "react";
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react";
import { useTranslation } from "react-i18next";

type DayRow = {
  label: string;
  date: Date;
  sessions: number;
  avgMinutesText: string;
  summary?: string;
};

function startOfWeekMonday(d: Date) {
  const date = new Date(d);
  const day = date.getDay(); // 0 Sun, 1 Mon, ...
  const diff = (day + 6) % 7; // 0 for Mon, 6 for Sun
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - diff);
  return date;
}

function formatRange(a: Date, b: Date) {
  return `${dayjs(a).format("D MMM, YYYY")} - ${dayjs(b).format("D MMM, YYYY")}`;
}

export default function WeeklyEngagementTable() {
  const { t, i18n } = useTranslation();
  const { data, isLoading, isError, isFetching } = useStudentWeeklyEngagement();

  const weekly = React.useMemo(() => {
    const first = (Array.isArray(data) ? data[0] : undefined) as
      | fetchStudentWeeklyEngagementResponse
      | undefined;
    return Array.isArray(first?.weeklyEngagement) ? first!.weeklyEngagement : [];
  }, [data]);

  // Group all entries by the Monday-start week key "YYYY-MM-DD"
  const weeksMap = React.useMemo(() => {
    const map = new Map<string, { start: Date; items: typeof weekly }>();
    for (const it of weekly) {
      const date = new Date(`${it.date}T00:00:00`);
      const start = startOfWeekMonday(date);
      const key = dayjs(start).format("YYYY-MM-DD");
      if (!map.has(key)) map.set(key, { start, items: [] as typeof weekly });
      map.get(key)!.items.push(it);
    }
    return map;
  }, [weekly]);

  const sortedWeeks = React.useMemo(() => {
    const arr = Array.from(weeksMap.values());
    return arr.sort((a, b) => b.start.getTime() - a.start.getTime()); // newest first
  }, [weeksMap]);

  const [page, setPage] = React.useState(0);
  React.useEffect(() => {
    if (page >= sortedWeeks.length) setPage(0);
  }, [sortedWeeks.length, page]);

  const active = sortedWeeks[page];
  const days: DayRow[] = React.useMemo(() => {
    if (!active) return [];
    const start = new Date(active.start);
    const formatter = new Intl.DateTimeFormat(i18n.language || undefined, {
      weekday: "long",
    });
    const rows: DayRow[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const label = formatter.format(d);
      const matches = active.items.filter((it) => it.date === dayjs(d).format("YYYY-MM-DD"));
      const sessions = matches.reduce((acc, it) => acc + (it.count || 0), 0);
      const totalMinutes = matches.reduce((acc, it) => acc + (it.totalMinutes || 0), 0);
      const avg = sessions > 0 ? Math.round(totalMinutes / sessions) : 0;
      const avgMinutesText = sessions > 0 ? `${avg} ${t("student.minutes", "minutes")}` : "-";
      rows.push({ label, date: d, sessions, avgMinutesText, summary: undefined });
    }
    return rows;
  }, [active, i18n.language, t]);

  const totalWeeks = sortedWeeks.length || 1;
  const weekIndexHuman = Math.min(page + 1, totalWeeks);
  const rangeText = active
    ? formatRange(active.start, new Date(new Date(active.start).setDate(active.start.getDate() + 6)))
    : "";

  return (
    <div className="w-full rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl text-white p-4 md:p-6">
      <div className="text-xl md:text-2xl font-orbitron mb-4">{t("admin.weeklyEngagement.title", "Weekly Engagement")}</div>

      {isError ? (
        <div className="p-4 text-center text-red-300">{t("student.couldNotLoad", "Couldn't get data")}</div>
      ) : isLoading || isFetching ? (
        <div className="p-6 text-center text-white/70">{t("common.loading", "Loading…")}</div>
      ) : !active ? (
        <div className="p-4 text-center text-white/60">{t("student.noDataFound", "No data found")}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm md:text-base border-separate border-spacing-y-2">
            <thead>
              <tr className="text-white/80">
                <th className="px-4 py-3 rounded-l-xl bg-white/5 border border-white/10">{t("student.day", "Day")}</th>
                <th className="px-4 py-3 bg-white/5 border-t border-b border-white/10">{t("student.session", "Session")}</th>
                <th className="px-4 py-3 bg-white/5 border-t border-b border-white/10">{t("student.avgDuration", "Average Duration")}</th>
                <th className="px-4 py-3 rounded-r-xl bg-white/5 border border-white/10">{t("student.summary", "Summary")}</th>
              </tr>
            </thead>
            <tbody>
              {days.map((row, idx) => (
                <tr key={idx} className="">
                  <td className="px-4 py-4 rounded-l-xl bg-black/20 border border-white/10">{row.label}</td>
                  <td className="px-4 py-4 bg-black/20 border-t border-b border-white/10">{row.sessions}</td>
                  <td className="px-4 py-4 bg-black/20 border-t border-b border-white/10">{row.avgMinutesText}</td>
                  <td className="px-4 py-4 rounded-r-xl bg-black/20 border border-white/10">{row.summary || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between mt-4 text-white/80">
            <div>{rangeText}</div>
            <div className="flex items-center gap-2">
              <span className="mr-2">{t("student.weekOf", "Week")} {weekIndexHuman} {t("student.of", "of")} {totalWeeks}</span>
              <div className="flex items-center gap-2">
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage(0)}
                  disabled={page === 0}
                  aria-label={t("common.first", "First")}
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  aria-label={t("common.prev", "Previous")}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage((p) => Math.min(totalWeeks - 1, p + 1))}
                  disabled={page >= totalWeeks - 1}
                  aria-label={t("common.next", "Next")}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage(totalWeeks - 1)}
                  disabled={page >= totalWeeks - 1}
                  aria-label={t("common.last", "Last")}
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
