import React, { useState } from 'react';
import { BrainCircuit, Award } from 'lucide-react';

export default function QuizPage() {
  const [quiz, setQuiz] = useState({
    quiz_title: "AI Platform Architecture & pgvector",
    questions: [
      {
        question: "Which database extension is utilized in Solo Tutor to store and perform similarity search?",
        options: ["pg_similarity", "pgvector", "postgis", "hstore"],
        correct_option_index: 1,
        explanation: "pgvector is the vector similarity search extension for PostgreSQL."
      }
    ]
  });
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex items-center space-x-6">
        <BrainCircuit className="w-8 h-8 text-violet-400" />
        <div>
          <h2 className="text-xl font-bold text-slate-100">Interactive Quiz</h2>
          <p className="text-sm text-slate-400">Reinforce your memory with automated quizzes.</p>
        </div>
      </div>
      <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl">
        <h3 className="text-base font-bold text-slate-200">{quiz.questions[0].question}</h3>
        <div className="space-y-3 pt-4">
          {quiz.questions[0].options.map((opt, idx) => (
            <button key={idx} onClick={() => setSelected(idx)} className={`w-full py-3 px-4 border rounded-xl text-left ${selected === idx ? 'border-violet-500 bg-violet-500/10' : 'border-slate-800'}`}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
