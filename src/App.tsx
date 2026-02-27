import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Lessons } from './pages/Lessons';
import { AIChat } from './pages/AIChat';
import { Profile } from './pages/Profile';
import { Premium } from './pages/Premium';
import { useStore } from './store/useStore';

export default function App() {
  const { updateStreak } = useStore();

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/exercises" element={<div className="p-8 text-center text-slate-500">Exercises module coming soon...</div>} />
          <Route path="/exams" element={<div className="p-8 text-center text-slate-500">Past Exams archive coming soon...</div>} />
          <Route path="/stats" element={<div className="p-8 text-center text-slate-500">Detailed Statistics coming soon...</div>} />
          <Route path="/planning" element={<div className="p-8 text-center text-slate-500">Study Planning tool coming soon...</div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
