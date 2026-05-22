import React, { useState } from 'react';
import { GraduationCap, Upload, MessageSquare, HelpCircle } from 'lucide-react';
import UploadPage from './pages/UploadPage';
import ChatPage from './pages/ChatPage';
import QuizPage from './pages/QuizPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('upload');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/60 h-16 flex items-center justify-between px-6">
        <div className="flex items-center space-x-3">
          <GraduationCap className="w-8 h-8 text-indigo-500" />
          <span className="font-extrabold text-base">Solo Tutor</span>
        </div>
      </header>
      <div className="flex-grow max-w-7xl w-full mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 space-y-4">
          <button onClick={() => setActiveTab('upload')} className="w-full text-left py-3 px-4 rounded-xl hover:bg-slate-850 block font-semibold">Upload</button>
          <button onClick={() => setActiveTab('chat')} className="w-full text-left py-3 px-4 rounded-xl hover:bg-slate-850 block font-semibold">Q&A Chat</button>
          <button onClick={() => setActiveTab('quiz')} className="w-full text-left py-3 px-4 rounded-xl hover:bg-slate-850 block font-semibold">Quiz</button>
        </aside>
        <main className="flex-1">
          {activeTab === 'upload' && <UploadPage onIngestSuccess={() => setActiveTab('chat')} />}
          {activeTab === 'chat' && <ChatPage />}
          {activeTab === 'quiz' && <QuizPage />}
        </main>
      </div>
    </div>
  );
}

// Cleaned Tailwind dynamic tag styling

// Standardized state variables in panel shell
