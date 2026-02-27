import React from 'react';
import { 
  User, 
  Settings, 
  Flame, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Award,
  Edit2
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Profile = () => {
  const { language, progress, branch } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  const masteryStats = [
    { label: "Logic & Algorithms", value: 92 },
    { label: "System Design", value: 64 },
    { label: "Data Science", value: 48 },
  ];

  const lessons = [
    { title: "Neural Networks Fundamentals", date: "Oct 12, 2023", status: "Finished", color: "text-green-600 bg-green-50" },
    { title: "Advanced Linear Algebra", date: "Next module: Eigenvalues", status: "To Read", color: "text-orange-600 bg-orange-50" },
    { title: "Probability & Statistics", date: "Sep 28, 2023", status: "Finished", color: "text-green-600 bg-green-50" },
    { title: "Natural Language Processing", date: "Estimated 4 hours remaining", status: "In Progress", color: "text-orange-600 bg-orange-50" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <div className="size-32 rounded-full ring-4 ring-orange-600/10 overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/amina/200/200" 
              alt="Profile"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute bottom-1 right-1 bg-orange-600 text-white p-1.5 rounded-full border-4 border-white">
            <Edit2 className="size-3" />
          </button>
        </div>
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Amina Rahmani</h1>
          <p className="text-slate-500 font-medium mb-4">{t.branches[branch]}</p>
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold">
            <Award className="size-4" />
            Current Branch: {t.branches[branch]}
          </div>
        </div>
        <div className="flex gap-3">
          <button className="bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-orange-600/20 hover:opacity-90 transition-all">
            Edit Profile
          </button>
          <button className="bg-slate-100 text-slate-700 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all">
            Settings
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Study Consistency</h3>
              <span className="text-sm text-slate-500">284 hours this year</span>
            </div>
            <div className="grid grid-cols-26 gap-1">
              {Array.from({ length: 182 }).map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "aspect-square rounded-[2px]",
                    Math.random() > 0.7 ? "bg-orange-600" : 
                    Math.random() > 0.5 ? "bg-orange-300" : 
                    "bg-slate-100"
                  )}
                />
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-sm bg-orange-200"></span>
                <span className="text-xs text-slate-500">Light Session</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-sm bg-orange-600"></span>
                <span className="text-xs text-slate-500">Deep Work</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold mb-6">Lesson Tracker</h3>
            <div className="space-y-4">
              {lessons.map((lesson, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2 rounded-lg", lesson.status === 'Finished' ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600")}>
                      {lesson.status === 'Finished' ? <CheckCircle2 className="size-5" /> : <Clock className="size-5" />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{lesson.title}</h4>
                      <p className="text-xs text-slate-500">{lesson.date}</p>
                    </div>
                  </div>
                  <span className={cn("text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full", lesson.color)}>
                    {lesson.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold mb-6">{t.masteryProgress}</h3>
            <div className="relative size-48 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle className="text-slate-100" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-orange-600" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" strokeWidth="8"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-slate-900">75%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mastery</span>
              </div>
            </div>
            <div className="space-y-4">
              {masteryStats.map((stat, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">{stat.label}</span>
                    <span className="font-bold">{stat.value}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-600 h-full rounded-full" style={{ width: `${stat.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-orange-600 rounded-2xl p-6 shadow-xl shadow-orange-600/20 text-white overflow-hidden relative">
            <div className="relative z-10">
              <h4 className="text-lg font-bold mb-2">Weekly Goal</h4>
              <p className="text-white/80 text-sm mb-4">Complete 2 more lessons to reach your streak!</p>
              <div className="flex items-center gap-2">
                <Flame className="size-8 fill-white" />
                <span className="text-2xl font-bold">{progress.streak} Day Streak</span>
              </div>
            </div>
            <Award className="absolute -right-4 -bottom-4 opacity-20 size-32 rotate-12" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
