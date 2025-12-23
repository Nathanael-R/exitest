import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTopTopicsSessions } from "@/data/hooks/student-dashboard/useTopChallenges";
import { useAuthStore } from "@/lib/authStore";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Briefcase, MessageSquare, Mic, User, AlertTriangle, TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react";
import type { StudentTopTopicsSessionsV2, LocalizedString } from "@/types/data/student";

type Locale = "en" | "de" | "es";
type DomainKey = "PROFESSIONAL" | "PERSUASION" | "INFORMATIVE" | "PERSONAL" | "CHALLENGING";

const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split("-")[0];
  return l === "de" ? "de" : l === "es" ? "es" : "en";
};

const tr = (s: LocalizedString | undefined, locale: Locale): string => {
  if (!s) return "";
  return s[locale] || s.en || "";
};

const DOMAIN_CONFIG: Record<DomainKey, { icon: React.ComponentType<{ className?: string }>; color: string; }> = {
  PROFESSIONAL: { icon: Briefcase, color: "violet" },
  PERSUASION: { icon: MessageSquare, color: "emerald" },
  INFORMATIVE: { icon: Mic, color: "blue" },
  PERSONAL: { icon: User, color: "amber" },
  CHALLENGING: { icon: AlertTriangle, color: "red" },
};

const COLOR_CLASSES: Record<string, { bg: string; text: string; border: string }> = {
  violet: { bg: "bg-violet-500/20", text: "text-violet-400", border: "border-violet-500/30" },
  emerald: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
  blue: { bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500/30" },
  amber: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
  red: { bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/30" },
};

const getTrendIcon = (direction: string) => {
  switch (direction) {
    case "IMPROVING":
      return <TrendingUp className="w-4 h-4 text-emerald-400" />;
    case "WORSENING":
      return <TrendingDown className="w-4 h-4 text-red-400" />;
    case "NEW":
      return <Sparkles className="w-4 h-4 text-amber-400" />;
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
    case "NEW":
      return "bg-amber-500/10 border-amber-500/30 text-amber-400";
    default:
      return "bg-slate-500/10 border-slate-500/30 text-slate-400";
  }
};

function TopTopicsDialog() {
  const { t, i18n } = useTranslation();
  const locale = getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data, isLoading, isError } = useTopTopicsSessions(userId);
  const navigate = useNavigate();

  const sessions = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const DomainIcon = ({ domain, size = "md" }: { domain: DomainKey; size?: "sm" | "md" }) => {
    const config = DOMAIN_CONFIG[domain] || DOMAIN_CONFIG.PROFESSIONAL;
    const colors = COLOR_CLASSES[config.color];
    const Icon = config.icon;
    const sizeClasses = size === "sm" ? "w-8 h-8" : "w-10 h-10";
    const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";
    return (
      <div className={`${sizeClasses} rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`${iconSize} ${colors.text}`} />
      </div>
    );
  };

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
                  className="bg-white/5 rounded-2xl p-4 h-48 flex flex-col justify-between animate-pulse"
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
            {sessions.map((session: StudentTopTopicsSessionsV2) => {
              const config = DOMAIN_CONFIG[session.domain] || DOMAIN_CONFIG.PROFESSIONAL;
              const colors = COLOR_CLASSES[config.color];
              const sessionsCount = parseInt(session.sessions_count, 10) || 0;
              const trendColors = getTrendColors(session.trend?.direction);

              return (
                <Card
                  key={session.id}
                  className="bg-slate-800/50 text-white rounded-2xl flex flex-col h-full border border-slate-700/50 hover:border-slate-600/50 transition-colors"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <DomainIcon domain={session.domain} />
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-white text-base font-semibold truncate">
                          {tr(session.topic, locale)}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded ${colors.bg} ${colors.text}`}>
                            {tr(session.domain_label, locale)}
                          </span>
                          <span className="text-xs text-slate-400">
                            {sessionsCount} {t("student.sessions", "sessions")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-4 text-sm text-white/80 pt-0">
                    {/* Emotional Pattern */}
                    <div className="p-3 bg-slate-700/30 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-slate-400">
                          {t("student.topTopics.emotionalPattern", "Emotional Pattern")}:
                        </span>
                        <span className="text-xs font-medium text-white capitalize">
                          {tr(session.emotional_pattern?.state_labels, locale)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {tr(session.emotional_pattern?.insight, locale)}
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

export default TopTopicsDialog;
