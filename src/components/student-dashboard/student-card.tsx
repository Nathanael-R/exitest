/**
 * Silent Oculus - Member Card Widget
 * TypeScript version with proper interfaces
 * Supports: English (en), German (de), Spanish (es)
 */

import React, { useMemo, useState } from "react";
import { Crown, Award, Settings, ChevronRight, Sparkles, TrendingUp, Clock, Target, User, Play, LogOut, Edit3, Camera, X, Shield, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/lib/authStore";
import { useStudentLevel } from "@/data/hooks/student-dashboard/useStudentLevel";

import { useOniokoUser } from "@/hooks/useOniokoUser";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

type Locale = "en" | "de" | "es";
type MaxWidth = "sm" | "md" | "lg" | "full";

interface LocalizedString { en: string; de: string; es: string; }





export interface StudentCardProps {
  /** Callback when user starts a new session */
  onStartNewSession?: () => void;
  /** Callback when user opens their profile */
  onOpenProfile?: () => void;
  /** Callback when user opens settings */
  onOpenSettings?: () => void;
  /** Callback when user logs out */
  onLogout?: () => void;
  /** Current language code */
  language?: Locale;
  /** Maximum width of the card */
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

const T = {
  levelProgress: { en: "Level Progress", de: "Level-Fortschritt", es: "Progreso de Nivel" },
  sessionsTo: { en: "sessions to", de: "Sessions bis", es: "sesiones para" },
  sessions: { en: "Sessions", de: "Sessions", es: "Sesiones" },
  badges: { en: "Badges", de: "Abzeichen", es: "Insignias" },
  avgScore: { en: "Avg Score", de: "Durchschnitt", es: "Promedio" },
  memberSince: { en: "Member since", de: "Mitglied seit", es: "Miembro desde" },
  newSession: { en: "New Session", de: "Neue Session", es: "Nueva Sesión" },
  profile: { en: "Profile", de: "Profil", es: "Perfil" },
  settings: { en: "Settings", de: "Einstellungen", es: "Configuración" },
  logout: { en: "Log Out", de: "Abmelden", es: "Cerrar Sesión" },
  editProfile: { en: "Edit Profile", de: "Profil bearbeiten", es: "Editar Perfil" },
  security: { en: "Security", de: "Sicherheit", es: "Seguridad" },
  twoFactor: { en: "2FA Enabled", de: "2FA aktiviert", es: "2FA Activado" },
  achievements: { en: "Achievements", de: "Erfolge", es: "Logros" },
  uploadPhoto: { en: "Upload Photo", de: "Foto hochladen", es: "Subir Foto" },
  save: { en: "Save", de: "Speichern", es: "Guardar" },
  cancel: { en: "Cancel", de: "Abbrechen", es: "Cancelar" },
};

const LEVELS: { name: LocalizedString; color: string; gradient: string; minSessions: number }[] = [
  { name: { en: "Novice", de: "Anfänger", es: "Novato" }, color: "text-slate-400", gradient: "from-slate-400 to-slate-500", minSessions: 0 },
  { name: { en: "Adept", de: "Lehrling", es: "Adepto" }, color: "text-emerald-400", gradient: "from-emerald-400 to-teal-500", minSessions: 10 },
  { name: { en: "Sovereign", de: "Souverän", es: "Soberano" }, color: "text-blue-400", gradient: "from-blue-400 to-cyan-500", minSessions: 25 },
  { name: { en: "Master", de: "Meister", es: "Maestro" }, color: "text-violet-400", gradient: "from-violet-400 to-purple-500", minSessions: 50 },
  { name: { en: "Transcendent", de: "Transzendent", es: "Trascendente" }, color: "text-amber-400", gradient: "from-amber-400 to-orange-500", minSessions: 100 },
];

const MAX_WIDTH_CLASSES: Record<MaxWidth, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  full: "max-w-xl",
};

// ============================================================================
// COMPONENT
// ============================================================================

import { BADGES } from "@/data/static/badges";

// ... (omitted parts)

export default function StudentCardComponent({
  onStartNewSession,
  onOpenProfile,
  onOpenSettings,
  onLogout,
  language: propLanguage,
  maxWidth = "md",
}: StudentCardProps) {
  const { i18n } = useTranslation();
  const locale = propLanguage || getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || "";

  const { data: levelData, isLoading: levelLoading } = useStudentLevel(userId);
  const { data: oniokoUser } = useOniokoUser();

  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);

  const displayName: string = user?.displayName || (oniokoUser as any)?.name || "User";
  const email = user?.email || "";
  const avatarUrl = user?.photoURL || null;
  const initials = displayName.split(" ").filter((n: string) => n).map((n: string) => n[0]).join("").toUpperCase().slice(0, 2) || "U";

  const { level, progress, sessionsToNext, nextLevelName } = useMemo(() => {
    const sessions = (levelData as any)?.count || 0;
    let currentLevel = LEVELS[0];
    let nextLevel = LEVELS[1];
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (sessions >= LEVELS[i].minSessions) {
        currentLevel = LEVELS[i];
        nextLevel = LEVELS[i + 1] || LEVELS[i];
        break;
      }
    }
    const sessionsInLevel = sessions - currentLevel.minSessions;
    const sessionsNeeded = nextLevel.minSessions - currentLevel.minSessions;
    const prog = sessionsNeeded > 0 ? Math.round((sessionsInLevel / sessionsNeeded) * 100) : 100;
    return { level: currentLevel, progress: Math.min(100, prog), sessionsToNext: Math.max(0, nextLevel.minSessions - sessions), nextLevelName: nextLevel.name };
  }, [levelData]);

  const totalSessions = (levelData as any)?.count || 0;

  // Calculate unlocked badges based on session count
  const unlockedBadges = useMemo(() => {
    return BADGES.filter(b => b.progressType === 'sessions' && totalSessions >= b.maxProgress).length;
  }, [totalSessions]);

  const isLoading = levelLoading;

  const memberSince = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString({ en: "en-US", de: "de-DE", es: "es-ES" }[locale], { month: "long", year: "numeric" })
    : null;

  const handleStartNewSession = () => onStartNewSession ? onStartNewSession() : alert("Starting new session...");
  const handleOpenProfile = () => onOpenProfile ? onOpenProfile() : setIsProfileModalOpen(true);
  const handleOpenSettings = () => onOpenSettings ? onOpenSettings() : setIsSettingsModalOpen(true);
  const handleLogout = () => onLogout ? onLogout() : alert("Logging out...");

  return (
    <>
      <div className={`w-full ${MAX_WIDTH_CLASSES[maxWidth]}`}>
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 backdrop-blur-xl border border-slate-700/40 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/20 via-transparent to-slate-950/40" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

          <div className="relative p-5">
            {isLoading ? (
              <div className="flex items-center justify-center h-48"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-400" /></div>
            ) : (
              <>
                {/* Avatar & Name */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="relative cursor-pointer" onClick={() => setIsAvatarModalOpen(true)}>
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={displayName} className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-600/50" />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center border-2 border-violet-500/30">
                        <span className="text-xl font-bold text-white">{initials}</span>
                      </div>
                    )}
                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br ${level.gradient} flex items-center justify-center border-2 border-slate-900 text-[10px] font-bold text-white`}>
                      {LEVELS.indexOf(level) + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-bold text-white truncate">{displayName}</h2>
                    {email && <p className="text-xs text-slate-400 truncate mb-1">{email}</p>}
                    <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r ${level.gradient} bg-opacity-20`}>
                      <Crown className={`w-3 h-3 ${level.color}`} />
                      <span className={level.color}>{tr(level.name, locale)}</span>
                    </div>
                  </div>
                  <button onClick={handleOpenSettings} className="w-9 h-9 rounded-xl bg-slate-700/40 hover:bg-slate-700/60 flex items-center justify-center border border-slate-600/30">
                    <Settings className="w-4 h-4 text-slate-400" />
                  </button>
                </div>

                {/* Level Progress */}
                <div className="mb-5 p-4 rounded-xl bg-slate-700/20 border border-slate-600/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-violet-400" /><span className="text-sm font-medium text-white">{tr(T.levelProgress, locale)}</span></div>
                    <span className="text-xs text-slate-400">{progress}%</span>
                  </div>
                  <div className="relative h-3 rounded-full bg-slate-700/50 overflow-hidden mb-2">
                    <div className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${level.gradient}`} style={{ width: `${progress}%` }}>
                      <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className={level.color}>{tr(level.name, locale)}</span>
                    <span className="text-slate-400">{sessionsToNext} {tr(T.sessionsTo, locale)} {tr(nextLevelName, locale)}</span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20 text-center">
                    <Target className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
                    <p className="text-xl font-bold text-white">{totalSessions}</p>
                    <p className="text-xs text-slate-500">{tr(T.sessions, locale)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20 text-center">
                    <Award className="w-3.5 h-3.5 text-amber-400 mx-auto mb-1" />
                    <p className="text-xl font-bold text-white">{unlockedBadges}</p>
                    <p className="text-xs text-slate-500">{tr(T.badges, locale)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-700/20 border border-slate-600/20 text-center">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-400 mx-auto mb-1" />
                    <p className="text-xl font-bold text-white">--</p>
                    <p className="text-xs text-slate-500">{tr(T.avgScore, locale)}</p>
                  </div>
                </div>

                {/* Security Accordion */}
                <div className="mb-4">
                  <button onClick={() => setIsSecurityOpen(!isSecurityOpen)} className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/30 hover:border-slate-600/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center"><Shield className="w-4 h-4 text-emerald-400" /></div>
                      <div className="text-left">
                        <p className="text-sm text-white font-medium">{tr(T.security, locale)}</p>
                        <p className="text-xs text-emerald-400">{tr(T.twoFactor, locale)}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isSecurityOpen ? "rotate-90" : ""}`} />
                  </button>
                  {isSecurityOpen && (
                    <div className="mt-2 p-3 rounded-xl bg-slate-800/50 border border-slate-700/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">{tr(T.twoFactor, locale)}</span>
                        <span className="flex items-center gap-1 text-xs text-emerald-400"><Check className="w-3 h-3" /> Active</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Member Since */}
                {memberSince && (
                  <div className="flex items-center justify-between py-3 border-t border-slate-700/30 mb-4">
                    <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-slate-500" /><span className="text-xs text-slate-500">{tr(T.memberSince, locale)}</span></div>
                    <span className="text-xs text-slate-400">{memberSince}</span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button onClick={handleStartNewSession} className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-medium rounded-xl hover:opacity-90 shadow-lg shadow-violet-500/20">
                    <Sparkles className="w-4 h-4" />{tr(T.newSession, locale)}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={handleOpenProfile} className="flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs text-white transition-colors">
                      <Edit3 className="w-3.5 h-3.5" />{tr(T.editProfile, locale)}
                    </button>
                    <button onClick={handleOpenSettings} className="flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs text-white transition-colors">
                      <Settings className="w-3.5 h-3.5" />{tr(T.settings, locale)}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-violet-500" />
        </div>
      </div>

      {/* Avatar Upload Modal */}
      {isAvatarModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsAvatarModalOpen(false)} />
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">{tr(T.uploadPhoto, locale)}</h3>
              <button onClick={() => setIsAvatarModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-violet-500/50 transition-colors cursor-pointer mb-4">
              <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center mx-auto mb-3"><Camera className="w-8 h-8 text-slate-400" /></div>
              <p className="text-white text-sm mb-1">Click to upload or drag & drop</p>
              <p className="text-slate-500 text-xs">JPG, PNG • Max 5MB</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setIsAvatarModalOpen(false)} className="flex-1 py-2.5 rounded-xl bg-slate-700 text-white text-sm hover:bg-slate-600 transition-colors">{tr(T.cancel, locale)}</button>
              <button className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white text-sm hover:bg-violet-500 transition-colors">{tr(T.save, locale)}</button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsSettingsModalOpen(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">{tr(T.settings, locale)}</h2>
              <button onClick={() => setIsSettingsModalOpen(false)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-3">
              <button className="w-full flex items-center gap-3 p-3 bg-slate-800/50 hover:bg-slate-800 rounded-xl transition-colors">
                <Shield className="w-5 h-5 text-slate-400" /><span className="text-sm text-white">Privacy & Security</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Edit Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsProfileModalOpen(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-white">{tr(T.editProfile, locale)}</h2>
              <button onClick={() => setIsProfileModalOpen(false)} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Name</label>
                <input type="text" defaultValue={displayName} className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white focus:border-violet-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Email</label>
                <input type="email" defaultValue={email} className="w-full px-3 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white focus:border-violet-500 focus:outline-none" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsProfileModalOpen(false)} className="flex-1 py-2.5 rounded-xl bg-slate-700 text-white text-sm hover:bg-slate-600 transition-colors">{tr(T.cancel, locale)}</button>
                <button className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white text-sm hover:bg-violet-500 transition-colors">{tr(T.save, locale)}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
