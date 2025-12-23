import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTopChallengesSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { AlertTriangle, TrendingUp, TrendingDown, Minus, Lightbulb, AlertCircle } from "lucide-react";
import type { StudentTopChallengesSessionsV2, LocalizedString } from "@/types/data/student";

type Locale = "en" | "de" | "es";
type Severity = "CRITICAL" | "MODERATE" | "LOW";

const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split("-")[0];
  return l === "de" ? "de" : l === "es" ? "es" : "en";
};

const tr = (s: LocalizedString | undefined, locale: Locale): string => {
  if (!s) return "";
  return s[locale] || s.en || "";
};

const SEVERITY_COLORS: Record<Severity, { bg: string; text: string; border: string }> = {
  CRITICAL: { bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/30" },
  MODERATE: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
  LOW: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
};

const getTrendIcon = (direction: string) => {
  switch (direction) {
    case "IMPROVING":
      return <TrendingDown className="w-4 h-4 text-emerald-400" />;
    case "WORSENING":
      return <TrendingUp className="w-4 h-4 text-red-400" />;
    default:
      return <Minus className="w-4 h-4 text-slate-400" />;
  }
};

const getTrendColors = (direction: string) => {
  switch (direction) {
    case "IMPROVING":
      return "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
    case "WORSENING":
      return "bg-red-500/10 border-red-500/30 text-red-400";
    default:
      return "bg-slate-500/10 border-slate-500/30 text-slate-400";
  }
};

function TopChallengesDialog() {
  const { t, i18n } = useTranslation();
  const locale = getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading, isError } = useTopChallengesSessions(userId);

  const sessions = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const startCall = () => (window.location.href = "/call/new?use_silent_observer=true");

  return (
    <ScrollArea className="max-h-[60vh] pr-3">
      <div>
        {isError ? (
          <div className="p-4 text-center text-red-300">
            {t("student.couldNotLoad", "Couldn't get data")}
          </div>
        ) : isLoading ? (
          <div className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white/5 rounded-2xl p-4 h-56 flex flex-col justify-between animate-pulse"
                >
                  <div className="h-6 bg-white/10 rounded w-3/4 mb-3" />
                  <div className="space-y-2">
                    <div className="h-3 bg-white/6 rounded w-full" />
                    <div className="h-3 bg-white/6 rounded w-5/6" />
                  </div>
                  <div className="h-8 bg-white/10 rounded-full w-full mt-3" />
                </div>
              ))}
            </div>
          </div>
        ) : sessions.length === 0 ? (
          <div className="p-4 text-center text-white/60">
            {t("student.noDataFound", "No data found")}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {sessions.map((session: StudentTopChallengesSessionsV2) => {
              const severityColors = SEVERITY_COLORS[session.severity] || SEVERITY_COLORS.MODERATE;
              const trendColors = getTrendColors(session.trend?.direction);

              return (
                <Card
                  key={session.id}
                  className="bg-slate-800/50 text-white rounded-2xl flex flex-col h-full border border-slate-700/50 hover:border-slate-600/50 transition-colors"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl ${severityColors.bg} flex items-center justify-center flex-shrink-0`}>
                        <AlertTriangle className={`w-5 h-5 ${severityColors.text}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-white text-base font-semibold truncate">
                          {tr(session.challenge, locale)}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className={`text-xs px-2 py-0.5 rounded ${severityColors.bg} ${severityColors.text}`}>
                            {session.severity.toLowerCase()}
                          </span>
                          <span className="text-xs text-slate-400">
                            {session.occurrences} {t("student.occurrences", "occurrences")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-4 text-sm text-white/80 pt-0">
                    {/* Severity Label */}
                    <div className={`flex items-center gap-2 p-2 rounded-lg border ${severityColors.border} ${severityColors.bg}`}>
                      <AlertCircle className={`w-4 h-4 ${severityColors.text}`} />
                      <span className={`text-xs font-medium ${severityColors.text}`}>
                        {tr(session.severity_label, locale)}
                      </span>
                    </div>

                    {/* Why It Matters */}
                    <div className="p-3 bg-slate-700/30 rounded-xl">
                      <h4 className="text-xs text-slate-400 mb-2">
                        {t("student.topChallenges.whyItMatters", "Why It Matters")}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {tr(session.why_it_matters, locale)}
                      </p>
                    </div>

                    {/* Micro Action */}
                    <div className="p-3 bg-violet-500/10 border border-violet-500/20 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className="w-4 h-4 text-violet-400" />
                        <span className="text-xs font-medium text-violet-300">
                          {t("student.topChallenges.nextStep", "Your Next Step")}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {tr(session.microAction, locale)}
                      </p>
                    </div>

                    {/* Trend */}
                    <div className={`flex items-center gap-2 p-2 rounded-lg border ${trendColors}`}>
                      {getTrendIcon(session.trend?.direction)}
                      <span className="text-xs font-medium">
                        {tr(session.trend?.label, locale)}
                      </span>
                    </div>

                    {/* Action Button */}
                    <Button
                      variant="outline"
                      className="w-full rounded-full bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white/90 text-xs"
                      onClick={() => startCall()}
                    >
                      {t("student.startSession", "Start a Session")}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </ScrollArea>
  );
}

export default TopChallengesDialog;
