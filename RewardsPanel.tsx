import React, { useState } from 'react';
import { Gift, Award, Sparkles, Flame, Check, Shield, Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, UserStats } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { soundFx } from '../utils/audio';

interface RewardsPanelProps {
  lang: Language;
  userStats: UserStats;
  onUpdateStats: (stats: Partial<UserStats>) => void;
  onActivatePro: () => void;
}

export const RewardsPanel: React.FC<RewardsPanelProps> = ({ lang, userStats, onUpdateStats, onActivatePro }) => {
  const t = TRANSLATIONS[lang];
  const [claimedToday, setClaimedToday] = useState(false);

  const handleClaimDaily = () => {
    if (claimedToday) return;
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    soundFx.playAchievement();
    onUpdateStats({ xp: userStats.xp + 500, streakDays: userStats.streakDays + 1 });
    setClaimedToday(true);
  };

  const badges = [
    { titleAr: 'ملك الهيدشوت', titleEn: 'Headshot King', descAr: 'وصلت لنسبة هيدشوت فوق 80%', descEn: 'Achieved >80% Headshot Rate', icon: Trophy, unlocked: true },
    { titleAr: 'إله السرعة', titleEn: 'Reflex God', descAr: 'زمن رد فعل أقل من 200ms', descEn: 'Reaction time <200ms', icon: Flame, unlocked: true },
    { titleAr: 'سيد التنين', titleEn: 'Dragon Master', descAr: 'استكمال 7 أيام متتالية من التدريب', descEn: 'Maintained a 7-Day Streak', icon: Shield, unlocked: userStats.streakDays >= 7 },
    { titleAr: 'أسطورة جران ماستر', titleEn: 'Grandmaster Aim', descAr: 'الوصول للمستوى 10 في التطبيق', descEn: 'Reached Level 10', icon: Star, unlocked: userStats.level >= 10 }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Gift className="w-4 h-4" /><span>{t.rewardsTitle}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'نظام المكافآت والشارات والترقية اليومية' : 'Daily Rewards & Badges System'}</h2>
          <p className="text-sm text-slate-300">{t.rewardsSub}</p>
        </div>
        <button onClick={handleClaimDaily} disabled={claimedToday}
          className={`px-6 py-3 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center gap-2 ${
            claimedToday ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' : 'bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 text-slate-950 hover:brightness-110 active:scale-95 animate-pulse'
          }`}>
          {claimedToday ? <Check className="w-5 h-5" /> : <Gift className="w-5 h-5" />}
          <span>{claimedToday ? t.claimedToday : `${t.claimDaily} (+500 XP)`}</span>
        </button>
      </div>

      {!userStats.isProTrialActive && (
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 rounded-2xl p-6 text-slate-950 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-right rtl:sm:text-right">
            <span className="bg-slate-950 text-amber-400 font-extrabold text-xs px-3 py-1 rounded-full uppercase inline-block">VIP PRO ACCESS</span>
            <h3 className="text-xl font-black">{lang === 'ar' ? 'افتح النسخة التجريبية المجانية (7 أيام Pro)' : 'Activate Free 7-Day Pro Access'}</h3>
            <p className="text-xs font-semibold text-slate-900/90">{lang === 'ar' ? 'احصل على مولد الحساسية بالذكاء الاصطناعي، وشعارات التصويب المخصصة، والدعم الفني المباشر' : 'Unlock AI Sensitivity Generator, Custom Crosshairs & Priority 24/7 Support'}</p>
          </div>
          <button onClick={onActivatePro} className="bg-slate-950 text-amber-400 hover:bg-slate-900 text-sm font-black px-6 py-3 rounded-xl shadow-xl transition-all hover:scale-105 active:scale-95 shrink-0 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" /><span>{t.unlockPro}</span>
          </button>
        </div>
      )}

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span>{lang === 'ar' ? 'خزنة الشارات والإنجازات الأسطورية' : 'Legendary Badges & Milestones'}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div key={idx} className={`p-4 rounded-2xl border transition-all flex flex-col items-center text-center space-y-2 ${
                b.unlocked ? 'bg-gradient-to-b from-amber-500/10 to-slate-950 border-amber-500/40 text-slate-100' : 'bg-slate-950 border-slate-800 text-slate-500 opacity-60'
              }`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${b.unlocked ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-600'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <strong className="text-sm font-bold block">{lang === 'ar' ? b.titleAr : b.titleEn}</strong>
                  <span className="text-[11px] text-slate-400 block mt-0.5">{lang === 'ar' ? b.descAr : b.descEn}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
