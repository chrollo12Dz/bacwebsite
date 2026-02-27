import React from 'react';
import { Flame, Clock, CheckCircle2, PlayCircle, HelpCircle, Calendar as CalendarIcon, Quote } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';
import { motion } from 'motion/react';

export const Dashboard = () => {
  const { language, progress } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  const masteryItems = [
    { subject: t.subjects.math, topic: "Advanced Algebra", progress: 75, color: "text-orange-600" },
    { subject: t.subjects.physics, topic: "Mechanics", progress: 60, color: "text-slate-900" },
    { subject: t.subjects.philosophy, topic: "Dialectics", progress: 90, color: "text-orange-600" },
  ];

  const activities = [
    { 
      icon: CheckCircle2, 
      title: "Solved BAC 2022 Exam (Math)", 
      time: "2 hours ago • Duration: 1h 45m", 
      score: "18.5/20", 
      status: "Excellent",
      color: "bg-blue-100 text-blue-600"
    },
    { 
      icon: PlayCircle, 
      title: "Watched 'Organic Chemistry 101'", 
      time: "Yesterday • Course: Sciences", 
      score: null, 
      status: "Completed",
      color: "bg-purple-100 text-purple-600"
    },
    { 
      icon: HelpCircle, 
      title: "Daily Quiz: Arabic Grammar", 
      time: "Yesterday • 15 Questions", 
      score: "12/15", 
      status: "Good",
      color: "bg-orange-100 text-orange-600"
    },
  ];

  const deadlines = [
    { month: "MAY", day: "14", title: "Mock Physics Exam", location: "Centrale School, 08:00 AM" },
    { month: "MAY", day: "18", title: "BAC Registration Deadline", location: "Online portal portal.onec.dz" },
    { month: "JUN", day: "09", title: "Official BAC Start", location: "National Examination", highlight: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">{t.welcome}</h2>
          <p className="text-slate-600 text-lg">You're 15% closer to your BAC goal this week. Keep it up!</p>
        </div>
        <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-xl shadow-orange-600/5 border border-slate-100">
          <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
            <Flame className="size-7 fill-orange-600" />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{t.streak}</p>
            <p className="text-2xl font-black text-slate-900">{progress.streak} {t.days}</p>
          </div>
          <div className="ml-4 bg-green-100 text-green-600 px-2 py-1 rounded-lg text-xs font-bold">
            +2%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{t.masteryProgress}</h3>
              <button className="text-orange-600 text-sm font-bold hover:underline">{t.viewDetails}</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {masteryItems.map((item, i) => (
                <div key={i} className="bg-white/70 backdrop-blur-md rounded-3xl p-6 text-center shadow-lg border border-white/40">
                  <div className="relative size-24 mx-auto mb-4">
                    <svg className="size-full transform -rotate-90">
                      <circle className="text-slate-100" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                      <circle className={item.color} cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - item.progress / 100)} strokeWidth="8" strokeLinecap="round"></circle>
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xl font-black">{item.progress}%</span>
                  </div>
                  <h4 className="font-bold text-slate-800">{item.subject}</h4>
                  <p className="text-xs text-slate-500">{item.topic}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-4">{t.recentActivity}</h3>
            <div className="bg-white/70 backdrop-blur-md rounded-3xl overflow-hidden shadow-lg border border-white/40">
              <div className="divide-y divide-slate-100">
                {activities.map((act, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 hover:bg-white/50 transition-all cursor-pointer">
                    <div className={`size-10 ${act.color} rounded-xl flex items-center justify-center`}>
                      <act.icon className="size-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{act.title}</p>
                      <p className="text-xs text-slate-500">{act.time}</p>
                    </div>
                    <div className="text-right">
                      {act.score && <p className="text-sm font-black text-green-600">{act.score}</p>}
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{act.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8">
          <section>
            <h3 className="text-xl font-bold mb-4">{t.upcomingDeadlines}</h3>
            <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl border-t-4 border-orange-600">
              <div className="space-y-6">
                {deadlines.map((dl, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center justify-center size-12 rounded-xl bg-slate-100">
                      <p className="text-xs font-bold text-slate-500">{dl.month}</p>
                      <p className="text-lg font-black leading-none">{dl.day}</p>
                    </div>
                    <div className="flex-1">
                      <p className={act => dl.highlight ? "text-sm font-black text-orange-600 uppercase" : "text-sm font-bold"}>
                        {dl.title}
                      </p>
                      <p className="text-xs text-slate-500">{dl.location}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-slate-900/10 transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                <CalendarIcon className="size-4" />
                Add to Calendar
              </button>
            </div>
          </section>

          <section className="relative overflow-hidden bg-orange-600/5 rounded-3xl p-6 shadow-lg border border-orange-600/10">
            <Quote className="absolute -top-4 -right-4 text-orange-600/10 size-32" />
            <p className="relative z-10 text-slate-700 italic font-medium leading-relaxed">
              "The difference between a successful person and others is not a lack of strength, not a lack of knowledge, but rather a lack of will."
            </p>
            <p className="relative z-10 mt-4 text-xs font-bold text-orange-600 uppercase">— Ibn Khaldun (inspired)</p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
