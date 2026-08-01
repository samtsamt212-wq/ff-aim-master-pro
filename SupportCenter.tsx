import React, { useState } from 'react';
import { Headphones, ShieldCheck, Send, MessageSquare, CheckCircle2, Bot, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface SupportCenterProps {
  lang: Language;
}

export const SupportCenter: React.FC<SupportCenterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string; time: string }[]>([
    {
      sender: 'bot',
      text: lang === 'ar'
        ? 'مرحباً بك في فريق الدعم الفني المباشر لـ Free Fire Aim Master! كيف يمكنني مساعدتك اليوم؟ (حل اللاق، ضبط الحساسية، حماية الحساب)'
        : 'Welcome to 24/7 Tech Support! How can I assist you today? (Lag fix, sensitivity tune, account safety)',
      time: 'الآن'
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;
    const userText = inputMsg;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: timeStr }]);
    setInputMsg('');
    setIsTyping(true);
    setTimeout(() => {
      let botReply = lang === 'ar'
        ? 'تم استلام استفسارك! نؤكد لك أن جميع أدواتنا مجربة وآمنة 100% ومتوافقة مع سياسة غارينا فري فاير بدون أي حظر.'
        : 'Query received! We guarantee our tools are 100% compliant with Garena Free Fire policies with 0% ban risk.';
      const textLower = userText.toLowerCase();
      if (textLower.includes('لاق') || textLower.includes('lag') || textLower.includes('بطء')) {
        botReply = lang === 'ar'
          ? 'لحل مشكلة اللاق: 1- قم بتفعيل "مُسرّع الألعاب" في هاتفك. 2- اختر جودة جرافيكس "سلس" (Smooth) مع تفعيل High FPS في إعدادات فري فاير. 3- امسح التخزين المؤقت قبل اللعب.'
          : 'To fix lag: 1. Turn on Game Booster. 2. Set Graphics to Smooth and High FPS in Free Fire settings. 3. Clear RAM cache before playing.';
      } else if (textLower.includes('حظر') || textLower.includes('ban') || textLower.includes('امان')) {
        botReply = lang === 'ar'
          ? 'تنبيه أمان: التطبيق يعمل كحاسبة إعدادات خارجية ومحاكي تدريب فقط. لا يقوم بطلب صلاحيات root ولا يغير أي كود برمجي داخل فري فاير اطلاقاً.'
          : 'Safety check: This app operates purely as an external calculator and training simulator. It never modifies game files or requires root access.';
      } else if (textLower.includes('حساسية') || textLower.includes('sens')) {
        botReply = lang === 'ar'
          ? 'أنصحك بفتح تبويب "الحساسية والـ DPI" واختيار موديل هاتفك المخصص للحصول على الحساسية الدقيقة المحسوبة لزر الإطلاق.'
          : 'Go to "Sensitivity & DPI" tab and select your exact phone model for custom calculated sensitivity values.';
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply, time: timeStr }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
          <Headphones className="w-4 h-4" /><span>{t.supportTitle}</span>
        </div>
        <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'الدعم الفني المتاح 24/7 وضمان الأمان' : '24/7 Tech Support & Fair Play Safety'}</h2>
        <p className="text-sm text-slate-300">{t.supportSub}</p>
      </div>

      <div className="bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-950 border-2 border-emerald-500/40 rounded-2xl p-5 shadow-xl space-y-3">
        <div className="flex items-center gap-2.5 text-emerald-400 font-bold">
          <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
          <h3 className="text-base sm:text-lg font-black">{t.antiBanGuarantee}</h3>
        </div>
        <p className="text-xs text-emerald-200/90 leading-relaxed">{t.antiBanDesc}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-[11px] text-emerald-300 font-semibold">
          <div className="bg-emerald-950/50 p-2 rounded-xl border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>0% تعديل على ملفات اللعبة</span></div>
          <div className="bg-emerald-950/50 p-2 rounded-xl border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>متوافق مع سياسات Garena</span></div>
          <div className="bg-emerald-950/50 p-2 rounded-xl border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>تأمين المزامنة التشفيرية</span></div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold"><Bot className="w-5 h-5" /></div>
            <div>
              <h4 className="font-bold text-sm text-slate-100">{t.askAiSupport}</h4>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />متصل الآن (24/7 Online)</span>
            </div>
          </div>
        </div>
        <div className="space-y-3 max-h-72 overflow-y-auto p-1">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'user' ? 'bg-amber-500 text-slate-950 font-semibold rounded-br-none' : 'bg-slate-800 text-slate-200 border border-slate-700/80 rounded-bl-none'
              }`}>{m.text}</div>
              <span className="text-[10px] text-slate-500 mt-1 px-1">{m.time}</span>
            </div>
          ))}
          {isTyping && <div className="text-xs text-amber-400 flex items-center gap-1.5 font-bold"><Sparkles className="w-3.5 h-3.5 animate-spin" /><span>جاري كتابة الرد...</span></div>}
        </div>
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
          <input type="text" value={inputMsg} onChange={(e) => setInputMsg(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={lang === 'ar' ? 'اكتب استفسارك هنا (مثال: كيف أحل اللاق في اللعبة؟)...' : 'Type your question here...'}
            className="flex-1 bg-slate-950 border border-slate-700 text-slate-100 text-xs px-4 py-3 rounded-xl outline-none focus:border-amber-500" />
          <button onClick={handleSendMessage} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold p-3 rounded-xl transition-all shadow-md active:scale-95">
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};
