/**
 * Silent Oculus - Session Dashboard / Emotional Journey Widget
 * TypeScript version with proper interfaces
 * Supports: English (en), German (de), Spanish (es)
 */

import React, { useState, useMemo, useCallback } from "react";
import { Play, Eye, ChevronDown, X, Activity, Clock, TrendingUp, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";
import { useEmotionalJourney } from "@/data/hooks/student-dashboard/useEmotionalTrend";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type Locale = "en" | "de" | "es";
type StateKey = "SOVEREIGNTY" | "ENTHUSIASM" | "UNCERTAINTY" | "TENSION";

interface LocalizedString { en: string; de: string; es: string; }

interface PerformancePoint {
  timestamp: string;
  score: number;
  state: StateKey;
  reason: LocalizedString;
}

interface StateBreakdown {
  state_key: StateKey;
  percentage: number;
  color: string;
}

interface SessionData {
  impact_score: number;
  dominant_state: StateKey;
  performance_graph: PerformancePoint[];
  state_breakdown: StateBreakdown[];
  coach_insights: LocalizedString;
}

interface Session {
  id: string;
  label: LocalizedString;
  date: string;
  duration: string;
  data: SessionData;
}

interface ScoreTier {
  range: string;
  min: number;
  max: number;
  color: string;
  display: LocalizedString;
}

export interface StudentEmotionalJourneyProps {
  /** Callback when user starts a new session */
  onStartNewSession?: () => void;
  /** Callback when user views session details */
  onViewDetails?: (session: Session) => void;
  /** Callback when user opens settings */
  onOpenSettings?: () => void;
  /** Current language code */
  language?: Locale;
}

// ============================================================================
// HELPERS & CONSTANTS
// ============================================================================

const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split("-")[0];
  return l === "de" ? "de" : l === "es" ? "es" : "en";
};

const tr = (s: LocalizedString, locale: Locale): string => s[locale];

const SCORE_TIERS: ScoreTier[] = [
  { range: "85-100", min: 85, max: 100, color: "#22c55e", display: { en: "Maximum Impact", de: "Maximale Wirkung", es: "Impacto Máximo" } },
  { range: "70-84", min: 70, max: 84, color: "#84cc16", display: { en: "Solid Performance", de: "Souveräne Performance", es: "Rendimiento Sólido" } },
  { range: "50-69", min: 50, max: 69, color: "#f59e0b", display: { en: "Attention Required", de: "Aufmerksamkeit erforderlich", es: "Atención Requerida" } },
  { range: "0-49", min: 0, max: 49, color: "#ef4444", display: { en: "Critical Optimization", de: "Dringend optimieren", es: "Optimización Crítica" } },
];

const STATE_LABELS: Record<StateKey, LocalizedString> = {
  SOVEREIGNTY: { en: "Sovereignty", de: "Souveränität", es: "Serenidad" },
  ENTHUSIASM: { en: "Enthusiasm", de: "Begeisterung", es: "Entusiasmo" },
  UNCERTAINTY: { en: "Uncertainty", de: "Unsicherheit", es: "Inseguridad" },
  TENSION: { en: "Tension", de: "Anspannung", es: "Tensión" },
};

const STATES: Record<StateKey, { name: LocalizedString; color: string; bg: string }> = {
  SOVEREIGNTY: { name: { en: "Sovereignty", de: "Souveränität", es: "Soberanía" }, color: "text-emerald-400", bg: "bg-emerald-500" },
  ENTHUSIASM: { name: { en: "Enthusiasm", de: "Enthusiasmus", es: "Entusiasmo" }, color: "text-amber-400", bg: "bg-amber-500" },
  UNCERTAINTY: { name: { en: "Uncertainty", de: "Unsicherheit", es: "Incertidumbre" }, color: "text-blue-400", bg: "bg-blue-500" },
  TENSION: { name: { en: "Tension", de: "Anspannung", es: "Tensión" }, color: "text-rose-400", bg: "bg-rose-500" },
};

const T = {
  title: { en: "Session Dashboard", de: "Session-Dashboard", es: "Panel de Sesión" },
  subtitle: { en: "Performance overview", de: "Leistungsübersicht", es: "Resumen de rendimiento" },
  duration: { en: "Duration", de: "Dauer", es: "Duración" },
  score: { en: "Score", de: "Punkte", es: "Puntuación" },
  impactScore: { en: "Impact Score", de: "Impact-Score", es: "Puntuación de Impacto" },
  stateDistribution: { en: "State Distribution", de: "Zustandsverteilung", es: "Distribución de Estados" },
  timeline: { en: "Performance Timeline", de: "Leistungs-Timeline", es: "Línea de Rendimiento" },
  viewDetails: { en: "View Details", de: "Details anzeigen", es: "Ver Detalles" },
  startNewSession: { en: "Start New Session", de: "Neue Session starten", es: "Iniciar Nueva Sesión" },
  aiCoach: { en: "AI Coach Insights", de: "KI-Coach Einblicke", es: "Perspectivas del Coach IA" },
};

const SAMPLE_SESSIONS: Session[] = [{
  id: "session-1",
  label: { en: "Today, 10:34 AM", de: "Heute, 10:34", es: "Hoy, 10:34" },
  date: "16 Dec 2024",
  duration: "8:30",
  data: {
    impact_score: 76,
    dominant_state: "SOVEREIGNTY",
    performance_graph: [
      { timestamp: "00:00", score: 72, state: "SOVEREIGNTY", reason: { en: "Steady opening.", de: "Stabiler Einstieg.", es: "Apertura estable." } },
      { timestamp: "02:00", score: 92, state: "ENTHUSIASM", reason: { en: "Peak engagement.", de: "Höchstes Engagement.", es: "Máximo compromiso." } },
      { timestamp: "04:00", score: 48, state: "UNCERTAINTY", reason: { en: "⚠️ Hesitation.", de: "⚠️ Zögern.", es: "⚠️ Vacilación." } },
      { timestamp: "06:00", score: 75, state: "SOVEREIGNTY", reason: { en: "Recovery!", de: "Erholung!", es: "¡Recuperación!" } },
      { timestamp: "08:00", score: 89, state: "ENTHUSIASM", reason: { en: "Powerful ending.", de: "Kraftvolles Ende.", es: "Final poderoso." } },
    ],
    state_breakdown: [
      { state_key: "SOVEREIGNTY", percentage: 45, color: "#6366f1" },
      { state_key: "ENTHUSIASM", percentage: 35, color: "#22c55e" },
      { state_key: "UNCERTAINTY", percentage: 12, color: "#f59e0b" },
      { state_key: "TENSION", percentage: 8, color: "#ef4444" },
    ],
    coach_insights: {
      en: "Your session was built on a strong foundation of Sovereignty (45%). You showed excellent peaks of Enthusiasm. Watch the dip around minute 4-5.",
      de: "Deine Session basierte auf einer starken Basis von Souveränität (45%). Achte auf den Einbruch um Minute 4-5.",
      es: "Tu sesión se basó en una sólida base de Serenidad (45%). Cuidado con la caída alrededor del minuto 4-5.",
    },
  },
}];

// ============================================================================
// COMPONENT
// ============================================================================

export default function StudentEmotionalJourney({ onStartNewSession, onViewDetails, onOpenSettings, language: propLanguage }: StudentEmotionalJourneyProps) {
  const { i18n } = useTranslation();
  const locale = propLanguage || getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";

  const [selectedSession, setSelectedSession] = useState<string>("");
  const [showSessionDropdown, setShowSessionDropdown] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showNewSessionModal, setShowNewSessionModal] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const { data: backendData, isLoading, isError } = useEmotionalJourney(userId);

  // Map backend data to Session interface
  const sessions = useMemo((): Session[] => {
    if (!backendData || !Array.isArray(backendData) || backendData.length === 0) {
      return SAMPLE_SESSIONS;
    }

    return backendData.map((item: any): Session => ({
      id: item.id,
      label: item.label || { en: item.date, de: item.date, es: item.date },
      date: item.date,
      duration: item.duration,
      data: {
        impact_score: item.data?.impact_score || 0,
        dominant_state: (item.data?.dominant_state as StateKey) || "SOVEREIGNTY",
        performance_graph: (item.data?.performance_graph || []).map((p: any) => ({
          timestamp: p.timestamp,
          score: p.score,
          state: p.state as StateKey,
          reason: p.reason || { en: "", de: "", es: "" },
        })),
        state_breakdown: (item.data?.state_breakdown || []).map((s: any) => ({
          state_key: s.state_key as StateKey,
          percentage: s.percentage,
          color: s.color,
        })),
        coach_insights: item.data?.coach_insights || { en: "", de: "", es: "" },
      },
    }));
  }, [backendData]);

  // Auto-select first session when data loads
  const effectiveSelectedSession = selectedSession || (sessions.length > 0 ? sessions[0].id : "session-1");
  const currentSession = sessions.find((s) => s.id === effectiveSelectedSession) || sessions[0];
  const sessionData = currentSession?.data;

  const getScoreTier = (score: number): ScoreTier => SCORE_TIERS.find((t) => score >= t.min && score <= t.max) || SCORE_TIERS[3];
  const scoreTier = sessionData ? getScoreTier(sessionData.impact_score) : SCORE_TIERS[3];

  const handleViewDetails = useCallback(() => { onViewDetails ? onViewDetails(currentSession) : setShowDetailsModal(true); }, [onViewDetails, currentSession]);
  const handleStartNewSession = useCallback(() => { onStartNewSession ? onStartNewSession() : setShowNewSessionModal(true); }, [onStartNewSession]);

  return (
    <div className="w-full">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 backdrop-blur-xl border border-slate-700/40 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800/20 via-transparent to-slate-950/40" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/5 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

        {/* Header */}
        <div className="relative px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 blur-lg opacity-50" />
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Activity className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{tr(T.title, locale)}</h2>
              <p className="text-xs text-slate-400">{tr(T.subtitle, locale)}</p>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setShowSessionDropdown(!showSessionDropdown)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-500/20 border border-violet-500/30 hover:bg-violet-500/30 transition-colors">
              <Zap className="w-4 h-4 text-violet-400" />
              <span className="text-sm font-medium text-violet-300">{tr(currentSession.label, locale)}</span>
              <ChevronDown className="w-4 h-4 text-violet-400" />
            </button>
            {showSessionDropdown && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
                {sessions.map((s) => (
                  <button key={s.id} onClick={() => { setSelectedSession(s.id); setShowSessionDropdown(false); }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-700 transition-colors ${selectedSession === s.id ? "text-violet-400 bg-slate-700/50" : "text-slate-300"}`}>
                    {tr(s.label, locale)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="relative p-5">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20 text-center">
              <Clock className="w-3.5 h-3.5 text-slate-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{currentSession.duration}</p>
              <p className="text-xs text-slate-500">{tr(T.duration, locale)}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20 text-center">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-white">{sessionData.impact_score}</p>
              <p className="text-xs text-slate-500">{tr(T.score, locale)}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20 text-center">
              <Zap className="w-3.5 h-3.5 text-violet-400 mx-auto mb-1" />
              <p className="text-xl font-bold" style={{ color: scoreTier.color }}>{tr(scoreTier.display, locale)}</p>
              <p className="text-xs text-slate-500">{tr(T.impactScore, locale)}</p>
            </div>
          </div>

          {/* State Distribution */}
          <div className="mb-5">
            <p className="text-sm font-medium text-slate-400 mb-3">{tr(T.stateDistribution, locale)}</p>
            <div className="flex h-3 rounded-full overflow-hidden bg-slate-700/50">
              {sessionData.state_breakdown.map((s) => <div key={s.state_key} className={STATES[s.state_key].bg} style={{ width: `${s.percentage}%` }} />)}
            </div>
            <div className="flex flex-wrap gap-3 mt-3">
              {sessionData.state_breakdown.map((s) => (
                <div key={s.state_key} className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${STATES[s.state_key].bg}`} />
                  <span className={`text-xs ${STATES[s.state_key].color}`}>{tr(STATES[s.state_key].name, locale)}</span>
                  <span className="text-xs text-slate-500">{s.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-4">
            <p className="text-sm font-medium text-slate-400 mb-3">{tr(T.timeline, locale)}</p>
            <div className="relative h-24 rounded-xl bg-slate-700/20 border border-slate-600/20 p-2">
              <svg className="w-full h-full" preserveAspectRatio="none">
                <defs><linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#a855f7" /></linearGradient></defs>
                <polyline fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  points={sessionData.performance_graph.map((p, i) => `${(i / (sessionData.performance_graph.length - 1)) * 100}%,${100 - p.score}%`).join(" ")} />
                {sessionData.performance_graph.map((p, i) => (
                  <circle key={i} cx={`${(i / (sessionData.performance_graph.length - 1)) * 100}%`} cy={`${100 - p.score}%`} r="4"
                    fill={hoveredPoint === i ? "#a855f7" : "#1e1b4b"} stroke="#8b5cf6" strokeWidth="2"
                    onMouseEnter={() => setHoveredPoint(i)} onMouseLeave={() => setHoveredPoint(null)} className="cursor-pointer" />
                ))}
              </svg>
              {hoveredPoint !== null && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-2 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white whitespace-nowrap z-10">
                  {sessionData.performance_graph[hoveredPoint].timestamp} - {tr(STATES[sessionData.performance_graph[hoveredPoint].state].name, locale)} ({sessionData.performance_graph[hoveredPoint].score})
                </div>
              )}
            </div>
          </div>

          {/* Coach Insights */}
          <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 backdrop-blur border border-indigo-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3"><span className="text-xl">🎯</span><h3 className="font-semibold text-sm">{tr(T.aiCoach, locale)}</h3></div>
            <p className="text-slate-200 leading-relaxed text-sm">{tr(sessionData.coach_insights, locale)}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="relative px-5 py-4 border-t border-slate-700/50 bg-slate-900/30">
          <div className="flex items-center justify-between gap-3">
            <button onClick={handleViewDetails} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm font-medium text-white transition-colors">
              <Eye className="w-4 h-4" />{tr(T.viewDetails, locale)}
            </button>
            <button onClick={handleStartNewSession} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-xl text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all">
              <Play className="w-4 h-4" />{tr(T.startNewSession, locale)}
            </button>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-violet-500" />
      </div>

      {/* Modals */}
      {showDetailsModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowDetailsModal(false)} />
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">{tr(T.viewDetails, locale)}</h2>
              <button onClick={() => setShowDetailsModal(false)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 overflow-y-auto">
              <div className="p-4 bg-slate-800/50 rounded-xl mb-4">
                <h3 className="font-medium mb-2">Session: {tr(currentSession.label, locale)}</h3>
                <p className="text-slate-400 text-sm">Duration: {currentSession.duration}</p>
                <p className="text-slate-400 text-sm">Score: {sessionData.impact_score}/100</p>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl">
                <h3 className="font-medium mb-2">Performance Breakdown</h3>
                {sessionData.state_breakdown.map((s) => (
                  <div key={s.state_key} className="flex items-center justify-between py-2">
                    <span className="text-slate-300">{tr(STATE_LABELS[s.state_key], locale)}</span>
                    <span className="text-slate-400">{s.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showNewSessionModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowNewSessionModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">{tr(T.startNewSession, locale)}</h2>
              <button onClick={() => setShowNewSessionModal(false)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4">
              <p className="text-slate-300 mb-4">Choose your session type:</p>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors">
                  <Eye className="w-5 h-5 text-violet-400" />
                  <div className="text-left"><p className="font-medium">Event Observer</p><p className="text-sm text-slate-400">Real-time feedback</p></div>
                </button>
                <button className="w-full flex items-center gap-3 p-4 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors">
                  <Play className="w-5 h-5 text-emerald-400" />
                  <div className="text-left"><p className="font-medium">Performance Classes</p><p className="text-sm text-slate-400">Guided practice sessions</p></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
