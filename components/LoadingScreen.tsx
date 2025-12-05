import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  topic: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ topic }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-8 space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
        <Loader2 className="w-16 h-16 text-indigo-400 animate-spin relative z-10" />
      </div>
      
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Generating Quiz</h2>
        <p className="text-slate-400">
          Curating questions about <span className="text-indigo-400 font-semibold">{topic}</span>...
        </p>
      </div>

      <div className="max-w-md w-full bg-slate-800/50 rounded-full h-1.5 overflow-hidden">
        <div className="h-full bg-indigo-500 animate-[progress_2s_ease-in-out_infinite] w-1/3 rounded-full"></div>
      </div>
      
      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};