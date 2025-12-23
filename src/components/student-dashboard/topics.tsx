/**
 * Silent Oculus - Top Topics Widget
 * TypeScript version with proper interfaces
 * Supports: English (en), German (de), Spanish (es)
 */

import React, { useState, useMemo } from "react";
import { Mic, Briefcase, MessageSquare, User, AlertTriangle, ChevronRight, X, TrendingUp, Hash, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";
import { useTopTopicsSessions } from "@/data/hooks/student-dashboard/useTopChallenges";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type Locale = "en" | "de" | "es";
type MaxWidth = "sm" | "md" | "lg" | "full";
type DomainKey = "PROFESSIONAL" | "PERSUASION" | "INFORMATIVE" | "PERSONAL" | "CHALLENGING";
type TrendDirection = "IMPROVING" | "STABLE" | "NEW" | "WORSENING";

interface LocalizedString { en: string; de: string; es: string; }

interface EmotionalPattern {
  dominantState: string;
  stateLabels: LocalizedString;
  insight: LocalizedString;
}

interface Trend {
  direction: TrendDirection;
  label: LocalizedString;
}

interface Topic {
  id: number;
  topicKey: string;
  topic: LocalizedString;
  domain: DomainKey;
  sessionsCount: number;
  emotionalPattern: EmotionalPattern;
  trend: Trend;
}

interface DomainConfig {
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  label: LocalizedString;
}

export interface TopicsProps {
  /** Callback when user views topic details */
  onViewDetails?: (topic: Topic) => void;
  /** Current language code */
  language?: Locale;
  /** Maximum width of the widget */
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

const MAX_WIDTH_CLASSES: Record<MaxWidth, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  full: "max-w-none",
};

const DOMAIN_CONFIG: Record<DomainKey, DomainConfig> = {
  PROFESSIONAL: { icon: Briefcase, color: "violet", label: { en: "Professional", de: "Beruflich", es: "Profesional" } },
  PERSUASION: { icon: MessageSquare, color: "emerald", label: { en: "Persuasion", de: "Überzeugung", es: "Persuasión" } },
  INFORMATIVE: { icon: Mic, color: "blue", label: { en: "Informative", de: "Informativ", es: "Informativo" } },
  PERSONAL: { icon: User, color: "amber", label: { en: "Personal", de: "Persönlich", es: "Personal" } },
  CHALLENGING: { icon: AlertTriangle, color: "red", label: { en: "Challenging", de: "Herausfordernd", es: "Desafiante" } },
};

const COLOR_CLASSES: Record<string, { bg: string; text: string; border: string }> = {
  violet: { bg: "bg-violet-500/20", text: "text-violet-400", border: "border-violet-500/30" },
  emerald: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
  blue: { bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500/30" },
  amber: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
  red: { bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/30" },
};

const T = {
  title: { en: "Topics You Practice", de: "Geübte Themen", es: "Temas que Practicas" },
  subtitle: { en: "Your practice distribution", de: "Deine Übungsverteilung", es: "Tu distribución de práctica" },
  sessions: { en: "sessions", de: "Sessions", es: "sesiones" },
  viewAll: { en: "View All", de: "Alle ansehen", es: "Ver Todo" },
  emotionalPattern: { en: "Emotional Pattern", de: "Emotionsmuster", es: "Patrón Emocional" },
  dominantFeeling: { en: "You feel", de: "Du fühlst dich", es: "Te sientes" },
  close: { en: "Close", de: "Schließen", es: "Cerrar" },
  topics: { en: "topics", de: "Themen", es: "temas" },
  noTopics: { en: "No topics recorded yet", de: "Noch keine Themen erfasst", es: "Aún no hay temas registrados" },
  mentionsTotal: { en: "topic mentions total", de: "Themen-Erwähnungen insgesamt", es: "menciones de temas en total" },
};

const STATIC_TOPICS: Topic[] = [
  {
    id: 1, topicKey: "investor_pitch",
    topic: { en: "Investor Pitch", de: "Investoren-Pitch", es: "Pitch para Inversores" },
    domain: "PERSUASION", sessionsCount: 12,
    emotionalPattern: { dominantState: "confident", stateLabels: { en: "Confident", de: "Selbstsicher", es: "Seguro" }, insight: { en: "You feel most confident when pitching. This is your strength zone.", de: "Du fühlst dich beim Pitchen am sichersten.", es: "Te sientes más seguro al hacer pitch." } },
    trend: { direction: "IMPROVING", label: { en: "Getting stronger", de: "Wird stärker", es: "Mejorando" } },
  },
  {
    id: 2, topicKey: "team_meeting",
    topic: { en: "Team Meetings", de: "Team-Meetings", es: "Reuniones de Equipo" },
    domain: "PROFESSIONAL", sessionsCount: 8,
    emotionalPattern: { dominantState: "neutral", stateLabels: { en: "Neutral", de: "Neutral", es: "Neutral" }, insight: { en: "Stable but could use more energy.", de: "Stabil, aber könnte mehr Energie gebrauchen.", es: "Estable pero podría usar más energía." } },
    trend: { direction: "STABLE", label: { en: "Consistent", de: "Konstant", es: "Consistente" } },
  },
  {
    id: 3, topicKey: "difficult_feedback",
    topic: { en: "Difficult Feedback", de: "Schwieriges Feedback", es: "Feedback Difícil" },
    domain: "CHALLENGING", sessionsCount: 3,
    emotionalPattern: { dominantState: "nervous", stateLabels: { en: "Nervous", de: "Nervös", es: "Nervioso" }, insight: { en: "This triggers uncertainty. More practice will build confidence.", de: "Das löst Unsicherheit aus.", es: "Esto genera incertidumbre." } },
    trend: { direction: "NEW", label: { en: "New topic", de: "Neues Thema", es: "Tema nuevo" } },
  },
];

// ============================================================================
// COMPONENT
// ============================================================================

export default function TopicsComp({ onViewDetails, language: propLanguage, maxWidth = "lg" }: TopicsProps) {
  const { i18n } = useTranslation();
  const locale = propLanguage || getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";

  const [showAllModal, setShowAllModal] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const { data: backendData, isLoading } = useTopTopicsSessions(userId);

  const topics = useMemo(() => {
    if (!backendData || !Array.isArray(backendData) || backendData.length === 0) return STATIC_TOPICS;

    // Map backend data to Topic interface
    return backendData.map((item): Topic => ({
      id: item.id,
      topicKey: item.topicKey,
      topic: item.topic,
      domain: item.domain as DomainKey,
      sessionsCount: parseInt(item.sessions_count, 10) || 0,
      emotionalPattern: {
        dominantState: item.emotional_pattern?.dominant_state || "",
        stateLabels: item.emotional_pattern?.state_labels || { en: "", de: "", es: "" },
        insight: item.emotional_pattern?.insight || { en: "", de: "", es: "" },
      },
      trend: {
        direction: (item.trend?.direction as TrendDirection) || "STABLE",
        label: item.trend?.label || { en: "", de: "", es: "" },
      },
    }));
  }, [backendData]);

  const totalMentions = topics.reduce((sum, t) => sum + t.sessionsCount, 0);

  const handleTopicClick = (topic: Topic) => {
    if (onViewDetails) {
      onViewDetails(topic);
    } else {
      setSelectedTopic(topic);
    }
  };

  const DomainIcon = ({ domain, size = "md" }: { domain: DomainKey; size?: "sm" | "md" }) => {
    const config = DOMAIN_CONFIG[domain] || DOMAIN_CONFIG.PROFESSIONAL;
    const colors = COLOR_CLASSES[config.color];
    const Icon = config.icon;
    const sizeClasses = size === "sm" ? "w-6 h-6" : "w-7 h-7 sm:w-8 sm:h-8";
    const iconSize = size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5 sm:w-4 sm:h-4";
    return (
      <div className={`${sizeClasses} rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`${iconSize} ${colors.text}`} />
      </div>
    );
  };

  return (
    <>
      <div className={`w-full ${MAX_WIDTH_CLASSES[maxWidth]}`}>
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 backdrop-blur-xl border border-slate-700/40 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/20 via-transparent to-slate-950/40" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-600/5 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

          {/* Header */}
          <div className="relative px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 blur-lg opacity-50" />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Hash className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{tr(T.title, locale)}</h2>
                <p className="text-xs text-slate-400">{tr(T.subtitle, locale)}</p>
              </div>
            </div>
            <button onClick={() => setShowAllModal(true)} className="flex items-center gap-1 px-3 py-1.5 text-xs text-violet-400 hover:text-violet-300 hover:bg-violet-500/10 rounded-lg transition-colors">
              {tr(T.viewAll, locale)}<ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="relative p-5 max-h-[400px] overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-48"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400" /></div>
            ) : topics.length === 0 ? (
              <div className="text-center py-12">
                <Hash className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">{tr(T.noTopics, locale)}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {topics.slice(0, 3).map((topic) => {
                  const config = DOMAIN_CONFIG[topic.domain];
                  const colors = COLOR_CLASSES[config.color];
                  return (
                    <button key={topic.id} onClick={() => handleTopicClick(topic)} className="w-full text-left p-3 bg-slate-700/30 hover:bg-slate-700/50 rounded-xl transition-colors">
                      <div className="flex items-start gap-3">
                        <DomainIcon domain={topic.domain} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-medium text-sm text-white truncate">{tr(topic.topic, locale)}</span>
                            <span className={`flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-medium ${colors.bg} ${colors.text}`}>{topic.sessionsCount} {tr(T.sessions, locale)}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className={`text-[10px] ${colors.text}`}>{tr(config.label, locale)}</span>
                            <span className="text-[10px] text-slate-400">{tr(T.dominantFeeling, locale)}: {tr(topic.emotionalPattern.stateLabels, locale)}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {topics.length > 0 && (
            <div className="relative px-5 py-3 border-t border-slate-700/50 bg-slate-900/30">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-xs text-slate-500">{totalMentions} {tr(T.mentionsTotal, locale)}</span>
              </div>
            </div>
          )}
          <div className="h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500" />
        </div>
      </div>

      {/* Topic Detail Modal */}
      {selectedTopic && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedTopic(null)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <DomainIcon domain={selectedTopic.domain} size="sm" />
                <h2 className="text-lg font-semibold text-white">{tr(selectedTopic.topic, locale)}</h2>
              </div>
              <button onClick={() => setSelectedTopic(null)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-slate-800">
                <span className="text-slate-400">{tr(T.sessions, locale)}</span>
                <span className="text-2xl font-bold text-white">{selectedTopic.sessionsCount}</span>
              </div>
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${COLOR_CLASSES[DOMAIN_CONFIG[selectedTopic.domain].color].bg}`}>
                <span className={`text-sm font-medium ${COLOR_CLASSES[DOMAIN_CONFIG[selectedTopic.domain].color].text}`}>{tr(DOMAIN_CONFIG[selectedTopic.domain].label, locale)}</span>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl">
                <h4 className="text-sm font-medium text-violet-400 mb-2">{tr(T.emotionalPattern, locale)}</h4>
                <p className="text-sm text-slate-300 mb-2"><span className="text-slate-400">{tr(T.dominantFeeling, locale)}:</span> <span className="font-medium text-white">{tr(selectedTopic.emotionalPattern.stateLabels, locale)}</span></p>
                <p className="text-sm text-slate-300">{tr(selectedTopic.emotionalPattern.insight, locale)}</p>
              </div>
              <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-emerald-400">{tr(selectedTopic.trend.label, locale)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View All Modal */}
      {showAllModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowAllModal(false)} />
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">{tr(T.title, locale)}</h2>
              <button onClick={() => setShowAllModal(false)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[calc(80vh-80px)]">
              <div className="space-y-3">
                {topics.map((topic) => {
                  const config = DOMAIN_CONFIG[topic.domain];
                  const colors = COLOR_CLASSES[config.color];
                  return (
                    <button key={topic.id} onClick={() => { setShowAllModal(false); setSelectedTopic(topic); }} className="w-full text-left p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <DomainIcon domain={topic.domain} size="sm" />
                        <span className="font-medium text-white">{tr(topic.topic, locale)}</span>
                        <span className={`ml-auto px-2 py-0.5 rounded text-xs font-medium ${colors.bg} ${colors.text}`}>{topic.sessionsCount}</span>
                      </div>
                      <p className="text-sm text-slate-400 line-clamp-2">{tr(topic.emotionalPattern.insight, locale)}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
