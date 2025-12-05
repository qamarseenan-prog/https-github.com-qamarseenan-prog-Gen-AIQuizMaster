import React from 'react';
import { Trophy, RefreshCcw, Check, X, Clock, Target } from 'lucide-react';
import { QuizQuestion, UserAnswer } from '../types';

interface ResultsScreenProps {
  questions: QuizQuestion[];
  userAnswers: UserAnswer[];
  onRestart: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ questions, userAnswers, onRestart }) => {
  const correctCount = userAnswers.filter(a => a.isCorrect).length;
  const scorePercentage = Math.round((correctCount / questions.length) * 100);
  const totalTime = userAnswers.reduce((acc, curr) => acc + curr.timeTaken, 0);
  const avgTime = Math.round(totalTime / questions.length);

  let message = "Keep learning!";
  let messageColor = "text-slate-400";
  if (scorePercentage >= 90) { message = "Absolute Master!"; messageColor = "text-yellow-400"; }
  else if (scorePercentage >= 70) { message = "Great Job!"; messageColor = "text-green-400"; }
  else if (scorePercentage >= 50) { message = "Good Effort!"; messageColor = "text-indigo-400"; }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6 animate-fade-in pb-20">
      
      {/* Score Header */}
      <div className="text-center space-y-6 mb-12">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 rounded-full"></div>
          <div className="relative w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center border-4 border-slate-700 mx-auto mb-4 shadow-xl">
            <Trophy className={`w-10 h-10 ${scorePercentage >= 70 ? 'text-yellow-400' : 'text-slate-400'}`} />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            {scorePercentage}%
          </h1>
          <p className={`text-xl font-medium ${messageColor}`}>
            {message}
          </p>
          <p className="text-slate-400">
            You got {correctCount} out of {questions.length} questions correct
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 flex flex-col items-center">
                <Target className="w-6 h-6 text-indigo-400 mb-2" />
                <span className="text-2xl font-bold text-white">{correctCount}/{questions.length}</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide">Accuracy</span>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 flex flex-col items-center">
                <Clock className="w-6 h-6 text-indigo-400 mb-2" />
                <span className="text-2xl font-bold text-white">{avgTime}s</span>
                <span className="text-xs text-slate-500 uppercase tracking-wide">Avg Time/Q</span>
            </div>
        </div>
      </div>

      {/* Review Section */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-4">Detailed Review</h3>
        
        <div className="grid gap-6">
            {questions.map((question, qIndex) => {
                const userAnswer = userAnswers[qIndex];
                const isCorrect = userAnswer?.isCorrect;
                
                return (
                    <div key={qIndex} className={`rounded-2xl border p-6 transition-all ${isCorrect ? 'bg-slate-800/30 border-slate-800' : 'bg-red-900/10 border-red-900/30'}`}>
                        <div className="flex gap-4">
                            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                {qIndex + 1}
                            </div>
                            <div className="space-y-4 flex-1">
                                <h4 className="font-semibold text-lg text-slate-200">{question.question}</h4>
                                
                                <div className="space-y-2">
                                    {question.options.map((option, oIndex) => {
                                        const isSelected = userAnswer.selectedOptionIndex === oIndex;
                                        const isCorrectOption = question.correctAnswerIndex === oIndex;
                                        
                                        let style = "border-slate-800 bg-slate-900/50 text-slate-500 opacity-60";
                                        let icon = null;

                                        if (isCorrectOption) {
                                            style = "border-green-500/50 bg-green-500/10 text-green-300 font-medium";
                                            icon = <Check className="w-4 h-4" />;
                                        } else if (isSelected && !isCorrect) {
                                            style = "border-red-500/50 bg-red-500/10 text-red-300 font-medium";
                                            icon = <X className="w-4 h-4" />;
                                        }

                                        return (
                                            <div key={oIndex} className={`flex items-center justify-between p-3 rounded-lg border ${style} text-sm`}>
                                                <span>{option}</span>
                                                {icon}
                                            </div>
                                        );
                                    })}
                                </div>
                                
                                {!isCorrect && (
                                    <div className="mt-4 p-4 bg-slate-900 rounded-xl text-sm text-slate-400 border border-slate-800">
                                        <span className="text-indigo-400 font-semibold">Explanation: </span>
                                        {question.explanation}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex justify-center z-50">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-8 py-3 bg-white text-indigo-900 rounded-full font-bold hover:bg-slate-200 transition-colors shadow-lg"
        >
          <RefreshCcw className="w-5 h-5" />
          <span>Play Again</span>
        </button>
      </div>
    </div>
  );
};