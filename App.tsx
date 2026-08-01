import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { SensitivityCalculator } from './components/SensitivityCalculator';
import { InteractiveAimGym } from './components/InteractiveAimGym';
import { DailyRoutineTracker } from './components/DailyRoutineTracker';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { VideoTutorials } from './components/VideoTutorials';
import { RewardsPanel } from './components/RewardsPanel';
import { SupportCenter } from './components/SupportCenter';
import { SettingsAndBackup } from './components/SettingsAndBackup';
import { ProModal } from './components/ProModal';
import { AimSessionResult, Language, SensitivityProfile, ThemeMode, UserStats } from './types';
import { DEVICE_PRESETS } from './data/devicePresets';

const DEFAULT_USER_STATS: UserStats = {
  xp: 1250, level: 2, rankTitle: 'بطل هيدشوت (Heroic Aim)', streakDays: 3,
  lastClaimDate: '', totalTrainingMinutes: 45, headshotPercentage: 78,
  avgReactionMs: 210, isProTrialActive: false, customCrosshair: 'pro',
  notificationsEnabled: true, notificationTime: '18:00',
  cloudSyncEnabled: true, lastCloudSync: 'الآن'
};
const DEFAULT_PROFILE: SensitivityProfile = DEVICE_PRESETS[0].profile;

function safeGetStorage<T>(key: string, fallback: T): T {
  try { const saved = localStorage.getItem(key); if (saved) return JSON.parse(saved); } catch {}
  return fallback;
}
function safeSetStorage(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeTab, setActiveTab] = useState<TabType>('sens');
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(() => typeof navigator !== 'undefined' ? !navigator.onLine : false);

  const [userStats, setUserStats] = useState<UserStats>(() => safeGetStorage('ff_aim_user_stats', DEFAULT_USER_STATS));
  const [currentProfile, setCurrentProfile] = useState<SensitivityProfile>(() => safeGetStorage('ff_aim_sens_profile', DEFAULT_PROFILE));
  const [sessionHistory, setSessionHistory] = useState<AimSessionResult[]>(() => safeGetStorage('ff_aim_sessions', []));

  useEffect(() => { safeSetStorage('ff_aim_user_stats', userStats); }, [userStats]);
  useEffect(() => { safeSetStorage('ff_aim_sens_profile', currentProfile); }, [currentProfile]);
  useEffect(() => { safeSetStorage('ff_aim_sessions', sessionHistory); }, [sessionHistory]);

  useEffect(() => {
    const onOn = () => setIsOffline(false);
    const onOff = () => setIsOffline(true);
    window.addEventListener('online', onOn);
    window.addEventListener('offline', onOff);
    return () => { window.removeEventListener('online', onOn); window.removeEventListener('offline', onOff); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleUpdateUserStats = useCallback((updated: Partial<UserStats>) => {
    setUserStats((prev) => {
      const nextXp = updated.xp !== undefined ? updated.xp : prev.xp;
      const nextLevel = Math.floor(nextXp / 1000) + 1;
      let nextRank = prev.rankTitle;
      if (nextLevel >= 10) nextRank = 'جران ماستر (Grandmaster Aim God)';
      else if (nextLevel >= 5) nextRank = 'محترف هيدشوت (Pro Master)';
      else if (nextLevel >= 3) nextRank = 'بطل هيدشوت (Heroic Aim)';
      return { ...prev, ...updated, level: nextLevel, rankTitle: nextRank };
    });
  }, []);

  const handleFinishGymSession = useCallback((result: AimSessionResult) => {
    setSessionHistory((prev) => [result, ...prev].slice(0, 50));
    setUserStats((prev) => {
      const earnedXp = Math.round(result.score * 0.5) + 50;
      const nextXp = prev.xp + earnedXp;
      const nextLevel = Math.floor(nextXp / 1000) + 1;
      let nextRank = prev.rankTitle;
      if (nextLevel >= 10) nextRank = 'جران ماستر (Grandmaster Aim God)';
      else if (nextLevel >= 5) nextRank = 'محترف هيدشوت (Pro Master)';
      else if (nextLevel >= 3) nextRank = 'بطل هيدشوت (Heroic Aim)';
      return {
        ...prev, xp: nextXp, level: nextLevel, rankTitle: nextRank,
        headshotPercentage: result.headshotPercentage > 0 ? result.headshotPercentage : prev.headshotPercentage,
        avgReactionMs: result.avgReactionTimeMs || prev.avgReactionMs,
        totalTrainingMinutes: prev.totalTrainingMinutes + 1
      };
    });
  }, []);

  const handleActivatePro = useCallback(() => {
    setUserStats((prev) => ({
      ...prev,
      isProTrialActive: true,
      proTrialExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }));
  }, []);

  const themeBgClass = theme === 'oled' ? 'bg-black text-slate-100' : theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100';

  return (
    <div className={`min-h-screen ${themeBgClass} transition-colors duration-300 font-sans bg-grid-pattern selection:bg-amber-500/30`}>
      <Header lang={lang} onLanguageToggle={() => setLang((l) => l === 'ar' ? 'en' : 'ar')} theme={theme} onThemeChange={setTheme} userStats={userStats} onOpenRewards={() => setActiveTab('rewards')} onToggleProModal={() => setIsProModalOpen(true)} isOffline={isOffline} />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} lang={lang} />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'sens' && <SensitivityCalculator lang={lang} currentProfile={currentProfile} onSaveProfile={setCurrentProfile} />}
        {activeTab === 'gym' && <InteractiveAimGym lang={lang} onFinishSession={handleFinishGymSession} />}
        {activeTab === 'routine' && <DailyRoutineTracker lang={lang} userStats={userStats} onUpdateStats={handleUpdateUserStats} />}
        {activeTab === 'analytics' && <AnalyticsDashboard lang={lang} userStats={userStats} sessionHistory={sessionHistory} />}
        {activeTab === 'guides' && <VideoTutorials lang={lang} />}
        {activeTab === 'rewards' && <RewardsPanel lang={lang} userStats={userStats} onUpdateStats={handleUpdateUserStats} onActivatePro={handleActivatePro} />}
        {activeTab === 'support' && <SupportCenter lang={lang} />}
        {activeTab === 'settings' && <SettingsAndBackup lang={lang} theme={theme} onThemeChange={setTheme} userStats={userStats} onUpdateStats={handleUpdateUserStats} isOffline={isOffline} />}
      </main>
      <footer className="border-t border-slate-800/80 bg-slate-900/50 py-6 px-4 text-center text-xs text-slate-300 mt-12">
        <p className="max-w-xl mx-auto leading-relaxed">
          {lang === 'ar' ? 'فري فاير ايم ماستر Pro © 2026 - أداة حساب الحساسية وتطوير التصويب. جميع حقوق العلامات التجارية محفوظة لغارينا فري فاير (Garena Free Fire).' : 'Free Fire Aim Master Pro © 2026 - Sensitivity calculator & aim trainer. All trademarks belong to Garena Free Fire.'}
        </p>
      </footer>
      <ProModal isOpen={isProModalOpen} onClose={() => setIsProModalOpen(false)} onActivate={handleActivatePro} lang={lang} />
    </div>
  );
}
