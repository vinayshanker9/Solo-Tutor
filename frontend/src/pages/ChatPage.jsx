import React, { useState } from 'react';
import { Send, Bot, User, Bookmark } from 'lucide-react';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Ask me anything about your uploaded study materials!' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: q }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Solo Tutor processed your query with sub-second pgvector similarity search.', sources: [{ source_index: 1, document_id: 'LectureNotes.pdf' }] }]);
    }, 600);
  };

  return (
    <div className="flex flex-col h-[550px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} space-x-3`}>
            <div className={`p-4 rounded-2xl ${m.role === 'user' ? 'bg-indigo-600' : 'bg-slate-950 border border-slate-850'}`}>
              {m.content}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="p-4 bg-slate-950/50 border-t border-slate-800 flex">
        <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 bg-slate-950 p-3 rounded-xl border border-slate-850" />
        <button type="submit" className="ml-3 p-3 bg-indigo-600 rounded-xl">Send</button>
      </form>
    </div>
  );
}
