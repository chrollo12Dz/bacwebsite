import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Play, 
  CheckCircle, 
  Lock,
  Search,
  BookOpen,
  FlaskConical,
  Calculator,
  History,
  PlayCircle
} from 'lucide-react';
import { useStore, type Branch } from '../store/useStore';
import { translations } from '../i18n/translations';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const subjectsData = {
  sciences: [
    { id: 'math', name: 'Mathematics', icon: Calculator, color: 'bg-blue-500' },
    { id: 'physics', name: 'Physics', icon: FlaskConical, color: 'bg-purple-500' },
    { id: 'science', name: 'Natural Sciences', icon: FlaskConical, color: 'bg-green-500' },
    { id: 'arabic', name: 'Arabic', icon: BookOpen, color: 'bg-orange-500' },
  ],
  mathelem: [
    { id: 'math', name: 'Mathematics', icon: Calculator, color: 'bg-blue-500' },
    { id: 'physics', name: 'Physics', icon: FlaskConical, color: 'bg-purple-500' },
    { id: 'tech', name: 'Technology', icon: FlaskConical, color: 'bg-slate-500' },
  ],
  // ... other branches
};

export const Lessons = () => {
  const { language, branch, setBranch, progress } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const branches: { id: Branch; label: string }[] = [
    { id: 'sciences', label: t.branches.sciences },
    { id: 'mathelem', label: t.branches.mathelem },
    { id: 'tech_math', label: t.branches.tech_math },
    { id: 'lettres', label: t.branches.lettres },
    { id: 'gestion', label: t.branches.gestion },
  ];

  const subjects = subjectsData[branch as keyof typeof subjectsData] || subjectsData.sciences;

  if (selectedSubject) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        className="space-y-8"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <button 
          onClick={() => setSelectedSubject(null)}
          className="text-orange-600 font-bold flex items-center gap-2 hover:underline"
        >
          ← Back to subjects
        </button>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="h-24 w-24 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <FlaskConical className="size-12" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-600 border border-emerald-200">
                  Branch: {t.branches[branch]}
                </span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight">Sciences Expérimentales</h1>
              <p className="text-slate-500 mt-1">Biology, Chemistry & Physical Sciences Repository</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-emerald-600 transition-all shadow-md shadow-emerald-500/20">
              <Download className="size-4" />
              Full Archive
            </button>
            <button className="bg-white px-5 py-2.5 rounded-xl font-semibold border border-slate-200 hover:bg-slate-50 transition-all">
              Bookmark
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* The Vault */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <FileText className="text-emerald-500 size-5" />
              <h2 className="text-xl font-bold">The Vault</h2>
            </div>
            <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl space-y-4 hover:shadow-xl transition-shadow border-l-4 border-l-emerald-500 border border-slate-100">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg">Cellular Biology Summary</h3>
              </div>
              <div className="aspect-video rounded-xl bg-slate-200 overflow-hidden relative group">
                <img 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  src="https://picsum.photos/seed/biology/400/225" 
                  alt="Biology"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white text-xs font-medium">Updated 2 days ago</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-500">
                  <FileText className="size-4" />
                  <span className="text-sm font-semibold">Biology_Unit1.pdf</span>
                </div>
                <span className="text-xs text-slate-400">4.2 MB</span>
              </div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-md p-4 rounded-2xl space-y-3 border border-slate-100">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/50 hover:bg-white transition-colors cursor-pointer group">
                  <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                    <FileText className="size-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Resource {i}</p>
                    <p className="text-xs text-slate-400">PDF • {i * 5} Pages</p>
                  </div>
                  {!progress.isPremium && i > 1 ? <Lock className="size-4 text-slate-300" /> : <Download className="size-4 text-slate-300 group-hover:text-emerald-500" />}
                </div>
              ))}
              <button className="w-full text-center text-sm font-bold text-emerald-600 py-2 hover:underline">View All Documents</button>
            </div>
          </section>

          {/* The Cinema */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <PlayCircle className="text-emerald-500 size-5" />
              <h2 className="text-xl font-bold">The Cinema</h2>
            </div>
            <div className="bg-white/70 backdrop-blur-md overflow-hidden rounded-2xl border-l-4 border-l-emerald-500 border border-slate-100">
              <div className="aspect-video bg-black relative">
                <img 
                  className="w-full h-full object-cover opacity-60" 
                  src="https://picsum.photos/seed/telescope/400/225" 
                  alt="Cinema"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="bg-emerald-500 h-16 w-16 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform">
                    <Play className="size-8 fill-white" />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-4">Complete Series: Earth & Life Sciences</h3>
                <div className="space-y-1">
                  {['Introduction to Ecosystems', 'Photosynthesis & Respiration', 'Plate Tectonics Theory'].map((title, i) => (
                    <div key={i} className={cn(
                      "flex items-center gap-3 p-3 rounded-xl transition-colors cursor-pointer",
                      i === 0 ? "bg-emerald-50 border border-emerald-100 text-emerald-700" : "hover:bg-slate-50"
                    )}>
                      <span className={cn("text-xs font-bold", i === 0 ? "text-emerald-600" : "text-slate-400")}>CH 0{i+1}</span>
                      <p className="text-sm font-semibold flex-1">{title}</p>
                      <span className="text-xs opacity-60">12:45</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* The Lab */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <FlaskConical className="text-emerald-500 size-5" />
              <h2 className="text-xl font-bold">The Lab</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border-l-4 border-l-emerald-500 border border-slate-100">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <Calculator className="text-emerald-500 size-4" />
                  Interactive Calculators
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-white p-4 rounded-xl text-center hover:shadow-md transition-shadow border border-slate-50">
                    <Calculator className="text-emerald-500 size-6 mx-auto mb-2" />
                    <p className="text-xs font-bold">Molar Mass</p>
                  </button>
                  <button className="bg-white p-4 rounded-xl text-center hover:shadow-md transition-shadow border border-slate-50">
                    <BookOpen className="text-emerald-500 size-6 mx-auto mb-2" />
                    <p className="text-xs font-bold">Periodic Table</p>
                  </button>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border-l-4 border-l-emerald-500 border border-slate-100">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <History className="text-emerald-500 size-4" />
                  Old Exam Archive
                </h3>
                <div className="space-y-2">
                  {['Final Exam 2023', 'Midterm Biology 2022', 'Practical Lab Test 2021'].map((exam, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <span className="text-sm">{exam}</span>
                      <Download className="size-4 text-emerald-500 cursor-pointer" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-md p-5 rounded-2xl border-l-4 border-l-emerald-500 border border-slate-100">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <ExternalLink className="text-emerald-500 size-4" />
                  External Tools
                </h3>
                <div className="space-y-3">
                  {['PubMed Central', 'PHeT Simulations'].map((tool, i) => (
                    <a key={i} href="#" className="flex items-center gap-3 group">
                      <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                        <ExternalLink className="size-4 text-slate-400 group-hover:text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">{tool}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Research Database</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex flex-col gap-6">
        <h2 className="text-3xl font-black text-slate-900">{t.courses}</h2>
        
        <div className="flex flex-wrap gap-2">
          {branches.map((b) => (
            <button
              key={b.id}
              onClick={() => setBranch(b.id)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all border",
                branch === b.id 
                  ? "bg-orange-600 text-white border-orange-600 shadow-lg shadow-orange-600/20" 
                  : "bg-white text-slate-600 border-slate-200 hover:border-orange-600"
              )}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => setSelectedSubject(subject.id)}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all text-left group"
          >
            <div className={cn("size-12 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg", subject.color)}>
              <subject.icon className="size-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">{subject.name}</h3>
            <p className="text-sm text-slate-500">12 Lessons • 48 Exercises</p>
            <div className="mt-4 flex items-center gap-2 text-orange-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              Explore Hub →
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
};
