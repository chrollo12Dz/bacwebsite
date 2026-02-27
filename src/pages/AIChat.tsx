import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Bot, User, ThumbsUp, Copy, Sparkles, Languages } from 'lucide-react';
import { useStore } from '../store/useStore';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Message {
  role: 'user' | 'model';
  text: string;
  id: string;
}

export const AIChat = () => {
  const { language, progress } = useStore();
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: language === 'ar' 
        ? "أهلاً بك! أنا جيميناي، مساعدك الشخصي للبكالوريا. كيف يمكنني مساعدتك اليوم؟" 
        : "Bonjour ! Je suis Gemini, votre assistant personnel pour le BAC. Comment puis-je vous aider aujourd'hui ?",
      id: '1'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (!progress.isPremium && messages.length > 5) {
      alert("Please upgrade to Pro for unlimited AI assistance.");
      return;
    }

    const userMsg: Message = { role: 'user', text: input, id: Date.now().toString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: input,
        config: {
          systemInstruction: `You are a helpful academic assistant for Algerian BAC students. 
          Respond in the language the user uses (${language}). 
          Focus on curriculum-related topics (Math, Physics, Philosophy, etc.). 
          Be encouraging and concise.`
        }
      });

      const modelMsg: Message = { 
        role: 'model', 
        text: response.text || "I'm sorry, I couldn't process that.", 
        id: (Date.now() + 1).toString() 
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-[calc(100vh-160px)] bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
    >
      <header className="h-16 flex items-center justify-between px-8 border-b border-slate-100 bg-slate-50/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Current Session</span>
          <span className="h-1 w-1 rounded-full bg-slate-300 mx-2"></span>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <Languages className="size-4" />
            Bilingual Support (EN/FR/AR)
          </div>
        </div>
        {!progress.isPremium && (
          <div className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
            Free Tier: {5 - Math.floor(messages.length / 2)} messages left
          </div>
        )}
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex items-start gap-4",
                msg.role === 'user' && "flex-row-reverse"
              )}
            >
              <div className={cn(
                "size-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm",
                msg.role === 'model' ? "bg-orange-600 shadow-orange-600/40" : "bg-slate-200 text-slate-500"
              )}>
                {msg.role === 'model' ? <Bot className="size-4" /> : <User className="size-4" />}
              </div>
              <div className={cn(
                "space-y-2 max-w-2xl",
                msg.role === 'user' && "flex flex-col items-end"
              )}>
                <div className={cn(
                  "p-5 rounded-2xl shadow-sm",
                  msg.role === 'model' 
                    ? "bg-orange-50 border border-orange-100 rounded-tl-none text-slate-800" 
                    : "bg-orange-600 text-white rounded-tr-none"
                )}>
                  <p className="text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
                <p className="text-[10px] uppercase font-bold tracking-tighter text-slate-400">
                  {msg.role === 'model' ? 'Gemini AI' : 'You'} • Just now
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex items-start gap-4">
            <div className="size-8 rounded-lg bg-orange-600 flex items-center justify-center text-white shrink-0 animate-pulse">
              <Bot className="size-4" />
            </div>
            <div className="bg-orange-50 p-4 rounded-2xl rounded-tl-none border border-orange-100">
              <div className="flex gap-1">
                <div className="size-1.5 bg-orange-600 rounded-full animate-bounce"></div>
                <div className="size-1.5 bg-orange-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="size-1.5 bg-orange-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="p-8 bg-gradient-to-t from-white via-white to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-2 rounded-2xl flex items-end gap-2 shadow-2xl border border-slate-100 focus-within:ring-2 focus-within:ring-orange-500/30 transition-all">
            <button className="p-3 rounded-xl hover:bg-orange-50 text-slate-400 hover:text-orange-600 transition-colors shrink-0">
              <Paperclip className="size-5" />
            </button>
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              className="flex-1 bg-transparent border-none focus:ring-0 py-3 px-2 resize-none text-slate-800 placeholder-slate-400" 
              placeholder="Ask anything about the BAC curriculum..." 
              rows={1}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-3 bg-orange-600 text-white rounded-xl shadow-lg shadow-orange-600/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
            >
              <Send className="size-5" />
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-[0.2em] font-bold">
            Powered by Gemini AI • Academic Assistant v2.0
          </p>
        </div>
      </footer>
    </motion.div>
  );
};
