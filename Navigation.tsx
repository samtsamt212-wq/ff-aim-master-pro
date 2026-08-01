import React from 'react';
import { Target, Zap, Calendar, BarChart3, Video, Gift, Headphones, Settings } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

export type TabType = 'sens' | 'gym' | 'routine' | 'analytics' | 'guides' | 'rewards' | 'support' | 'settings';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  lang: Language;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange, lang }) => {
  const t = TRANSLATIONS[lang];
  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'sens', label: t.navSensitivity, icon: Target },
    { id: 'gym', label: t.navGym, icon: Zap },
    { id: 'routine', label: t.navSchedule, icon: Calendar },
    { id: 'analytics', label: t.navAnalytics, icon: BarChart3 },
    { id: 'guides', label: t.navGuides, icon: Video },
    { id: 'rewards', label: t.navRewards, icon: Gift },
    { id: 'support', label: t.navSupport, icon: Headphones },
    { id: 'settings', label: t.navSettings, icon: Settings },
  ];

  return (
    <nav className="bg-slate-900/90 border-b border-slate-800 sticky top-[69px] z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center space-x-1 rtl:space-x-reverse min-w-max py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                  isActive ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-md shadow-amber-500/20 scale-[1.02]' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80'
                }`}>
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
