
import React from 'react';
import {
    Rocket, Mic, Zap, Shield, Crown, Flame, Calendar, Star, Trophy, Clock, Users, Gift
} from 'lucide-react';

export interface LocalizedString { en: string; de: string; es: string; }
type L = LocalizedString;

export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export const TIERS: Record<BadgeTier, { name: L; gradient: string; glow: string; bg: string; border: string; text: string }> = {
    bronze: { name: { en: 'Bronze', de: 'Bronze', es: 'Bronce' }, gradient: 'from-amber-700 via-amber-600 to-yellow-700', glow: 'shadow-amber-600/40', bg: 'bg-amber-900/30', border: 'border-amber-700/50', text: 'text-amber-400' },
    silver: { name: { en: 'Silver', de: 'Silber', es: 'Plata' }, gradient: 'from-slate-400 via-slate-300 to-slate-400', glow: 'shadow-slate-400/40', bg: 'bg-slate-600/30', border: 'border-slate-500/50', text: 'text-slate-300' },
    gold: { name: { en: 'Gold', de: 'Gold', es: 'Oro' }, gradient: 'from-yellow-500 via-amber-400 to-yellow-500', glow: 'shadow-yellow-500/50', bg: 'bg-yellow-900/30', border: 'border-yellow-600/50', text: 'text-yellow-400' },
    platinum: { name: { en: 'Platinum', de: 'Platin', es: 'Platino' }, gradient: 'from-cyan-400 via-teal-300 to-cyan-400', glow: 'shadow-cyan-400/50', bg: 'bg-cyan-900/30', border: 'border-cyan-500/50', text: 'text-cyan-400' },
    diamond: { name: { en: 'Diamond', de: 'Diamant', es: 'Diamante' }, gradient: 'from-violet-400 via-purple-300 to-pink-400', glow: 'shadow-violet-500/60', bg: 'bg-violet-900/30', border: 'border-violet-500/50', text: 'text-violet-300' },
};

export interface Badge {
    id: string;
    category: 'sessions' | 'streaks' | 'performance' | 'special';
    tier: BadgeTier;
    name: L;
    title: L;
    description: L;
    requirement: L;
    maxProgress: number;
    rarity: string;
    icon: React.ReactNode;
    progressType: 'sessions' | 'streak_days' | 'score_threshold' | 'custom';
}

export const BADGES: Badge[] = [
    { id: 'first_steps', category: 'sessions', tier: 'bronze', name: { en: 'First Steps', de: 'Erste Schritte', es: 'Primeros Pasos' }, title: { en: 'The Journey Begins', de: 'Die Reise beginnt', es: 'El viaje comienza' }, description: { en: 'Complete your first session', de: 'Erste Session abschließen', es: 'Completa tu primera sesión' }, requirement: { en: '1 session', de: '1 Session', es: '1 sesión' }, maxProgress: 1, rarity: 'Common', icon: <Rocket className="w-6 h-6" />, progressType: 'sessions' },
    { id: 'dedicated', category: 'sessions', tier: 'silver', name: { en: 'Dedicated Speaker', de: 'Engagierter Redner', es: 'Orador Dedicado' }, title: { en: 'Building Momentum', de: 'Schwung aufbauen', es: 'Ganando impulso' }, description: { en: 'Complete 10 sessions', de: '10 Sessions abschließen', es: 'Completa 10 sesiones' }, requirement: { en: '10 sessions', de: '10 Sessions', es: '10 sesiones' }, maxProgress: 10, rarity: 'Uncommon', icon: <Mic className="w-6 h-6" />, progressType: 'sessions' },
    { id: 'relentless', category: 'sessions', tier: 'gold', name: { en: 'Relentless', de: 'Unermüdlich', es: 'Implacable' }, title: { en: 'Unstoppable', de: 'Unaufhaltsam', es: 'Imparable' }, description: { en: 'Complete 25 sessions', de: '25 Sessions abschließen', es: 'Completa 25 sesiones' }, requirement: { en: '25 sessions', de: '25 Sessions', es: '25 sesiones' }, maxProgress: 25, rarity: 'Rare', icon: <Zap className="w-6 h-6" />, progressType: 'sessions' },
    { id: 'centurion', category: 'sessions', tier: 'platinum', name: { en: 'Centurion', de: 'Zenturio', es: 'Centurión' }, title: { en: 'Elite Performer', de: 'Elite-Performer', es: 'Élite' }, description: { en: 'Complete 100 sessions', de: '100 Sessions abschließen', es: 'Completa 100 sesiones' }, requirement: { en: '100 sessions', de: '100 Sessions', es: '100 sesiones' }, maxProgress: 100, rarity: 'Epic', icon: <Shield className="w-6 h-6" />, progressType: 'sessions' },
    { id: 'legend', category: 'sessions', tier: 'diamond', name: { en: 'Living Legend', de: 'Lebende Legende', es: 'Leyenda Viviente' }, title: { en: 'Master', de: 'Meister', es: 'Maestro' }, description: { en: 'Complete 500 sessions', de: '500 Sessions abschließen', es: 'Completa 500 sesiones' }, requirement: { en: '500 sessions', de: '500 Sessions', es: '500 sesiones' }, maxProgress: 500, rarity: 'Legendary', icon: <Crown className="w-6 h-6" />, progressType: 'sessions' },
    { id: 'hot_streak', category: 'streaks', tier: 'bronze', name: { en: 'Hot Streak', de: 'Heiße Serie', es: 'Racha Caliente' }, title: { en: 'Consistency', de: 'Konstanz', es: 'Constancia' }, description: { en: '3 days in a row', de: '3 Tage hintereinander', es: '3 días seguidos' }, requirement: { en: '3-day streak', de: '3-Tage-Serie', es: 'Racha de 3 días' }, maxProgress: 3, rarity: 'Common', icon: <Flame className="w-6 h-6" />, progressType: 'streak_days' },
    { id: 'week_warrior', category: 'streaks', tier: 'silver', name: { en: 'Week Warrior', de: 'Wochen-Krieger', es: 'Guerrero Semanal' }, title: { en: 'Seven Strong', de: 'Sieben stark', es: 'Siete fuerte' }, description: { en: '7 days in a row', de: '7 Tage hintereinander', es: '7 días seguidos' }, requirement: { en: '7-day streak', de: '7-Tage-Serie', es: 'Racha de 7 días' }, maxProgress: 7, rarity: 'Uncommon', icon: <Calendar className="w-6 h-6" />, progressType: 'streak_days' },
    { id: 'iron_will', category: 'streaks', tier: 'gold', name: { en: 'Iron Will', de: 'Eiserner Wille', es: 'Voluntad de Hierro' }, title: { en: 'Month Master', de: 'Monats-Meister', es: 'Maestro del mes' }, description: { en: '30 days in a row', de: '30 Tage hintereinander', es: '30 días seguidos' }, requirement: { en: '30-day streak', de: '30-Tage-Serie', es: 'Racha de 30 días' }, maxProgress: 30, rarity: 'Rare', icon: <Shield className="w-6 h-6" />, progressType: 'streak_days' },
    { id: 'rising_star', category: 'performance', tier: 'bronze', name: { en: 'Rising Star', de: 'Aufsteigender Stern', es: 'Estrella en Ascenso' }, title: { en: 'First High Score', de: 'Erste hohe Punktzahl', es: 'Primera alta puntuación' }, description: { en: 'Score 70+', de: '70+ Punkte', es: 'Puntuación 70+' }, requirement: { en: '70+ score', de: '70+ Punkte', es: '70+ puntos' }, maxProgress: 70, rarity: 'Common', icon: <Star className="w-6 h-6" />, progressType: 'score_threshold' },
    { id: 'excellence', category: 'performance', tier: 'gold', name: { en: 'Excellence', de: 'Exzellenz', es: 'Excelencia' }, title: { en: 'Top Tier', de: 'Top-Level', es: 'Nivel superior' }, description: { en: 'Score 90+', de: '90+ Punkte', es: 'Puntuación 90+' }, requirement: { en: '90+ score', de: '90+ Punkte', es: '90+ puntos' }, maxProgress: 90, rarity: 'Rare', icon: <Trophy className="w-6 h-6" />, progressType: 'score_threshold' },
    { id: 'early_bird', category: 'special', tier: 'bronze', name: { en: 'Early Bird', de: 'Frühaufsteher', es: 'Madrugador' }, title: { en: 'Morning Champion', de: 'Morgen-Champion', es: 'Campeón matutino' }, description: { en: 'Practice before 7 AM', de: 'Üben vor 7 Uhr', es: 'Practicar antes de las 7 AM' }, requirement: { en: 'Before 7 AM', de: 'Vor 7 Uhr', es: 'Antes de las 7 AM' }, maxProgress: 1, rarity: 'Uncommon', icon: <Clock className="w-6 h-6" />, progressType: 'custom' },
    { id: 'social', category: 'special', tier: 'silver', name: { en: 'Social Butterfly', de: 'Sozialer Schmetterling', es: 'Mariposa Social' }, title: { en: 'Sharing Success', de: 'Erfolge teilen', es: 'Compartiendo éxitos' }, description: { en: 'Share 5 achievements', de: '5 Erfolge teilen', es: 'Compartir 5 logros' }, requirement: { en: '5 shares', de: '5 Teilungen', es: '5 compartidos' }, maxProgress: 5, rarity: 'Uncommon', icon: <Users className="w-6 h-6" />, progressType: 'custom' },
];
