import React, { useState } from 'react';
import { Sliders, Copy, Check, Smartphone, Cpu, Sparkles, Info, Download } from 'lucide-react';
import { DevicePreset, Language, SensitivityProfile } from '../types';
import { DEVICE_PRESETS } from '../data/devicePresets';
import { TRANSLATIONS } from '../data/translations';

interface SensitivityCalculatorProps {
  lang: Language;
  onSaveProfile: (profile: SensitivityProfile) => void;
  currentProfile: SensitivityProfile;
}

export const SensitivityCalculator: React.FC<SensitivityCalculatorProps> = ({ lang, onSaveProfile, currentProfile }) => {
  const t = TRANSLATIONS[lang];
  const [selectedPresetId, setSelectedPresetId] = useState<string>(DEVICE_PRESETS[0].id);
  const [profile, setProfile] = useState<SensitivityProfile>(currentProfile || DEVICE_PRESETS[0].profile);
  const [copied, setCopied] = useState(false);
  const [playstyle, setPlaystyle] = useState<'onetap' | 'drag' | 'sniper' | 'balanced'>('drag');

  const selectedPreset = DEVICE_PRESETS.find((p) => p.id === selectedPresetId) || DEVICE_PRESETS[0];

  const handlePresetSelect = (preset: DevicePreset) => {
    setSelectedPresetId(preset.id);
    setProfile(preset.profile);
    onSaveProfile(preset.profile);
  };

  const handleSliderChange = (key: keyof SensitivityProfile, value: number) => {
    const updated = { ...profile, [key]: value };
    setProfile(updated);
    onSaveProfile(updated);
  };

  const handleAiAutoCalculate = () => {
    let multiplier = 1;
    if (playstyle === 'onetap') multiplier = 1.05;
    if (playstyle === 'sniper') multiplier = 0.85;
    const baseDpi = profile.dpi || 480;
    const calculated: SensitivityProfile = {
      ...profile,
      general: Math.min(100, Math.round(98 * multiplier)),
      redDot: Math.min(100, Math.round(95 * multiplier)),
      scope2x: Math.min(100, Math.round(92 * multiplier)),
      scope4x: Math.min(100, Math.round(88 * multiplier)),
      awmScope: Math.min(100, Math.round(58 * multiplier)),
      freeLook: Math.min(100, Math.round(80 * multiplier)),
      buttonSize: playstyle === 'onetap' ? 45 : playstyle === 'sniper' ? 58 : 50,
      dragSpeed: Math.min(10, Math.max(1, Math.round(baseDpi / 60)))
    };
    setProfile(calculated);
    onSaveProfile(calculated);
  };

  const handleCopyProfile = () => {
    const profileText = `
🎯 [فري فاير ايم ماستر - إعدادات الحساسية]
📱 الجهاز: ${profile.deviceModel || selectedPreset.name}
🔢 DPI الشاشة: ${profile.dpi}
🔘 حجم زر الإطلاق: ${profile.buttonSize}%

• العام (General): ${profile.general}
• نقطة استهداف (Red Dot): ${profile.redDot}
• عدسة 2x (Scope 2x): ${profile.scope2x}
• عدسة 4x (Scope 4x): ${profile.scope4x}
• قناصة AWM: ${profile.awmScope}
• النظرة حرة: ${profile.freeLook}

⚡ تم الحساب بواسطة تطبيق Free Fire Aim Master Pro
    `.trim();
    navigator.clipboard.writeText(profileText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border border-amber-500/20 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Cpu className="w-4 h-4" /><span>{t.sensTitle}</span>
            </div>
            <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'حاسبة وتخصيص حساسية فري فاير للرأس' : 'Free Fire Aim Sensitivity Calculator'}</h2>
            <p className="text-sm text-slate-300 max-w-2xl mt-1">{t.sensSub}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleCopyProfile} className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-sm px-4 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-2 active:scale-95">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? t.copiedMsg : t.copyProfile}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-md">
        <h3 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-amber-400" /><span>{t.selectDevice}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {DEVICE_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedPresetId;
            return (
              <button key={preset.id} onClick={() => handlePresetSelect(preset)}
                className={`p-3.5 rounded-xl text-right border transition-all duration-200 flex flex-col justify-between ${
                  isSelected ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-500 text-slate-100 ring-2 ring-amber-500/30' : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                }`}>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold uppercase text-amber-400">{preset.category}</span>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
                  </div>
                  <div className="font-bold text-sm text-slate-100">{preset.name}</div>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-700/40 flex justify-between text-xs text-slate-400">
                  <span>DPI: <strong className="text-slate-200">{preset.recommendedDpi}</strong></span>
                  <span>الزر: <strong className="text-slate-200">{preset.recommendedButtonSize}%</strong></span>
                </div>
              </button>
            );
          })}
        </div>
        {selectedPreset && (
          <div className="mt-4 p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-amber-300 mb-0.5">{lang === 'ar' ? 'نصيحة أداء الجهاز:' : 'Device Performance Tip:'}</strong>
              {lang === 'ar' ? selectedPreset.tipsAr : selectedPreset.tipsEn}
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{lang === 'ar' ? 'توليد الحساسية حسب أسلوب اللعب الذكي' : 'AI Sensitivity Auto-Tune by Playstyle'}</span>
            </h3>
            <p className="text-xs text-slate-400">{lang === 'ar' ? 'اختر أسلوب لعبك المفضل لتعديل الحساسية تلقائياً:' : 'Select your combat playstyle:'}</p>
          </div>
          <button onClick={handleAiAutoCalculate} className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'ar' ? 'توليد تلقائي الآن' : 'Auto Generate Now'}</span>
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: 'drag', labelAr: 'سحب هيدشوت (Drag)', labelEn: 'Drag Headshot' },
            { id: 'onetap', labelAr: 'وان تاب طلقة واحدة (One-Tap)', labelEn: 'One-Tap Shot' },
            { id: 'sniper', labelAr: 'احتراف القناصة (Sniper)', labelEn: 'Sniper Focus' },
            { id: 'balanced', labelAr: 'متوازن لكل الأسلحة', labelEn: 'Balanced All-round' }
          ].map((style) => (
            <button key={style.id} onClick={() => setPlaystyle(style.id as any)}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                playstyle === style.id ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm' : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800'
              }`}>
              {lang === 'ar' ? style.labelAr : style.labelEn}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-md space-y-5">
          <h3 className="text-sm font-bold text-slate-200 flex items-center justify-between">
            <span className="flex items-center gap-2"><Sliders className="w-4 h-4 text-amber-400" /><span>{lang === 'ar' ? 'إعدادات الحساسية المباشرة (In-Game Sens)' : 'In-Game Sensitivity Sliders'}</span></span>
            <span className="text-xs text-amber-400 font-mono">0 - 100</span>
          </h3>
          <div className="space-y-4">
            {[
              { key: 'general', label: t.general, color: 'from-amber-500 to-yellow-400' },
              { key: 'redDot', label: t.redDot, color: 'from-red-500 to-orange-400' },
              { key: 'scope2x', label: t.scope2x, color: 'from-blue-500 to-cyan-400' },
              { key: 'scope4x', label: t.scope4x, color: 'from-purple-500 to-indigo-400' },
              { key: 'awmScope', label: t.awmScope, color: 'from-emerald-500 to-teal-400' },
              { key: 'freeLook', label: t.freeLook, color: 'from-pink-500 to-rose-400' }
            ].map(({ key, label }) => {
              const val = profile[key as keyof SensitivityProfile] as number;
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-300">{label}</span>
                    <span className="font-mono text-amber-400 text-sm font-bold">{val}</span>
                  </div>
                  <input type="range" min={0} max={100} value={val}
                    onChange={(e) => handleSliderChange(key as keyof SensitivityProfile, parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-md space-y-5">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span>{lang === 'ar' ? 'إعدادات الشاشة والدوران (Screen & Button)' : 'Hardware & Display Tuning'}</span>
            </h3>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-300">{t.dpiLabel}</span>
                <span className="font-mono text-amber-400 text-sm font-bold">{profile.dpi} DPI</span>
              </div>
              <input type="range" min={360} max={1200} step={10} value={profile.dpi}
                onChange={(e) => handleSliderChange('dpi', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              <p className="text-[11px] text-slate-400">{lang === 'ar' ? '* خيارات مطور الهاتف (Developer Options -> Smallest Width)' : '* Phone Developer Options -> Smallest Width setting.'}</p>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-300">{t.buttonSizeLabel}</span>
                <span className="font-mono text-amber-400 text-sm font-bold">{profile.buttonSize}%</span>
              </div>
              <input type="range" min={35} max={75} value={profile.buttonSize}
                onChange={(e) => handleSliderChange('buttonSize', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500" />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-300">{t.dragSpeedIndex}</span>
                <span className="font-mono text-amber-400 text-sm font-bold">{profile.dragSpeed}/10</span>
              </div>
              <input type="range" min={1} max={10} value={profile.dragSpeed}
                onChange={(e) => handleSliderChange('dragSpeed', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /><span>{t.exportCard}</span>
              </span>
              <span className="text-[11px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">FF AIM MASTER</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">{t.general}:</span>
                <strong className="text-amber-400 font-mono text-base">{profile.general}</strong>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">{t.redDot}:</span>
                <strong className="text-amber-400 font-mono text-base">{profile.redDot}</strong>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">{t.scope2x}:</span>
                <strong className="text-amber-400 font-mono text-base">{profile.scope2x}</strong>
              </div>
              <div className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[11px]">{t.scope4x}:</span>
                <strong className="text-amber-400 font-mono text-base">{profile.scope4x}</strong>
              </div>
            </div>
            <div className="mt-3 text-center">
              <button onClick={handleCopyProfile} className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs py-2 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5">
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === 'ar' ? 'نسخ بطاقة الإعدادات كـ نص' : 'Copy Profile Summary'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
