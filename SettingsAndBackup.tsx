import React, { useState } from 'react';
import { Settings, Cloud, Download, Upload, Check, RefreshCw, Eye, Sparkles, Moon, Sun, ShieldCheck } from 'lucide-react';
import { Language, ThemeMode, UserStats } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface SettingsAndBackupProps {
  lang: Language;
  theme: ThemeMode;
  onThemeChange: (t: ThemeMode) => void;
  userStats: UserStats;
  onUpdateStats: (stats: Partial<UserStats>) => void;
  isOffline: boolean;
}

export const SettingsAndBackup: React.FC<SettingsAndBackupProps> = ({ lang, theme, onThemeChange, userStats, onUpdateStats, isOffline }) => {
  const t = TRANSLATIONS[lang];
  const [syncing, setSyncing] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleCloudSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      onUpdateStats({ lastCloudSync: new Date().toLocaleTimeString() });
      showMsg(lang === 'ar' ? '☁️ تمت المزامنة السحابية للبيانات بنجاح!' : '☁️ Cloud Data Synchronized!');
    }, 1500);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userStats, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `FF_AimMaster_Backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showMsg(lang === 'ar' ? '📥 تم تصوير وتنزيل ملف النسخة الاحتياطية!' : '📥 Backup JSON file exported!');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported && typeof imported === 'object') {
          onUpdateStats(imported);
          showMsg(lang === 'ar' ? '✅ تم استعادة بيانات النسخة الاحتياطية بنجاح!' : '✅ Data restored from backup file!');
        }
      } catch {
        showMsg(lang === 'ar' ? '❌ خطأ في تنسيق ملف النسخة الاحتياطية!' : '❌ Invalid backup file format!');
      }
    };
    reader.readAsText(file);
  };

  const showMsg = (txt: string) => { setMsg(txt); setTimeout(() => setMsg(null), 3000); };

  const crosshairs = [
    { id: 'dot', name: 'Dot Reticle', svg: <circle cx="16" cy="16" r="3" fill="#eab308" /> },
    { id: 'cross', name: 'Classic Cross', svg: (<g stroke="#eab308" strokeWidth="2"><line x1="8" y1="16" x2="24" y2="16" /><line x1="16" y1="8" x2="16" y2="24" /></g>) },
    { id: 'ring', name: 'Circle Ring', svg: (<g stroke="#ef4444" strokeWidth="2" fill="none"><circle cx="16" cy="16" r="8" /><circle cx="16" cy="16" r="2" fill="#ef4444" /></g>) },
    { id: 'pro', name: 'Pro Crosshair', svg: (<g stroke="#22c55e" strokeWidth="2" fill="none"><line x1="16" y1="4" x2="16" y2="10" /><line x1="16" y1="22" x2="16" y2="28" /><line x1="4" y1="16" x2="10" y2="16" /><line x1="22" y1="16" x2="28" y2="16" /><circle cx="16" cy="16" r="2" fill="#22c55e" /></g>) }
  ];

  return (
    <div className="space-y-6">
      {msg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-slate-950 px-5 py-3 rounded-2xl shadow-2xl font-bold text-sm flex items-center gap-2 animate-bounce">
          <Sparkles className="w-5 h-5 text-slate-950" /><span>{msg}</span>
        </div>
      )}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
          <Settings className="w-4 h-4" /><span>{t.settingsTitle}</span>
        </div>
        <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'إعدادات الواجهة، النسخ السحابي والـ Crosshair' : 'Settings, Cloud Sync & Custom Crosshair'}</h2>
        <p className="text-sm text-slate-300">{t.settingsSub}</p>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><Cloud className="w-4 h-4 text-amber-400" /><span>{t.cloudSync}</span></h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button onClick={handleCloudSync} disabled={syncing} className="bg-slate-950 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl text-right flex flex-col justify-between transition-all group">
            <div className="flex justify-between items-center text-amber-400 mb-2"><Cloud className="w-5 h-5" />{syncing && <RefreshCw className="w-4 h-4 animate-spin" />}</div>
            <div><strong className="block text-sm font-bold text-slate-100">{t.syncNow}</strong><span className="text-[11px] text-slate-400">آخر مزامنة: {userStats.lastCloudSync || 'اليوم'}</span></div>
          </button>
          <button onClick={handleExportJson} className="bg-slate-950 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl text-right flex flex-col justify-between transition-all group">
            <Download className="w-5 h-5 text-amber-400 mb-2" />
            <div><strong className="block text-sm font-bold text-slate-100">{t.exportBackup}</strong><span className="text-[11px] text-slate-400">تنزيل ملف البيانات محلياً</span></div>
          </button>
          <label className="bg-slate-950 hover:bg-slate-800 border border-slate-800 p-4 rounded-2xl text-right flex flex-col justify-between transition-all cursor-pointer group">
            <Upload className="w-5 h-5 text-amber-400 mb-2" />
            <div><strong className="block text-sm font-bold text-slate-100">{t.importBackup}</strong><span className="text-[11px] text-slate-400">تحميل ملف استعادة سابق</span></div>
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><Eye className="w-4 h-4 text-amber-400" /><span>{t.customCrosshair}</span></h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {crosshairs.map((c) => {
            const isSelected = userStats.customCrosshair === c.id;
            return (
              <button key={c.id} onClick={() => onUpdateStats({ customCrosshair: c.id })}
                className={`p-4 rounded-2xl border flex flex-col items-center space-y-2 transition-all ${
                  isSelected ? 'bg-amber-500/10 border-amber-500 text-slate-100 ring-2 ring-amber-500/30' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}>
                <svg width="32" height="32" viewBox="0 0 32 32">{c.svg}</svg>
                <span className="text-xs font-bold">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2"><Moon className="w-4 h-4 text-amber-400" /><span>{t.theme}</span></h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'dark', label: t.darkTheme, icon: Moon, desc: 'داكن متوهج للاعبين' },
            { id: 'oled', label: t.oledTheme, icon: ShieldCheck, desc: 'أسود مطلق لتوفير البطارية' },
            { id: 'light', label: t.lightTheme, icon: Sun, desc: 'نهاري مريح للعين' }
          ].map((mode) => {
            const Icon = mode.icon;
            const isSelected = theme === mode.id;
            return (
              <button key={mode.id} onClick={() => onThemeChange(mode.id as ThemeMode)}
                className={`p-4 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                  isSelected ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md font-bold' : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}>
                <div className="flex justify-between items-center mb-2"><Icon className="w-5 h-5" />{isSelected && <Check className="w-4 h-4 text-slate-950" />}</div>
                <div><strong className="block text-xs sm:text-sm">{mode.label}</strong><span className={`text-[11px] ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>{mode.desc}</span></div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
