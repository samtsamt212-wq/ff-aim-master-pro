import React, { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Clock, Bell, Flame, Award, Sparkles, Check } from 'lucide-react';
import { Language, TrainingDrill, UserStats } from '../types';
import { DEFAULT_DRILLS } from '../data/defaultRoutines';
import { TRANSLATIONS } from '../data/translations';

interface DailyRoutineTrackerProps {
  lang: Language;
  userStats: UserStats;
  onUpdateStats: (stats: Partial<UserStats>) => void;
}

export const DailyRoutineTracker: React.FC<DailyRoutineTrackerProps> = ({ lang, userStats, onUpdateStats }) => {
  const t = TRANSLATIONS[lang];
  const [drills, setDrills] = useState<TrainingDrill[]>(DEFAULT_DRILLS);
  const [notificationTime, setNotificationTime] = useState(userStats.notificationTime || '18:00');
  const [notificationsEnabled, setNotificationsEnabled] = useState(userStats.notificationsEnabled);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toggleDrill = (id: string) => {
    setDrills((prev) => prev.map((d) => {
      if (d.id === id) {
        const nextState = !d.completed;
        if (nextState) {
          onUpdateStats({ xp: userStats.xp + d.targetXp, totalTrainingMinutes: userStats.totalTrainingMinutes + d.durationMinutes });
          showToast(lang === 'ar' ? `🎉 أحسنت! كسبت +${d.targetXp} نقطة خبرة!` : `🎉 Completed! Earned +${d.targetXp} XP!`);
        }
        return { ...d, completed: nextState };
      }
      return d;
    }));
  };

  const showToast = (msg: string) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 3000); };

  const handleSaveNotifications = () => {
    onUpdateStats({ notificationTime, notificationsEnabled });
    showToast(lang === 'ar' ? '🔔 تم حفظ موعد التنبيه اليومي للتدريب!' : '🔔 Daily training reminder saved!');
  };

  const completedCount = drills.filter((d) => d.completed).length;
  const progressPct = Math.round((completedCount / drills.length) * 100);

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 px-5 py-3 rounded-2xl shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
          <Sparkles className="w-5 h-5 text-slate-950" /><span>{toastMsg}</span>
        </div>
      )}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" /><span>{t.routineTitle}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'جدول تمارين التصويب اليومي والالتزام' : 'Daily Aim Training Schedule'}</h2>
          <p className="text-sm text-slate-300">{t.routineSub}</p>
        </div>
        <div className="bg-gradient-to-r from-orange-950 to-red-950 border border-orange-500/40 rounded-xl px-4 py-3 flex items-center gap-3">
          <Flame className="w-8 h-8 text-orange-500 fill-orange-500 animate-bounce" />
          <div>
            <span className="text-xs text-orange-200 block">{t.streakDays}</span>
            <strong className="text-2xl font-black text-slate-100 font-mono">{userStats.streakDays} {lang === 'ar' ? 'أيام متتالية' : 'Days Streak'}</strong>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-md space-y-3">
        <div className="flex justify-between items-center text-xs font-bold">
          <span className="text-slate-200">{t.dailyProgress}</span>
          <span className="text-amber-400 font-mono text-sm">{completedCount} / {drills.length} ({progressPct}%)</span>
        </div>
        <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-700">
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 h-full rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {drills.map((drill) => (
          <div key={drill.id} onClick={() => toggleDrill(drill.id)}
            className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex items-start gap-3.5 ${
              drill.completed ? 'bg-amber-950/20 border-amber-500/40 text-slate-200' : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}>
            <div className="mt-0.5 shrink-0">
              {drill.completed ? <CheckCircle2 className="w-6 h-6 text-amber-400 fill-amber-400/20" /> : <Circle className="w-6 h-6 text-slate-600" />}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-center">
                <h4 className={`font-bold text-sm ${drill.completed ? 'line-through text-slate-400' : 'text-slate-100'}`}>{lang === 'ar' ? drill.titleAr : drill.titleEn}</h4>
                <span className="text-[11px] bg-slate-800 text-amber-400 px-2 py-0.5 rounded-full border border-slate-700 font-mono">+{drill.targetXp} XP</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{lang === 'ar' ? drill.descAr : drill.descEn}</p>
              <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" /><span>{drill.durationMinutes} {lang === 'ar' ? 'دقيقة' : 'min'}</span></span>
                <span className="bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded text-[10px]">{drill.difficulty}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <div className="flex items-center gap-2 text-slate-200 font-bold text-sm">
          <Bell className="w-4 h-4 text-amber-400" />
          <span>{lang === 'ar' ? 'إعدادات التنبيه والإشعارات الذكية' : 'Smart Daily Notification Reminder'}</span>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-200 block">{t.setNotification}</span>
            <p className="text-xs text-slate-400">{lang === 'ar' ? 'سيقوم التطبيق بتذكيرك في موعد التدريب اليومي لضمان استمرار السلسلة (Streak)' : 'App will remind you at set time to protect your daily streak'}</p>
          </div>
          <div className="flex items-center gap-3">
            <input type="time" value={notificationTime} onChange={(e) => setNotificationTime(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-amber-400 font-mono text-sm px-3 py-2 rounded-xl focus:border-amber-500 outline-none" />
            <button onClick={handleSaveNotifications} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md">
              {lang === 'ar' ? 'حفظ التنبيه' : 'Save Reminder'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
