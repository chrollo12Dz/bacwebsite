import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useStore } from '../store/useStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { language } = useStore();
  const isRTL = language === 'ar';

  return (
    <div className={cn(
      "flex h-screen overflow-hidden bg-slate-50",
      isRTL && "flex-row-reverse"
    )}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <Header />
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
