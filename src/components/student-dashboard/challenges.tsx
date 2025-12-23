/**
 * Silent Oculus - Top Challenges Widget
 * TypeScript version with proper interfaces
 * Supports: English (en), German (de), Spanish (es)
 */

import React, { useState, useMemo } from "react";
import { TrendingDown, TrendingUp, Minus, AlertCircle, X, AlertTriangle, ChevronDown, ChevronUp, Lightbulb, CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";
import { useTopChallengesSessions } from "@/data/hooks/student-dashboard/useTopChallenges";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type Locale = "en" | "de" | "es";
type MaxWidth = "sm" | "md" | "lg" | "full";
type Severity = "CRITICAL" | "MODERATE" | "LOW";
type TrendDirection = "IMPROVING" | "STABLE" | "WORSENING";

interface LocalizedString { en: string; de: string; es: string; }

interface Trend { direction: TrendDirection; label: LocalizedString; }

interface Challenge {
  id: number;
  rank: number;
  challengeKey: string;
  challenge: LocalizedString;
  occurrences: number;
  severity: Severity;
  severityLabel: LocalizedString;
  trend: Trend;
  whyItMatters: LocalizedString;
  microAction: LocalizedString;
}

export interface ChallengesProps {
  onViewDetails?: (challenge: Challenge) => void;
  language?: Locale;
  maxWidth?: MaxWidth;
}

// ============================================================================
// HELPERS & CONSTANTS
// ============================================================================

const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split("-")[0];
  return l === "de" ? "de" : l === "es" ? "es" : "en";
};

const tr = (s: LocalizedString, locale: Locale) => s[locale];

const MAX_WIDTH_CLASSES: Record<MaxWidth, string> = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-lg", full: "max-w-none" };

const SEVERITY_COLORS: Record<Severity, { bg: string; text: string; border: string }> = {
  CRITICAL: { bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/30" },
  MODERATE: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
  LOW: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
};

const T = {
  title: { en: "Top Challenges", de: "Top-Herausforderungen", es: "Principales Desafíos" },
  subtitle: { en: "Focus areas for improvement", de: "Fokusgebiete zur Verbesserung", es: "Áreas de enfoque" },
  occurrences: { en: "occurrences", de: "Vorkommen", es: "ocurrencias" },
  times: { en: "times", de: "mal", es: "veces" },
  whyItMatters: { en: "Why It Matters", de: "Warum es wichtig ist", es: "Por Qué Importa" },
  nextStep: { en: "Your Next Step", de: "Dein nächster Schritt", es: "Tu Próximo Paso" },
  great: { en: "Great work!", de: "Großartig!", es: "¡Excelente!" },
  noChallenges: { en: "No significant challenges detected", de: "Keine signifikanten Herausforderungen", es: "No se detectaron desafíos" },
  last5: { en: "Last 5 Sessions", de: "Letzte 5 Sessions", es: "Últimas 5 Sesiones" },
  last10: { en: "Last 10 Sessions", de: "Letzte 10 Sessions", es: "Últimas 10 Sesiones" },
  last30: { en: "Last 30 Sessions", de: "Letzte 30 Sessions", es: "Últimas 30 Sesiones" },
};

const STATIC_CHALLENGES: Challenge[] = [
  { id: 1, rank: 1, challengeKey: "filler_words", challenge: { en: "Filler Words", de: "Füllwörter", es: "Muletillas" }, occurrences: 23, severity: "CRITICAL", severityLabel: { en: "Immediate Focus Required", de: "Sofortige Aufmerksamkeit nötig", es: "Atención Inmediata" }, trend: { direction: "IMPROVING", label: { en: "Improving (-15%)", de: "Verbesserung (-15%)", es: "Mejorando (-15%)" } }, whyItMatters: { en: "Filler words reduce your perceived confidence.", de: "Füllwörter verringern deine wahrgenommene Sicherheit.", es: "Las muletillas reducen tu confianza percibida." }, microAction: { en: "Try pausing for 2 seconds instead of filling silence.", de: "Versuche, 2 Sekunden Pause zu machen.", es: "Intenta pausar 2 segundos." } },
  { id: 2, rank: 2, challengeKey: "pacing_issues", challenge: { en: "Pacing Issues", de: "Tempo-Probleme", es: "Problemas de Ritmo" }, occurrences: 15, severity: "MODERATE", severityLabel: { en: "Active Improvement Needed", de: "Aktive Verbesserung nötig", es: "Mejora Activa Necesaria" }, trend: { direction: "STABLE", label: { en: "Stable", de: "Stabil", es: "Estable" } }, whyItMatters: { en: "Speaking too fast can overwhelm your audience.", de: "Zu schnelles Sprechen überfordert dein Publikum.", es: "Hablar muy rápido abruma a tu audiencia." }, microAction: { en: "Practice with a metronome at 120 BPM.", de: "Übe mit einem Metronom bei 120 BPM.", es: "Practica con un metrónomo a 120 BPM." } },
  { id: 3, rank: 3, challengeKey: "eye_contact", challenge: { en: "Eye Contact", de: "Blickkontakt", es: "Contacto Visual" }, occurrences: 8, severity: "LOW", severityLabel: { en: "Minor Refinement", de: "Kleine Verfeinerung", es: "Refinamiento Menor" }, trend: { direction: "WORSENING", label: { en: "Declining (+10%)", de: "Verschlechterung (+10%)", es: "Declinando (+10%)" } }, whyItMatters: { en: "Consistent eye contact builds trust.", de: "Konstanter Blickkontakt baut Vertrauen auf.", es: "El contacto visual genera confianza." }, microAction: { en: "Focus on one person for 3-5 seconds.", de: "Fokussiere dich 3-5 Sekunden auf eine Person.", es: "Enfócate en una persona por 3-5 segundos." } },
];

// ============================================================================
// COMPONENT
// ============================================================================

export default function Challenges({ onViewDetails, language: propLanguage, maxWidth = "lg" }: ChallengesProps) {
  const { i18n } = useTranslation();
  const locale = propLanguage || getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";

  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [timeFilter, setTimeFilter] = useState("last_10");
  const [expanded, setExpanded] = useState<string | null>(null);

  const { data: backendData, isLoading } = useTopChallengesSessions(userId);

  const challenges = useMemo(() => {
    if (!backendData || !Array.isArray(backendData) || backendData.length === 0) return STATIC_CHALLENGES;

    // Map backend data to Challenge interface
    return backendData.map((item): Challenge => ({
      id: item.id,
      rank: item.rank,
      challengeKey: item.challengeKey,
      challenge: item.challenge,
      occurrences: item.occurrences,
      severity: item.severity as Severity,
      severityLabel: item.severity_label,
      trend: {
        direction: (item.trend?.direction as TrendDirection) || "STABLE",
        label: item.trend?.label || { en: "", de: "", es: "" },
      },
      whyItMatters: item.why_it_matters || { en: "", de: "", es: "" },
      microAction: item.microAction || { en: "", de: "", es: "" },
    }));
  }, [backendData]);

  const handleChallengeClick = (challenge: Challenge) => onViewDetails ? onViewDetails(challenge) : setSelectedChallenge(challenge);

  const TrendIcon = ({ direction }: { direction: TrendDirection }) => {
    if (direction === "IMPROVING") return <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />;
    if (direction === "WORSENING") return <TrendingUp className="w-3.5 h-3.5 text-red-400" />;
    return <Minus className="w-3.5 h-3.5 text-slate-400" />;
  };

  return (
    <>
      <div className={`w-full ${MAX_WIDTH_CLASSES[maxWidth]}`}>
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 backdrop-blur-xl border border-slate-700/40 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/20 via-transparent to-slate-950/40" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-rose-600/5 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-500/40 to-transparent" />

          <div className="relative px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-rose-500 to-orange-600 blur-lg opacity-50" />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-rose-500 to-orange-600 flex items-center justify-center shadow-lg shadow-rose-500/30">
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{tr(T.title, locale)}</h2>
                <p className="text-xs text-slate-400">{tr(T.subtitle, locale)}</p>
              </div>
            </div>
            <select value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)} className="px-3 py-1.5 rounded-lg bg-slate-700/50 border border-slate-600/50 text-sm text-slate-300">
              <option value="last_5">{tr(T.last5, locale)}</option>
              <option value="last_10">{tr(T.last10, locale)}</option>
              <option value="last_30">{tr(T.last30, locale)}</option>
            </select>
          </div>

          <div className="relative px-5 py-4 min-h-[200px] max-h-[400px] overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-32"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-400" /></div>
            ) : challenges.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-500/20 flex items-center justify-center"><CheckCircle className="w-8 h-8 text-emerald-400" /></div>
                <p className="text-slate-300 font-medium mb-2">{tr(T.great, locale)}</p>
                <p className="text-sm text-slate-500">{tr(T.noChallenges, locale)}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {challenges.map((ch) => {
                  const isExp = expanded === ch.challengeKey;
                  const severity = SEVERITY_COLORS[ch.severity];
                  return (
                    <div key={ch.challengeKey} className="rounded-xl overflow-hidden bg-slate-700/20 border border-slate-600/20 hover:border-slate-500/30">
                      <button onClick={() => setExpanded(isExp ? null : ch.challengeKey)} className="w-full p-4 flex items-center gap-4 text-left">
                        <div className={`w-7 h-7 rounded-lg ${severity.bg} flex items-center justify-center`}>
                          <span className={`text-sm font-bold ${severity.text}`}>{ch.rank}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-sm font-medium text-white truncate">{tr(ch.challenge, locale)}</h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${severity.bg} ${severity.text}`}>{ch.severity.toLowerCase()}</span>
                          </div>
                          <p className="text-xs text-slate-500 truncate">{tr(ch.severityLabel, locale)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-white">{ch.occurrences}</p>
                          <p className="text-xs text-slate-500">{tr(T.times, locale)}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendIcon direction={ch.trend.direction} />
                          {isExp ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                        </div>
                      </button>
                      {isExp && (
                        <div className="px-4 pb-4 border-t border-slate-600/20 pt-3">
                          <p className="text-xs text-slate-400 mb-3">{tr(ch.trend.label, locale)}</p>
                          <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
                            <div className="flex items-center gap-2 mb-2"><Lightbulb className="w-4 h-4 text-violet-400" /><span className="text-sm font-medium text-violet-300">{tr(T.nextStep, locale)}</span></div>
                            <p className="text-xs text-slate-400">{tr(ch.microAction, locale)}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div className="h-1 bg-gradient-to-r from-rose-500 via-orange-500 to-rose-500" />
        </div>
      </div>

      {selectedChallenge && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedChallenge(null)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">{tr(selectedChallenge.challenge, locale)}</h2>
              <button onClick={() => setSelectedChallenge(null)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${SEVERITY_COLORS[selectedChallenge.severity].bg} ${SEVERITY_COLORS[selectedChallenge.severity].border} border`}>
                <AlertCircle className={`w-4 h-4 ${SEVERITY_COLORS[selectedChallenge.severity].text}`} />
                <span className={`text-sm font-medium ${SEVERITY_COLORS[selectedChallenge.severity].text}`}>{tr(selectedChallenge.severityLabel, locale)}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-800">
                <span className="text-slate-400">{tr(T.occurrences, locale)}</span>
                <span className="text-2xl font-bold text-white">{selectedChallenge.occurrences}</span>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl">
                <h4 className="text-sm font-medium text-violet-400 mb-2">{tr(T.whyItMatters, locale)}</h4>
                <p className="text-sm text-slate-300">{tr(selectedChallenge.whyItMatters, locale)}</p>
              </div>
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                <h4 className="text-sm font-medium text-emerald-400 mb-2">{tr(T.nextStep, locale)}</h4>
                <p className="text-sm text-slate-300">{tr(selectedChallenge.microAction, locale)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
