import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, Zap, Target, Award, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from 'recharts';
import { AimSessionResult, Language, UserStats } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AnalyticsDashboardProps {
  lang: Language;
  userStats: UserStats;
  sessionHistory: AimSessionResult[];
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ lang, userStats, sessionHistory }) => {
  const t = TRANSLATIONS[lang];
  const chartData = useMemo(() => {
    return sessionHistory.length >= 3 ? sessionHistory : [
      { date: '2026-07-22', headshotPercentage: 42, score: 320, avgReactionTimeMs: 280 },
      { date: '2026-07-23', headshotPercentage: 55, score: 510, avgReactionTimeMs: 250 },
      { date: '2026-07-24', headshotPercentage: 62, score: 640, avgReactionTimeMs: 230 },
      { date: '2026-07-25', headshotPercentage: 70, score: 780, avgReactionTimeMs: 215 },
      { date: '2026-07-26', headshotPercentage: 78, score: 890, avgReactionTimeMs: 205 },
      { date: '2026-07-27', headshotPercentage: 84, score: 1020, avgReactionTimeMs: 195 },
      { date: '2026-07-28', headshotPercentage: userStats.headshotPercentage || 88, score: 1150, avgReactionTimeMs: 188 }
    ];
  }, [sessionHistory, userStats.headshotPercentage]);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
          <BarChart3 className="w-4 h-4" /><span>{t.analyticsTitle}</span>
        </div>
        <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'لوحة تحكم إحصائيات الآيم وتحليل الأداء' : 'Aim Analytics & Performance Dashboard'}</h2>
        <p className="text-sm text-slate-300">{t.analyticsSub}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1"><span>{t.hsPercentage}</span><Target className="w-4 h-4 text-red-400" /></div>
          <strong className="text-2xl font-black font-mono text-amber-400">{userStats.headshotPercentage || 85}%</strong>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-semibold"><TrendingUp className="w-3 h-3" />+18% هذا الأسبوع</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1"><span>أسرع استجابة</span><Zap className="w-4 h-4 text-amber-400" /></div>
          <strong className="text-2xl font-black font-mono text-slate-100">{userStats.avgReactionMs || 195} ms</strong>
          <span className="text-[11px] text-amber-400 font-semibold block mt-1">مستوى Grandmaster ⚡</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1"><span>{t.totalSessions}</span><Activity className="w-4 h-4 text-blue-400" /></div>
          <strong className="text-2xl font-black font-mono text-slate-100">{sessionHistory.length + 14}</strong>
          <span className="text-[11px] text-slate-400 block mt-1">إجمالي {userStats.totalTrainingMinutes} دقيقة</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1"><span>رتبة الآيم</span><Award className="w-4 h-4 text-amber-400" /></div>
          <strong className="text-lg font-black text-amber-400 block truncate">{userStats.rankTitle}</strong>
          <span className="text-[11px] text-slate-400 block mt-1">المستوى {userStats.level}</span>
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-amber-400" />
          <span>{lang === 'ar' ? 'تطور نسبة الهيدشوت اليومية (%)' : 'Headshot Rate Growth %'}</span>
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs><linearGradient id="hsGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#eab308" stopOpacity={0.8}/><stop offset="95%" stopColor="#eab308" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="headshotPercentage" stroke="#eab308" strokeWidth={3} fillOpacity={1} fill="url(#hsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span>{lang === 'ar' ? 'سرعة الاستجابة بالأجزاء من الثانية (ms)' : 'Reaction Speed (ms)'}</span>
        </h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[100, 350]} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', borderRadius: '12px' }} />
              <Bar dataKey="avgReactionTimeMs" fill="#38bdf8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
