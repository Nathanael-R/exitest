/**
 * Silent Oculus - Dashboard Header Widget
 * TypeScript version with proper interfaces
 * Supports: English (en), German (de), Spanish (es)
 */

import React, { useState, useEffect, useMemo } from "react";
import {
  ChevronDown,
  Play,
  BarChart3,
  User,
  Flame,
  Target,
  Clock,
  TrendingUp,
  Eye,
  Activity,
  Shield,
  Menu,
  X,
  Settings,
  LogOut,
  HelpCircle,
  Bell,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";
import { useStudentLevel } from "@/data/hooks/student-dashboard/useStudentLevel";
import { useOniokoUser } from "@/hooks/useOniokoUser";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type Locale = "en" | "de" | "es";
type SessionType = "observer" | "classes" | string;

interface LocalizedString {
  en: string;
  de: string;
  es: string;
}

interface Language {
  code: Locale;
  flag: string;
  name: string;
}

interface UserData {
  name: string;
  streak: number;
  totalSessions: number;
  avgScore: number;
  practiceHours: number;
  improvementThisMonth: number;
  usedMinutes: number;
  totalMinutes: number;
}

interface HeaderNavWidgetProps {
  /** Callback when user starts a session. Receives session type ('observer' | 'classes') */
  onStartSession?: (type: SessionType) => void;
  /** Callback when user opens settings */
  onOpenSettings?: () => void;
  /** Callback when user opens profile */
  onOpenProfile?: () => void;
  /** Callback when user opens notifications */
  onOpenNotifications?: () => void;
  /** Current language code */
  language?: Locale;
  /** Callback when language changes */
  onLanguageChange?: (code: Locale) => void;
}

interface Translations {
  greeting: () => string;
  subtitle: string;
  streak: string;
  sessions: string;
  sessionsLabel: string;
  avgScore: string;
  points: string;
  invested: string;
  thisMonth: string;
  better: string;
  yourMinutes: string;
  remaining: string;
  startSession: string;
  eventObserver: string;
  performanceClasses: string;
  profile: string;
  settings: string;
  help: string;
  logout: string;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split("-")[0];
  return l === "de" ? "de" : l === "es" ? "es" : "en";
};

// ============================================================================
// COMPONENT
// ============================================================================

export default function HeaderNavWidget({
  onStartSession,
  onOpenSettings,
  onOpenProfile,
  onOpenNotifications,
  language: propLanguage,
  onLanguageChange,
}: HeaderNavWidgetProps) {
  const { i18n } = useTranslation();
  const locale = propLanguage || getLocale(i18n.language);
  
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";
  const { data: levelData } = useStudentLevel(userId);
  const { data: oniokoUser } = useOniokoUser();

  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [langOpen, setLangOpen] = useState<boolean>(false);
  const [startMenuOpen, setStartMenuOpen] = useState<boolean>(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const languages: Language[] = useMemo(
    () => [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "Deutsch" },
      { code: "es", flag: "🇪🇸", name: "Español" },
    ],
    []
  );

  const currentLang = languages.find((l) => l.code === locale);

  // User data from backend or defaults
  const userData: UserData = useMemo(() => {
    const displayName: string = user?.displayName || (oniokoUser as any)?.name || "User";
    const totalSessions = (levelData as any)?.count || 0;
    
    return {
      name: displayName,
      streak: 12, // TODO: Get from backend
      totalSessions,
      avgScore: 78, // TODO: Get from backend
      practiceHours: 5.2, // TODO: Get from backend
      improvementThisMonth: 12, // TODO: Get from backend
      usedMinutes: 312, // TODO: Get from backend
      totalMinutes: 10000, // TODO: Get from backend/subscription
    };
  }, [user, oniokoUser, levelData]);

  // Translations
  const translations: Record<Locale, Translations> = useMemo(
    () => ({
      en: {
        greeting: () => {
          const hour = currentTime.getHours();
          if (hour < 12) return "Good morning";
          if (hour < 17) return "Good afternoon";
          return "Good evening";
        },
        subtitle: "You're on fire! Keep the momentum going.",
        streak: "Day Streak",
        sessions: "Sessions",
        sessionsLabel: "Sessions this month",
        avgScore: "AVG SCORE",
        points: "Points",
        invested: "INVESTED",
        thisMonth: "This month",
        better: "BETTER",
        yourMinutes: "Your Minutes",
        remaining: "remaining",
        startSession: "Start Session",
        eventObserver: "Turn on Event Observer",
        performanceClasses: "Turn on Performance Classes",
        profile: "Profile",
        settings: "Settings",
        help: "Help & Support",
        logout: "Log Out",
      },
      de: {
        greeting: () => {
          const hour = currentTime.getHours();
          if (hour < 12) return "Guten Morgen";
          if (hour < 17) return "Guten Tag";
          return "Guten Abend";
        },
        subtitle: "Du bist on Fire! Bleib dran.",
        streak: "Tage Streak",
        sessions: "Sessions",
        sessionsLabel: "Sessions diesen Monat",
        avgScore: "Ø SCORE",
        points: "Punkte",
        invested: "INVESTIERT",
        thisMonth: "Diesen Monat",
        better: "BESSER",
        yourMinutes: "Deine Minuten",
        remaining: "verbleibend",
        startSession: "Session starten",
        eventObserver: "Event Observer aktivieren",
        performanceClasses: "Performance Classes aktivieren",
        profile: "Profil",
        settings: "Einstellungen",
        help: "Hilfe & Support",
        logout: "Abmelden",
      },
      es: {
        greeting: () => {
          const hour = currentTime.getHours();
          if (hour < 12) return "Buenos días";
          if (hour < 17) return "Buenas tardes";
          return "Buenas noches";
        },
        subtitle: "¡Estás en racha! Sigue así.",
        streak: "Días Racha",
        sessions: "Sesiones",
        sessionsLabel: "Sesiones este mes",
        avgScore: "PROMEDIO",
        points: "Puntos",
        invested: "INVERTIDO",
        thisMonth: "Este mes",
        better: "MEJOR",
        yourMinutes: "Tus Minutos",
        remaining: "restantes",
        startSession: "Iniciar Sesión",
        eventObserver: "Activar Event Observer",
        performanceClasses: "Activar Performance Classes",
        profile: "Perfil",
        settings: "Configuración",
        help: "Ayuda y Soporte",
        logout: "Cerrar Sesión",
      },
    }),
    [currentTime]
  );

  const t = translations[locale] || translations.en;

  const closeAllDropdowns = (): void => {
    setLangOpen(false);
    setStartMenuOpen(false);
    setProfileMenuOpen(false);
  };

  const gridPattern: React.CSSProperties = {
    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
    backgroundSize: "32px 32px",
  };

  const handleLanguageChange = (code: Locale): void => {
    if (onLanguageChange) {
      onLanguageChange(code);
    }
    setLangOpen(false);
  };

  const handleStartSession = (type: SessionType): void => {
    if (onStartSession) {
      onStartSession(type);
    }
    setStartMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <div
      className="w-full flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      onClick={closeAllDropdowns}
    >
      {/* NAV BAR */}
      <nav className="flex-shrink-0 border-b border-slate-800/50 bg-slate-950/90 sticky top-0 z-50">
        <div className="flex items-center justify-between h-14 px-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center border border-slate-600/50">
              <Eye className="w-4 h-4 text-slate-300" />
            </div>
            <span className="text-white font-bold tracking-wider text-sm">
              ONIOKO
            </span>
            <span className="text-slate-600 text-sm hidden sm:inline">|</span>
            <span className="text-slate-400 text-xs hidden sm:inline">
              the Silent Oculus
            </span>
          </div>

          {/* Desktop Nav Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLangOpen(!langOpen);
                  setStartMenuOpen(false);
                  setProfileMenuOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-slate-300 text-sm transition-colors"
              >
                <span>{currentLang?.flag}</span>
                <span className="hidden lg:inline">{currentLang?.code.toUpperCase()}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-[60] overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLanguageChange(lang.code);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-slate-700 transition-colors ${
                        locale === lang.code
                          ? "text-violet-400 bg-slate-700/50"
                          : "text-slate-300"
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenNotifications?.();
              }}
              className="w-9 h-9 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-slate-300 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full" />
            </button>

            {/* Start Session Button */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setStartMenuOpen(!startMenuOpen);
                  setLangOpen(false);
                  setProfileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-medium shadow-lg shadow-violet-500/25 transition-all"
              >
                <Play className="w-4 h-4" />
                {t.startSession}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {startMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-[60] overflow-hidden">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartSession("observer");
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-slate-700 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">
                        Event Observer
                      </p>
                      <p className="text-xs text-slate-400">
                        Real-time feedback
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartSession("classes");
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-slate-700 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <Activity className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">
                        Performance Classes
                      </p>
                      <p className="text-xs text-slate-400">Guided practice</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileMenuOpen(!profileMenuOpen);
                  setLangOpen(false);
                  setStartMenuOpen(false);
                }}
                className="w-9 h-9 rounded-full bg-violet-600/20 flex items-center justify-center border border-violet-500/30 hover:border-violet-500/50 transition-colors"
              >
                <User className="w-4 h-4 text-violet-400" />
              </button>
              {profileMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-[60] overflow-hidden">
                  <div className="p-3 border-b border-slate-700">
                    <p className="text-sm font-medium text-white truncate">
                      {userData.name}
                    </p>
                    <p className="text-xs text-slate-400">Sovereign III</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProfile?.();
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    {t.profile}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenSettings?.();
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    {t.settings}
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors">
                    <HelpCircle className="w-4 h-4" />
                    {t.help}
                  </button>
                  <div className="border-t border-slate-700">
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                      <LogOut className="w-4 h-4" />
                      {t.logout}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center text-slate-400"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-14 z-40 bg-slate-950/95 backdrop-blur-sm overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Start Session */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/30">
              <p className="text-sm font-medium text-violet-300 mb-3">
                {t.startSession}
              </p>
              <div className="ml-6 space-y-2">
                <button
                  onClick={() => handleStartSession("observer")}
                  className="w-full text-left text-violet-200 text-sm py-1"
                >
                  → {t.eventObserver}
                </button>
                <button
                  onClick={() => handleStartSession("classes")}
                  className="w-full text-left text-violet-200 text-sm py-1"
                >
                  → {t.performanceClasses}
                </button>
              </div>
            </div>

            {/* Profile Section */}
            <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-slate-700">
                <div className="w-10 h-10 rounded-full bg-violet-600/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">
                    {userData.name}
                  </p>
                  <p className="text-slate-400 text-xs">Sovereign III</p>
                </div>
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    onOpenProfile?.();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-2 py-2 text-slate-300 text-sm hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t.profile}
                </button>
                <button
                  onClick={() => {
                    onOpenSettings?.();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-2 py-2 text-slate-300 text-sm hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {t.settings}
                </button>
                <button className="w-full text-left px-2 py-2 text-slate-300 text-sm hover:bg-slate-700 rounded-lg transition-colors">
                  {t.help}
                </button>
              </div>
            </div>

            {/* Language */}
            <div className="pt-3 border-t border-slate-800">
              <p className="text-xs text-slate-500 mb-2 px-1">Language</p>
              <div className="flex gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`flex-1 px-3 py-2 rounded-lg text-sm transition-colors ${
                      locale === lang.code
                        ? "bg-violet-600 text-white"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {lang.flag} {lang.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Logout */}
            <button className="w-full mt-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium">
              {t.logout}
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="flex-1 px-3 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6 overflow-hidden">
        <div className="relative h-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 border border-slate-700/40">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/30 via-transparent to-slate-950/50" />
          <div className="absolute top-0 left-0 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange-600/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]" style={gridPattern} />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

          {/* Content */}
          <div className="relative h-full flex flex-col p-4 sm:p-5 lg:p-6">
            {/* Row 1: Greeting + Streak */}
            <div className="flex items-start justify-between gap-4 sm:gap-6 mb-4 sm:mb-5">
              <div className="flex-1 min-w-0">
                <p className="text-violet-400 text-xs font-medium mb-1">
                  {t.greeting()}
                </p>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2 truncate">
                  {userData.name} <span>👋</span>
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm">{t.subtitle}</p>
              </div>

              <div className="flex-shrink-0">
                <div className="px-3 py-2 sm:px-4 sm:py-3 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 shadow-lg shadow-orange-500/25">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    <div>
                      <p className="text-xl sm:text-2xl font-bold text-white leading-none">
                        {userData.streak}
                      </p>
                      <p className="text-orange-100 text-[10px] sm:text-xs">
                        {t.streak}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="p-3 sm:p-4 rounded-xl bg-slate-800/40 border border-slate-700/30">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-violet-500/20 flex items-center justify-center">
                    <Play className="w-3 h-3 sm:w-4 sm:h-4 text-violet-400" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold">
                    COMPLETED
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {userData.totalSessions}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500">
                  {t.sessions}
                </p>
              </div>

              <div className="p-3 sm:p-4 rounded-xl bg-slate-800/40 border border-slate-700/30">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <Target className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold">
                    {t.avgScore}
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {userData.avgScore}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500">
                  {t.points}
                </p>
              </div>

              <div className="p-3 sm:p-4 rounded-xl bg-slate-800/40 border border-slate-700/30">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-blue-400 font-bold">
                    {t.invested}
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {userData.practiceHours}h
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500">
                  {t.thisMonth}
                </p>
              </div>

              <div className="p-3 sm:p-4 rounded-xl bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/30">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/30 flex items-center justify-center">
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold">
                    {t.better}
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-emerald-400">
                  +{userData.improvementThisMonth}%
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500">
                  {t.thisMonth}
                </p>
              </div>
            </div>

            {/* Row 3: Progress Bar */}
            <div className="p-3 sm:p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-[10px] sm:text-xs text-slate-400">
                  {t.yourMinutes}
                </span>
                <span className="text-[10px] sm:text-xs text-white font-medium">
                  {userData.usedMinutes} / {userData.totalMinutes.toLocaleString()}{" "}
                  min
                </span>
              </div>
              <div className="h-1.5 sm:h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${(userData.usedMinutes / userData.totalMinutes) * 100}%`,
                  }}
                />
              </div>
              <p className="text-[9px] sm:text-[10px] text-slate-500 mt-1 sm:mt-1.5">
                {(userData.totalMinutes - userData.usedMinutes).toLocaleString()}{" "}
                min {t.remaining}
              </p>
            </div>
          </div>

          {/* Bottom Line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-blue-500 to-violet-500" />
        </div>
      </div>
    </div>
  );
}
