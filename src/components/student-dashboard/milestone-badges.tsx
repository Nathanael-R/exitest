/**
 * Silent Oculus - Milestone Badges Widget
 * Supports: English (en), German (de), Spanish (es)
 * 
 * Copy to: src/components/student-dashboard/milestone-badges-widget.tsx
 */

import React, { useState, useMemo } from 'react';
import {
  Award, Trophy, Star, Zap, Flame, Target, Crown, Shield, Rocket,
  TrendingUp, Calendar, Clock, Users, Mic, Share2, Lock,
  Check, ChevronRight, Gift
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/lib/authStore';

import { useStudentLevel } from '@/data/hooks/student-dashboard/useStudentLevel';

// =============================================================================
// i18n SETUP
// =============================================================================

type Locale = 'en' | 'de' | 'es';
interface L { en: string; de: string; es: string; }

const getLocale = (lang: string): Locale => {
  const l = lang.toLowerCase().split('-')[0];
  if (l === 'de') return 'de';
  if (l === 'es') return 'es';
  return 'en';
};

const tr = (s: L, locale: Locale) => s[locale];

const T = {
  title: { en: 'Milestone Badges', de: 'Meilenstein-Abzeichen', es: 'Insignias de Logros' },
  earned: { en: 'earned', de: 'verdient', es: 'ganadas' },
  howToEarn: { en: '🎯 How to Earn', de: '🎯 So verdienst du', es: '🎯 Cómo ganar' },
  allBadges: { en: 'All Badges', de: 'Alle Abzeichen', es: 'Todas' },
  sessions: { en: 'Sessions', de: 'Sessions', es: 'Sesiones' },
  streaks: { en: 'Streaks', de: 'Serien', es: 'Rachas' },
  performance: { en: 'Performance', de: 'Leistung', es: 'Rendimiento' },
  special: { en: 'Special', de: 'Spezial', es: 'Especial' },
  badgeEarned: { en: 'Earned', de: 'Verdient', es: 'Ganada' },
  viewProgress: { en: 'View All Progress', de: 'Fortschritt anzeigen', es: 'Ver progreso' },
  remaining: { en: 'remaining', de: 'übrig', es: 'restantes' },
  badges: { en: 'badges', de: 'Abzeichen', es: 'insignias' },
  shareAchievement: { en: 'Share Achievement', de: 'Erfolg teilen', es: 'Compartir logro' },
  toUnlock: { en: 'To Unlock', de: 'Zum Freischalten', es: 'Para desbloquear' },
  rarity: { en: 'Rarity', de: 'Seltenheit', es: 'Rareza' },
  moreToUnlock: { en: 'more to unlock', de: 'mehr zum Freischalten', es: 'más para desbloquear' },
  nextBadge: { en: '🎯 Next Badge', de: '🎯 Nächstes Abzeichen', es: '🎯 Próxima insignia' },
  progress: { en: 'Progress', de: 'Fortschritt', es: 'Progreso' },
  completeSessions: { en: 'Complete Sessions', de: 'Sessions absolvieren', es: 'Completar sesiones' },
  eachSessionCloser: { en: 'Each session brings you closer', de: 'Jede Session bringt dich näher', es: 'Cada sesión te acerca más' },
  buildStreaks: { en: 'Build Streaks', de: 'Serien aufbauen', es: 'Construir rachas' },
  practiceDaily: { en: 'Practice daily for streak badges', de: 'Übe täglich für Serien-Abzeichen', es: 'Practica diariamente para rachas' },
  hitHighScores: { en: 'Hit High Scores', de: 'Hohe Punkte erreichen', es: 'Lograr puntuaciones altas' },
  aimFor: { en: 'Aim for 70+, 80+, 90+', de: 'Ziele auf 70+, 80+, 90+', es: 'Apunta a 70+, 80+, 90+' },
  shareWins: { en: 'Share Wins', de: 'Erfolge teilen', es: 'Compartir victorias' },
  shareToUnlock: { en: 'Share for social badges', de: 'Teile für soziale Abzeichen', es: 'Comparte para insignias sociales' },
  howToEarnDesc: { en: 'Unlock badges by completing activities:', de: 'Schalte Abzeichen frei durch Aktivitäten:', es: 'Desbloquea insignias completando actividades:' },
};

const RARITY: Record<string, L> = {
  Common: { en: 'Common', de: 'Gewöhnlich', es: 'Común' },
  Uncommon: { en: 'Uncommon', de: 'Ungewöhnlich', es: 'Poco común' },
  Rare: { en: 'Rare', de: 'Selten', es: 'Raro' },
  Epic: { en: 'Epic', de: 'Episch', es: 'Épico' },
  Legendary: { en: 'Legendary', de: 'Legendär', es: 'Legendario' },
};

// =============================================================================
// BADGE SYSTEM
// =============================================================================

import { BADGES, TIERS, Badge, BadgeTier } from '@/data/static/badges';

const CATEGORIES = (locale: Locale) => [
  { id: 'howto', name: tr(T.howToEarn, locale), icon: <Gift className="w-4 h-4" />, highlight: true },
  { id: 'all', name: tr(T.allBadges, locale), icon: <Award className="w-4 h-4" /> },
  { id: 'sessions', name: tr(T.sessions, locale), icon: <Mic className="w-4 h-4" /> },
  { id: 'streaks', name: tr(T.streaks, locale), icon: <Flame className="w-4 h-4" /> },
  { id: 'performance', name: tr(T.performance, locale), icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'special', name: tr(T.special, locale), icon: <Crown className="w-4 h-4" /> },
];

const RARITY_COLORS: Record<string, string> = { Common: 'text-slate-400', Uncommon: 'text-emerald-400', Rare: 'text-blue-400', Epic: 'text-violet-400', Legendary: 'text-amber-400' };

// =============================================================================
// COMPONENT
// =============================================================================

export default function MilestoneBadges() {
  const { i18n } = useTranslation();
  const locale = getLocale(i18n.language);
  const user = useAuthStore((s) => s.user);
  const userId = user?.uid || '';

  // We only need the session level data (count) to calculate badges locally
  const { data: levelData, isLoading: levelLoading } = useStudentLevel(userId);

  const [selectedBadge, setSelectedBadge] = useState<(Badge & { progress: number; unlocked: boolean }) | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const badges = useMemo(() => {
    const totalSessions = (levelData as any)?.count || 0;

    return BADGES.map(badge => {
      let progress = 0;
      let unlocked = false;

      // Logic for Session-based badges
      if (badge.progressType === 'sessions') {
        progress = Math.min(totalSessions, badge.maxProgress);
        unlocked = totalSessions >= badge.maxProgress;
      }

      // Logic for other types (Simulation/Mock for now unless data is available)
      // For streaks/scores, we default to 0 or check if we had that data in levelData
      else if (badge.progressType === 'streak_days') {
        // Placeholder: If we had streak data, we'd use it here. 
        // For now, let's auto-unlock small streaks if session count is high enough as a proxy?
        // Or just keep them locked/0 for now.
        progress = 0;
        unlocked = false;
      }
      else {
        progress = 0;
        unlocked = false;
      }

      return { ...badge, progress, unlocked };
    });
  }, [levelData]);

  const filtered = useMemo(() => {
    if (activeCategory === 'all' || activeCategory === 'howto') return badges;
    return badges.filter(b => b.category === activeCategory);
  }, [badges, activeCategory]);

  const unlockedCount = badges.filter(b => b.unlocked).length;
  const isLoading = levelLoading;
  const categories = CATEGORIES(locale);

  const tips = [
    { icon: <Mic className="w-5 h-5" />, title: tr(T.completeSessions, locale), desc: tr(T.eachSessionCloser, locale) },
    { icon: <Flame className="w-5 h-5" />, title: tr(T.buildStreaks, locale), desc: tr(T.practiceDaily, locale) },
    { icon: <Target className="w-5 h-5" />, title: tr(T.hitHighScores, locale), desc: tr(T.aimFor, locale) },
    { icon: <Share2 className="w-5 h-5" />, title: tr(T.shareWins, locale), desc: tr(T.shareToUnlock, locale) },
  ];

  return (
    <div className="w-full">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800/50 via-slate-900/70 to-slate-950/80 backdrop-blur-xl border border-slate-700/40 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800/20 via-transparent to-slate-950/40" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-600/5 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

        {/* Header */}
        <div className="relative px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 blur-lg opacity-50" />
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Award className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{tr(T.title, locale)}</h2>
              <p className="text-xs text-slate-400">{unlockedCount} / {badges.length} {tr(T.earned, locale)}</p>
            </div>
          </div>
          <div className="relative w-12 h-12">
            <svg className="w-12 h-12 -rotate-90">
              <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-700" />
              <circle cx="24" cy="24" r="20" fill="none" stroke="url(#badgeGrad)" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${(unlockedCount / badges.length) * 125.6} 125.6`} />
              <defs><linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#8b5cf6" /></linearGradient></defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center"><span className="text-xs font-bold text-white">{Math.round((unlockedCount / badges.length) * 100)}%</span></div>
          </div>
        </div>

        {/* Categories */}
        <div className="relative px-4 py-3 border-b border-slate-700/30 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${activeCategory === cat.id ? cat.highlight ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/30 text-violet-300 border border-violet-500/30' : 'bg-slate-700/50 text-white' : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/30'}`}>
                {cat.icon}<span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="relative px-5 py-4 min-h-[300px] max-h-[400px] overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-48"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-400" /></div>
          ) : activeCategory === 'howto' ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-300 mb-4">{tr(T.howToEarnDesc, locale)}</p>
              <div className="grid gap-3">
                {tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-700/20 border border-slate-600/20">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-400">{tip.icon}</div>
                    <div><p className="text-sm font-medium text-white">{tip.title}</p><p className="text-xs text-slate-400">{tip.desc}</p></div>
                  </div>
                ))}
              </div>
              {(() => {
                const next = badges.find(b => !b.unlocked);
                if (!next) return null;
                const tier = TIERS[next.tier];
                return (
                  <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                    <p className="text-xs text-amber-400 mb-2 font-medium">{tr(T.nextBadge, locale)}</p>
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tier.gradient} flex items-center justify-center text-white`}>{next.icon}</div>
                      <div>
                        <p className="text-white font-medium">{tr(next.name, locale)}</p>
                        <p className="text-xs text-slate-400">{tr(next.requirement, locale)}</p>
                        <div className="mt-1 w-32 h-1.5 bg-slate-700 rounded-full overflow-hidden"><div className={`h-full bg-gradient-to-r ${tier.gradient}`} style={{ width: `${(next.progress / next.maxProgress) * 100}%` }} /></div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {filtered.map(badge => {
                const tier = TIERS[badge.tier];
                return (
                  <button key={badge.id} onClick={() => setSelectedBadge(badge)} className={`relative p-3 rounded-xl text-center transition-all hover:scale-105 ${badge.unlocked ? `${tier.bg} border ${tier.border} hover:shadow-lg ${tier.glow}` : 'bg-slate-800/40 border border-slate-700/30 opacity-60 hover:opacity-80'}`}>
                    <div className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${badge.unlocked ? `bg-gradient-to-br ${tier.gradient} shadow-lg` : 'bg-slate-700/50 border border-slate-600/50'}`}>
                      <div className={badge.unlocked ? 'text-white' : 'text-slate-500'}>{badge.icon}</div>
                      {!badge.unlocked && <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center"><Lock className="w-2.5 h-2.5 text-slate-500" /></div>}
                    </div>
                    <p className={`text-xs font-medium truncate ${badge.unlocked ? tier.text : 'text-slate-500'}`}>{tr(badge.name, locale)}</p>
                    {!badge.unlocked && badge.progress > 0 && <div className="mt-1 w-full h-1 bg-slate-700 rounded-full overflow-hidden"><div className={`h-full bg-gradient-to-r ${tier.gradient}`} style={{ width: `${(badge.progress / badge.maxProgress) * 100}%` }} /></div>}
                    {badge.unlocked && <div className="flex items-center justify-center gap-1 mt-1"><Check className="w-3 h-3 text-emerald-400" /><span className="text-xs text-emerald-400">{tr(T.badgeEarned, locale)}</span></div>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="relative px-5 py-4 border-t border-slate-700/50 bg-slate-900/30">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500"><span className="text-amber-400 font-medium">{unlockedCount}</span> {tr(T.badges, locale)} {tr(T.earned, locale)} • <span className="text-slate-400">{badges.length - unlockedCount}</span> {tr(T.remaining, locale)}</p>
            <button className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1.5">{tr(T.viewProgress, locale)}<ChevronRight className="w-3.5 h-3.5" /></button>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-amber-500 via-violet-500 to-amber-500" />
      </div>

      {/* Modal */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedBadge(null)} />
          <div className="relative w-full max-w-md bg-gradient-to-br from-slate-900/98 via-slate-800/95 to-slate-900/98 backdrop-blur-xl rounded-3xl border border-slate-600/50 shadow-2xl overflow-hidden">
            <div className="relative p-6">
              <button onClick={() => setSelectedBadge(null)} className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-slate-700/50 hover:bg-slate-700 flex items-center justify-center"><span className="text-slate-400 text-xl">×</span></button>
              <div className="flex justify-center mb-4">
                <div className={`w-24 h-24 rounded-2xl flex items-center justify-center ${selectedBadge.unlocked ? `bg-gradient-to-br ${TIERS[selectedBadge.tier].gradient} shadow-2xl` : 'bg-slate-700/50 border border-slate-600/50'}`}>
                  <div className={`scale-150 ${selectedBadge.unlocked ? 'text-white' : 'text-slate-500'}`}>{selectedBadge.icon}</div>
                </div>
              </div>
              <div className="text-center mb-6">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${TIERS[selectedBadge.tier].bg} ${TIERS[selectedBadge.tier].text} border ${TIERS[selectedBadge.tier].border}`}>{tr(TIERS[selectedBadge.tier].name, locale)} Badge</div>
                <h3 className="text-2xl font-bold text-white mb-1">{tr(selectedBadge.name, locale)}</h3>
                <p className={`text-sm ${TIERS[selectedBadge.tier].text} font-medium mb-3`}>"{tr(selectedBadge.title, locale)}"</p>
                <p className="text-sm text-slate-300">{tr(selectedBadge.description, locale)}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-slate-700/30 border border-slate-600/30 text-center"><p className="text-xs text-slate-400 mb-1">{tr(T.toUnlock, locale)}</p><p className="text-sm text-white font-medium">{tr(selectedBadge.requirement, locale)}</p></div>
                <div className="p-3 rounded-xl bg-slate-700/30 border border-slate-600/30 text-center"><p className="text-xs text-slate-400 mb-1">{tr(T.rarity, locale)}</p><p className={`text-sm font-medium ${RARITY_COLORS[selectedBadge.rarity]}`}>{tr(RARITY[selectedBadge.rarity], locale)}</p></div>
              </div>
              {selectedBadge.unlocked ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center mb-4"><div className="flex items-center justify-center gap-2"><Check className="w-5 h-5 text-emerald-400" /><span className="text-emerald-400 font-medium">{tr(T.badgeEarned, locale)}!</span></div></div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-700/30 border border-slate-600/30 mb-4">
                  <div className="flex items-center justify-between mb-2"><span className="text-sm text-slate-400">{tr(T.progress, locale)}</span><span className="text-sm text-white font-medium">{selectedBadge.progress}/{selectedBadge.maxProgress}</span></div>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden"><div className={`h-full bg-gradient-to-r ${TIERS[selectedBadge.tier].gradient}`} style={{ width: `${(selectedBadge.progress / selectedBadge.maxProgress) * 100}%` }} /></div>
                  <p className="text-xs text-slate-500 mt-2 text-center">{selectedBadge.maxProgress - selectedBadge.progress} {tr(T.moreToUnlock, locale)}</p>
                </div>
              )}
              {selectedBadge.unlocked && <button className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-violet-500/30"><Share2 className="w-4 h-4" />{tr(T.shareAchievement, locale)}</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
