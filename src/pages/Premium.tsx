import React from 'react';
import { CheckCircle2, XCircle, Star, ShieldCheck, Zap, Crown } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Premium = () => {
  const { language, setPremium, progress } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  const plans = [
    {
      name: "Monthly",
      price: "9.99",
      period: "/mo",
      features: ["Unlimited files", "AI Personal Assistant", "Automatic Video Chapters", "Ad-free experience"],
      button: "Start Monthly",
      featured: false
    },
    {
      name: "6-Month Special",
      price: "49.99",
      period: "/6 mos",
      features: ["Unlimited files", "AI Personal Assistant", "Automatic Video Chapters", "Ad-free experience", "Priority Support"],
      button: "Upgrade Now",
      featured: true,
      badge: "Most Popular",
      savings: "Save 17% overall"
    },
    {
      name: "Annual Saver",
      price: "89.99",
      period: "/year",
      features: ["Unlimited files", "AI Personal Assistant", "Automatic Video Chapters", "Ad-free experience", "Early access to features"],
      button: "Go Annual",
      featured: false,
      savings: "Best Value - Save 25%"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto py-12 px-4"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
          Unlock Your <span className="text-orange-600">Full Potential</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Join thousands of students who have upgraded their workflow with our premium features. Choose the plan that fits your study needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {plans.map((plan, i) => (
          <div 
            key={i}
            className={cn(
              "flex flex-col p-8 rounded-3xl border transition-all hover:scale-[1.02] relative",
              plan.featured 
                ? "border-orange-600 bg-white shadow-2xl z-10" 
                : "border-slate-200 bg-white/50 shadow-sm"
            )}
          >
            {plan.badge && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-xs font-bold uppercase py-1 px-4 rounded-full tracking-widest">
                {plan.badge}
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-slate-600 font-bold uppercase tracking-widest text-sm">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-4xl font-black text-slate-900">${plan.price}</span>
                <span className="text-slate-500">{plan.period}</span>
              </div>
              {plan.savings && <p className="text-orange-600 text-sm font-semibold mt-1">{plan.savings}</p>}
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feat, j) => (
                <li key={j} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="size-5 text-orange-600" />
                  <span className="text-sm">{feat}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => setPremium(true)}
              className={cn(
                "w-full py-4 font-bold rounded-xl transition-all",
                plan.featured 
                  ? "bg-orange-600 text-white shadow-lg shadow-orange-600/30 hover:bg-orange-700" 
                  : "bg-orange-50 text-orange-600 hover:bg-orange-100"
              )}
            >
              {progress.isPremium ? "Current Plan" : plan.button}
            </button>
          </div>
        ))}
      </div>

      <div className="mb-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Compare Plans</h2>
        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white/50 backdrop-blur-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-6 text-sm font-bold text-slate-600 uppercase tracking-wider">Features</th>
                <th className="p-6 text-sm font-bold text-slate-600 uppercase tracking-wider text-center">Free</th>
                <th className="p-6 text-sm font-bold text-orange-600 uppercase tracking-wider text-center bg-orange-50">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[
                { name: "Files per Month", free: "3 Files", premium: "Unlimited" },
                { name: "AI Assistant", free: false, premium: true },
                { name: "Video Chapters", free: false, premium: true },
                { name: "Ad-Free Experience", free: "Contains Ads", premium: "Ad-Free" },
                { name: "File Storage", free: "500MB", premium: "10GB" },
                { name: "Customer Support", free: "Standard", premium: "24/7 Priority" },
              ].map((row, i) => (
                <tr key={i}>
                  <td className="p-6 font-medium text-slate-900">{row.name}</td>
                  <td className="p-6 text-center text-slate-600">
                    {typeof row.free === 'boolean' ? (row.free ? <CheckCircle2 className="size-5 mx-auto text-orange-600" /> : <XCircle className="size-5 mx-auto text-slate-300" />) : row.free}
                  </td>
                  <td className="p-6 text-center text-orange-600 font-bold bg-orange-50/50">
                    {typeof row.premium === 'boolean' ? (row.premium ? <CheckCircle2 className="size-5 mx-auto text-orange-600" /> : <XCircle className="size-5 mx-auto text-slate-300" />) : row.premium}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 p-8 rounded-3xl bg-slate-100/50 border border-slate-200">
        <p className="text-slate-500 font-medium text-sm">Secure Payment Methods</p>
        <div className="flex flex-wrap justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-black text-slate-600">CIB</div>
          <div className="flex items-center gap-2 font-black text-slate-600 italic">DAHABIA</div>
          <ShieldCheck className="size-8" />
          <Zap className="size-8" />
        </div>
        <p className="text-slate-400 text-xs flex items-center gap-1">
          <Star className="size-3" />
          256-bit SSL Encrypted Payment
        </p>
      </div>
    </motion.div>
  );
};
