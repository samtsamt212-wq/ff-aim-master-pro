import React from 'react';
import { Sparkles, CheckCircle2, X, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language } from '../types';
import { soundFx } from '../utils/audio';

interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
  onActivate: () => void;
  lang: Language;
}

export const ProModal: React.FC<ProModalProps> = ({ isOpen, onClose, onActivate, lang }) => {
  if (!isOpen) return null;

  const handleClaimPro = () => {
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    soundFx.playAchievement();
    onActivate();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/40 border-2 border-amber-500/50 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 animate-pulse-glow">
        <button onClick={onClose} className="absolute top-4 left-4 rtl:right-4 rtl:left-auto p-2 rounded-full bg-slate-800 text-slate-300 hover:text-slate-100 transition-all">
          <X className="w-5 h-5" />
        </button>
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 shadow-xl mb-1">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'ترقية فري فاير ايم ماستر PRO' : 'Free Fire Aim Master PRO'}</h3>
          <p className="text-xs text-amber-300 font-semibold">{lang === 'ar' ? 'تفعيل النسخة التجريبية المجانية بالكامل لمدة 7 أيام' : 'Activate 7-Day Free Full Access'}</p>
        </div>
        <div className="space-y-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-xs">
          {[
            { ar: 'حاسبة ومولد الحساسية التلقائي بالذكاء الاصطناعي لكل الهواتف', en: 'AI Sensitivity Auto-Generator for all mobile models' },
            { ar: 'توزيعات أزرار 4K فائقة الوضوح (2، 3 و 4 أصابع)', en: '4K Pro Custom HUD Layout diagrams (2, 3 & 4 fingers)' },
            { ar: 'مؤشر تصويب مخصص متقدم (Custom Crosshairs)', en: 'Advanced Reticle Crosshair Overlays' },
            { ar: 'أولوية في الدعم الفني المباشر 24/7 وشارة المحترفين', en: '24/7 Priority Support & VIP Member Badge' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{lang === 'ar' ? item.ar : item.en}</span>
            </div>
          ))}
        </div>
        <div className="pt-2">
          <button onClick={handleClaimPro} className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 text-slate-950 font-black text-sm py-3.5 rounded-2xl shadow-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
            <Star className="w-5 h-5 fill-slate-950" />
            <span>{lang === 'ar' ? 'تفعيل النسخة التجريبية المجانية الآن' : 'Claim Free Pro Access Now'}</span>
          </button>
          <p className="text-[10px] text-center text-slate-400 mt-2">
            {lang === 'ar' ? '* لا يلزم إدخال بطاقة ائتمان. تجربة مجانية 100% متوافقة مع جميع الأجهزة.' : '* No credit card required. 100% free trial.'}
          </p>
        </div>
      </div>
    </div>
  );
};
