import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Calendar,
  Clock,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";
import { useStudentWeeklyEngagement } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
type Locale = "en" | "de" | "es";
interface L {
  en: string;
  de: string;
  es: string;
}
const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split("-")[0];
  return l === "de" ? "de" : l === "es" ? "es" : "en";
};
const tr = (s: L, locale: Locale) => s[locale];

const T = {
  title: {
    en: "Weekly Engagement",
    de: "Wöchentliches Engagement",
    es: "Compromiso Semanal",
  },
  subtitle: {
    en: "Activity heatmap",
    de: "Aktivitäts-Heatmap",
    es: "Mapa de actividad",
  },
  sessions: { en: "Sessions", de: "Sessions", es: "Sesiones" },
  session: { en: "session", de: "Session", es: "sesión" },
  totalTime: { en: "Total Time", de: "Gesamtzeit", es: "Tiempo Total" },
  activeDays: { en: "Active Days", de: "Aktive Tage", es: "Días Activos" },
  today: { en: "Today", de: "Heute", es: "Hoy" },
  less: { en: "Less", de: "Weniger", es: "Menos" },
  more: { en: "More", de: "Mehr", es: "Más" },
};

const DAYS = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  es: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
};

const getIntensityClass = (sessions: number) => {
  if (sessions === 0) return "bg-slate-800/50 border-slate-700/30";
  if (sessions === 1)
    return "bg-emerald-900/40 border-emerald-700/30 shadow-sm shadow-emerald-500/10";
  if (sessions === 2)
    return "bg-emerald-800/50 border-emerald-600/40 shadow-md shadow-emerald-500/20";
  if (sessions === 3)
    return "bg-emerald-700/60 border-emerald-500/50 shadow-lg shadow-emerald-500/30";
  return "bg-emerald-600/70 border-emerald-400/60 shadow-xl shadow-emerald-400/40";
};

export default function StudentWeeklyEngagement() {
  const { i18n } = useTranslation();
  const locale = getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const [weekOffset, setWeekOffset] = useState(0);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const { data: backendResponse, isLoading } = useStudentWeeklyEngagement();

  // Process backend data - the API returns an array, get the first item
  const backendData = useMemo(() => {
    if (!backendResponse || !Array.isArray(backendResponse) || backendResponse.length === 0) {
      return null;
    }
    return backendResponse[0];
  }, [backendResponse]);

  const weekData = useMemo(() => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + weekOffset * 7);
    startOfWeek.setHours(0, 0, 0, 0);

    const days: Record<
      number,
      { date: string; sessions: number; totalMinutes: number }
    > = {};
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      days[i] = {
        date: d.toISOString().split("T")[0],
        sessions: 0,
        totalMinutes: 0,
      };
    }

    if (backendData?.weeklyEngagement) {
      backendData.weeklyEngagement.forEach((item: any) => {
        const itemDate = new Date(item.date);
        const dayOfWeek = itemDate.getDay();
        if (days[dayOfWeek]) {
          days[dayOfWeek].sessions = item.count;
          days[dayOfWeek].totalMinutes = item.totalMinutes || 0;
        }
      });
    }

    const stats = Object.values(days).reduce(
      (acc, d) => ({
        totalSessions: acc.totalSessions + d.sessions,
        totalMinutes: acc.totalMinutes + d.totalMinutes,
        activeDays: acc.activeDays + (d.sessions > 0 ? 1 : 0),
      }),
      { totalSessions: 0, totalMinutes: 0, activeDays: 0 }
    );

    return { weekStart: startOfWeek.toISOString().split("T")[0], days, stats };
  }, [backendData, weekOffset]);

  const formatWeekRange = () => {
    const start = new Date(weekData.weekStart);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    const localeStr = { en: "en-US", de: "de-DE", es: "es-ES" }[locale];
    return `${start.toLocaleDateString(localeStr, {
      month: "short",
      day: "numeric",
    })} - ${end.toLocaleDateString(localeStr, {
      month: "short",
      day: "numeric",
    })}`;
  };

  return (
    <div className="size-full">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 backdrop-blur-xl border border-slate-700/40 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800/20 via-transparent to-slate-950/40" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

        <div className="relative px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 blur-lg opacity-50" />
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Calendar className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {tr(T.title, locale)}
              </h2>
              <p className="text-xs text-slate-400">{tr(T.subtitle, locale)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWeekOffset((prev) => prev - 1)}
              className="w-8 h-8 rounded-lg bg-slate-700/50 hover:bg-slate-700 flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4 text-slate-400" />
            </button>
            <span className="text-sm text-slate-300 min-w-[140px] text-center font-medium">
              {formatWeekRange()}
            </span>
            <button
              onClick={() => setWeekOffset((prev) => Math.min(0, prev + 1))}
              disabled={weekOffset >= 0}
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${weekOffset < 0
                  ? "bg-slate-700/50 hover:bg-slate-700"
                  : "bg-slate-800/30 cursor-not-allowed"
                }`}
            >
              <ChevronRight
                className={`w-4 h-4 ${weekOffset < 0 ? "text-slate-400" : "text-slate-600"
                  }`}
              />
            </button>
          </div>
        </div>

        <div className="relative px-5 py-5">
          {isLoading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {DAYS[locale].map((day, i) => (
                  <div key={`label-${i}`} className="text-center">
                    <span className="text-xs text-slate-500 font-medium">
                      {day}
                    </span>
                  </div>
                ))}
                {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => {
                  const day = weekData.days[dayIndex];
                  const isToday =
                    weekOffset === 0 && dayIndex === new Date().getDay();
                  const isFuture =
                    weekOffset === 0 && dayIndex > new Date().getDay();
                  return (
                    <div
                      key={dayIndex}
                      onMouseEnter={() => setHoveredDay(dayIndex)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`relative aspect-square rounded-xl border transition-all cursor-pointer ${isFuture
                          ? "bg-slate-800/20 border-slate-800/30 opacity-40"
                          : getIntensityClass(day.sessions)
                        } ${isToday ? "ring-2 ring-emerald-400/50" : ""
                        } hover:scale-105`}
                    >
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        {day.sessions > 0 ? (
                          <>
                            <span className="text-lg font-bold text-white">
                              {day.sessions}
                            </span>
                            <span className="text-xs text-emerald-300/70">
                              {day.sessions === 1
                                ? tr(T.session, locale)
                                : tr(T.sessions, locale).toLowerCase()}
                            </span>
                          </>
                        ) : (
                          <span className="text-xs text-slate-600">-</span>
                        )}
                      </div>
                      {isToday && (
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-emerald-500 text-[9px] text-white font-medium">
                          {tr(T.today, locale)}
                        </div>
                      )}
                      {hoveredDay === dayIndex && !isFuture && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 shadow-xl z-10 min-w-[120px]">
                          <p className="text-xs text-slate-400 mb-1">
                            {new Date(day.date).toLocaleDateString(
                              { en: "en-US", de: "de-DE", es: "es-ES" }[locale],
                              {
                                weekday: "long",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </p>
                          <p className="text-sm text-white font-medium">
                            {day.sessions}{" "}
                            {day.sessions === 1
                              ? tr(T.session, locale)
                              : tr(T.sessions, locale).toLowerCase()}
                          </p>
                          {day.totalMinutes > 0 && (
                            <p className="text-xs text-emerald-400">
                              {Math.round(day.totalMinutes)} min
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs text-slate-400">
                      {tr(T.sessions, locale)}
                    </span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    {weekData.stats.totalSessions}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-teal-400" />
                    <span className="text-xs text-slate-400">
                      {tr(T.totalTime, locale)}
                    </span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    {Math.round(weekData.stats.totalMinutes)}
                    <span className="text-sm text-slate-400 ml-1">min</span>
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span className="text-xs text-slate-400">
                      {tr(T.activeDays, locale)}
                    </span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    {weekData.stats.activeDays}
                    <span className="text-sm text-slate-400 ml-1">/7</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="text-xs text-slate-500">
                  {tr(T.less, locale)}
                </span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`w-4 h-4 rounded ${getIntensityClass(
                        level
                      )} border`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-500">
                  {tr(T.more, locale)}
                </span>
              </div>
            </>
          )}
        </div>
        <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500" />
      </div>
    </div>
  );
}
