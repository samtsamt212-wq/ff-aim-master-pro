import React from 'react';
import { Target, Flame, Globe, Moon, Sun, ShieldCheck, Sparkles, CheckCircle2, Gift, Smartphone } from 'lucide-react';
import { Language, ThemeMode, UserStats } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onLanguageToggle: () => void;
  theme: ThemeMode;
  onThemeChange: (t: ThemeMode) => void;
  userStats: UserStats;
  onOpenRewards: () => void;
  onToggleProModal: () => void;
  isOffline: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  lang, onLanguageToggle, theme, onThemeChange, userStats, onOpenRewards, onToggleProModal, isOffline
}) => {
  const t = TRANSLATIONS[lang];
  const xpForNext = userStats.level * 1000;
  const xpProgress = Math.min(100, Math.round((userStats.xp % 1000) / 10));

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-amber-500/20 px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-yellow-400 text-slate-950 font-black shadow-md shadow-amber-500/20 ring-2 ring-amber-400/40 animate-pulse-glow">
            <Target className="w-6 h-6 stroke-[2.5]" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-200 bg-clip-text text-transparent">{t.appName}</h1>
              {userStats.isProTrialActive ? (
                <span className="bg-gradient-to-r from-amber-500 to-yellow-300 text-slate-950 text-xs px-2 py-0.5 rounded-full font-bold shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 fill-slate-950" />{t.proBadge}
                </span>
              ) : (
                <button onClick={onToggleProModal} className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded-full font-semibold transition-all flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />تجربة Pro مجاناً
                </button>
              )}
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">{t.appSubtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-3 py-1.5 flex items-center gap-2.5 shadow-inner">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs border border-amber-500/30">L{userStats.level}</div>
            <div className="hidden md:block w-24">
              <div className="flex justify-between text-[11px] text-slate-300 mb-0.5">
                <span className="font-semibold text-amber-400">{userStats.rankTitle}</span>
                <span>{userStats.xp % 1000}/1000</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-700">
                <div className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full transition-all duration-500" style={{ width: `${xpProgress}%` }} />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-950/60 to-red-950/60 border border-orange-500/30 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-orange-400 font-bold text-xs shadow-sm">
            <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-bounce" />
            <span>{userStats.streakDays} {lang === 'ar' ? 'أيام' : 'Days'}</span>
          </div>

          <button onClick={onOpenRewards} className="relative bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-xl transition-all shadow-md flex items-center gap-1.5 transform active:scale-95" title={t.claimDaily}>
            <Gift className="w-4 h-4" />
            <span className="hidden xs:inline">{t.claimDaily}</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-slate-900 animate-pulse" />
          </button>

          <div className={`hidden sm:flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg border font-medium ${isOffline ? 'bg-slate-800/80 text-slate-400 border-slate-700' : 'bg-emerald-950/50 text-emerald-400 border-emerald-500/30'}`}>
            {isOffline ? (<><Smartphone className="w-3.5 h-3.5 text-slate-400" /><span>أوفلاين</span></>) : (<><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /><span>متحقق</span></>)}
          </div>

          <button onClick={onLanguageToggle} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 border border-slate-700/80 transition-all text-xs font-bold flex items-center gap-1" title="Switch Language / تغيير اللغة">
            <Globe className="w-4 h-4 text-amber-400" /><span className="uppercase">{lang}</span>
          </button>

          <button onClick={() => { if (theme === 'dark') onThemeChange('oled'); else if (theme === 'oled') onThemeChange('light'); else onThemeChange('dark'); }} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 border border-slate-700/80 transition-all text-xs" title="Theme Mode">
            {theme === 'dark' ? <Moon className="w-4 h-4 text-amber-400" /> : theme === 'oled' ? <ShieldCheck className="w-4 h-4 text-cyan-400" /> : <Sun className="w-4 h-4 text-orange-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
