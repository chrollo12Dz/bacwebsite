import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  PenTool, 
  History, 
  BarChart3, 
  Calendar, 
  MessageSquareText,
  GraduationCap,
  Crown
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Sidebar = () => {
  const { language, progress } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  const navItems = [
    { icon: LayoutDashboard, label: t.dashboard, path: '/' },
    { icon: BookOpen, label: t.courses, path: '/lessons' },
    { icon: PenTool, label: t.exercises, path: '/exercises' },
    { icon: History, label: t.pastExams, path: '/exams' },
    { icon: MessageSquareText, label: t.aiAssistant, path: '/ai-chat' },
    { icon: BarChart3, label: t.stats, path: '/stats' },
    { icon: Calendar, label: t.planning, path: '/planning' },
  ];

  return (
    <aside className={cn(
      "w-72 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col justify-between p-6 h-screen sticky top-0",
      isRTL && "border-r-0 border-l"
    )} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-3 px-2">
          <div className="bg-orange-600 rounded-xl p-2 flex items-center justify-center">
            <GraduationCap className="text-white size-6" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-slate-900 text-lg font-bold leading-none">BAC DZ</h1>
            <p className="text-slate-500 text-xs font-medium">Algerian Excellence</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                isActive 
                  ? "bg-orange-50 text-orange-600 font-semibold" 
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <item.icon className="size-5" />
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-4">
        {!progress.isPremium && (
          <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="size-4 text-orange-600" />
              <p className="text-xs font-bold text-orange-600 uppercase tracking-wider">{t.upgradePro}</p>
            </div>
            <p className="text-xs text-slate-600 mb-3">{t.upgradeDesc}</p>
            <NavLink 
              to="/premium"
              className="block w-full py-2 bg-orange-600 text-white rounded-lg text-sm font-bold text-center hover:bg-orange-700 transition-all"
            >
              {t.upgradeNow}
            </NavLink>
          </div>
        )}

        <NavLink to="/profile" className="flex items-center gap-3 px-2 hover:bg-slate-50 p-2 rounded-xl transition-colors">
          <img 
            className="size-10 rounded-full border-2 border-orange-100" 
            src="https://picsum.photos/seed/amina/100/100" 
            alt="Profile"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-bold truncate">Amina Rahmani</p>
            <p className="text-xs text-slate-500 truncate">{t.branches.mathelem}</p>
          </div>
        </NavLink>
      </div>
    </aside>
  );
};
