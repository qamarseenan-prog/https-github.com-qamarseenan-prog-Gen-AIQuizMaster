import React, { useState } from 'react';
import { Brain, Sparkles, Zap, BookOpen, Trophy } from 'lucide-react';
import { QuizConfig } from '../types';

interface StartScreenProps {
  onStart: (config: QuizConfig) => void;
}

const PRESET_TOPICS = [
  { icon: <BookOpen className="w-5 h-5" />, label: "History" },
  { icon: <Zap className="w-5 h-5" />, label: "Science" },
  { icon: <Brain className="w-5 h-5" />, label: "Geography" },
  { icon: <Trophy className="w-5 h-5" />, label: "Sports" },
];

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<QuizConfig['difficulty']>('Medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onStart({ topic, difficulty });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 animate-fade-in">
      <div className="text-center mb-10 space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 shadow-lg shadow-indigo-500/20">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          GenAI Quiz Master
        </h1>
        <p className="text-lg text-slate-400 max-w-lg mx-auto">
          Challenge yourself with AI-generated quizzes on any topic imaginable.
        </p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-3xl p-6 md:p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Topic Selection */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-300 uppercase tracking-wider">
              Choose a Topic
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {PRESET_TOPICS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setTopic(preset.label)}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all duration-200 ${
                    topic === preset.label
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:bg-slate-750'
                  }`}
                >
                  {preset.icon}
                  <span className="text-sm font-medium">{preset.label}</span>
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Or type any topic (e.g., 'Quantum Physics', '90s Pop Music')..."
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 pl-12 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                required
              />
              <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            </div>
          </div>

          {/* Difficulty Selection */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-300 uppercase tracking-wider">
              Select Difficulty
            </label>
            <div className="grid grid-cols-4 gap-2 bg-slate-900/50 p-1.5 rounded-xl border border-slate-700">
              {(['Easy', 'Medium', 'Hard', 'Expert'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  className={`py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                    difficulty === level
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={!topic.trim()}
            className="w-full group relative flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-indigo-900/20"
          >
            <span className="text-lg">Generate Quiz</span>
            <Zap className="w-5 h-5 group-hover:text-yellow-300 transition-colors" />
          </button>
        </form>
      </div>
    </div>
  );
};