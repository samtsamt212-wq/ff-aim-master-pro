import React, { useState } from 'react';
import { Video, Play, BookOpen, Sparkles, Clock, X, ChevronRight } from 'lucide-react';
import { Language, VideoGuide } from '../types';
import { VIDEO_GUIDES } from '../data/videoGuides';
import { TRANSLATIONS } from '../data/translations';

interface VideoTutorialsProps {
  lang: Language;
}

export const VideoTutorials: React.FC<VideoTutorialsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeVideo, setActiveVideo] = useState<VideoGuide | null>(null);

  const filteredGuides = selectedCategory === 'all' ? VIDEO_GUIDES : VIDEO_GUIDES.filter((g) => g.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
          <Video className="w-4 h-4" /><span>{t.guidesTitle}</span>
        </div>
        <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'المكتبة التعليمية والشروحات الحصرية' : 'Exclusive Video Tutorials & Guides'}</h2>
        <p className="text-sm text-slate-300">{t.guidesSub}</p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'all', labelAr: 'الكل', labelEn: 'All Videos' },
          { id: 'headshot', labelAr: 'تقنيات الهيدشوت (Drag)', labelEn: 'Headshot Drag' },
          { id: 'onetap', labelAr: 'الوان تاب (One-Tap)', labelEn: 'One-Tap' },
          { id: 'gloowall', labelAr: 'الثلج السريع (Gloo Wall)', labelEn: 'Gloo Wall' },
          { id: 'hud', labelAr: 'توزيع الأزرار (Custom HUD)', labelEn: 'Custom HUD' }
        ].map((cat) => (
          <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === cat.id ? 'bg-amber-500 text-slate-950 shadow-md' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}>
            {lang === 'ar' ? cat.labelAr : cat.labelEn}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGuides.map((guide) => (
          <div key={guide.id} onClick={() => setActiveVideo(guide)}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 shadow-md cursor-pointer group flex flex-col justify-between">
            <div>
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <img src={guide.thumbnail} alt={guide.titleAr} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 opacity-80 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-amber-500/90 group-hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl group-hover:scale-110 transition-all">
                    <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-[11px] text-slate-200 font-bold">
                  <span className="bg-slate-950/80 backdrop-blur-md border border-slate-700/80 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" /><span>{guide.duration}</span>
                  </span>
                  <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-md font-bold uppercase text-[10px]">{guide.level}</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-bold text-base text-slate-100 group-hover:text-amber-400 transition-colors">{lang === 'ar' ? guide.titleAr : guide.titleEn}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{lang === 'ar' ? guide.descriptionAr : guide.descriptionEn}</p>
              </div>
            </div>
            <div className="p-4 pt-0">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                <span>{lang === 'ar' ? 'عرض الدرس والخطوات' : 'Watch Tutorial & Steps'}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative space-y-6">
            <button onClick={() => setActiveVideo(null)} className="absolute top-4 left-4 rtl:right-4 rtl:left-auto p-2 rounded-full bg-slate-800 text-slate-300 hover:text-slate-100 transition-all">
              <X className="w-5 h-5" />
            </button>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">{activeVideo.level} • {activeVideo.duration}</span>
              <h3 className="text-2xl font-black text-slate-100 pr-8 rtl:pr-0 rtl:pl-8">{lang === 'ar' ? activeVideo.titleAr : activeVideo.titleEn}</h3>
            </div>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl relative flex items-center justify-center">
              <img src={activeVideo.thumbnail} alt={activeVideo.titleAr} className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-slate-950/60 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl mb-3 animate-pulse">
                  <Play className="w-8 h-8 fill-slate-950 ml-1" />
                </div>
                <p className="text-xs text-amber-200 font-bold max-w-md">{lang === 'ar' ? 'محاكي الشرح المرئي متفاعل ومحمي تماماً بدقة عالية 4K' : '4K Interactive Video Guide Player'}</p>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-slate-200 flex items-center gap-2"><BookOpen className="w-4 h-4 text-amber-400" /><span>{t.stepByStep}</span></h4>
              <div className="space-y-2">
                {(lang === 'ar' ? activeVideo.stepsAr : activeVideo.stepsEn).map((step, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 flex items-start gap-3 text-xs text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 border border-amber-500/30">{idx + 1}</span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-4 space-y-2">
              <h4 className="font-bold text-xs text-amber-300 flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-amber-400" /><span>{t.proTips}</span></h4>
              <ul className="space-y-1 text-xs text-amber-200/90 list-disc list-inside">
                {(lang === 'ar' ? activeVideo.proTipsAr : activeVideo.proTipsEn).map((tip, idx) => (<li key={idx}>{tip}</li>))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
