import React from 'react';
import { Search, Bell, Settings, Globe } from 'lucide-react';
import { useStore, type Language } from '../store/useStore';
import { translations } from '../i18n/translations';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Header = () => {
  const { language, setLanguage } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  return (
    <header className={cn(
      "flex items-center justify-between mb-10 sticky top-0 bg-slate-50/80 backdrop-blur-md z-10 py-4 px-8",
      isRTL && "flex-row-reverse"
    )} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="relative w-96">
        <Search className={cn(
          "absolute top-1/2 -translate-y-1/2 text-slate-400 size-5",
          isRTL ? "right-4" : "left-4"
        )} />
        <input 
          className={cn(
            "w-full bg-white border-none rounded-xl py-3 text-sm focus:ring-2 focus:ring-orange-500 shadow-sm",
            isRTL ? "pr-12 pl-4" : "pl-12 pr-4"
          )} 
          placeholder={t.searchPlaceholder}
          type="text" 
        />
      </div>

      <div className={cn("flex items-center gap-4", isRTL && "flex-row-reverse")}>
        <div className="flex bg-white rounded-xl p-1 shadow-sm border border-slate-100">
          {(['ar', 'fr', 'en'] as Language[]).map((lang) => (
            <button 
              key={lang}
              onClick={() => setLanguage(lang)}
              className={cn(
                "px-4 py-1.5 text-xs font-bold rounded-lg transition-all uppercase",
                language === lang 
                  ? "bg-orange-600 text-white" 
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              {lang}
            </button>
          ))}
        </div>

        <button className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600 relative hover:bg-slate-50 transition-colors">
          <Bell className="size-5" />
          <span className="absolute top-2.5 right-2.5 size-2 bg-orange-600 rounded-full ring-2 ring-white"></span>
        </button>

        <button className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600 hover:bg-slate-50 transition-colors">
          <Settings className="size-5" />
        </button>
      </div>
    </header>
  );
};
