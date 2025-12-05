import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { QuizQuestion, UserAnswer } from '../types';

interface QuizGameProps {
  questions: QuizQuestion[];
  onComplete: (answers: UserAnswer[]) => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [startTime, setStartTime] = useState(Date.now());

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    // Reset timer when question changes
    setStartTime(Date.now());
  }, [currentQuestionIndex]);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);

    const timeTaken = (Date.now() - startTime) / 1000;
    const isCorrect = index === currentQuestion.correctAnswerIndex;

    const newAnswer: UserAnswer = {
      questionIndex: currentQuestionIndex,
      selectedOptionIndex: index,
      isCorrect,
      timeTaken,
    };

    setUserAnswers([...userAnswers, newAnswer]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(userAnswers);
    }
  };

  const progress = ((currentQuestionIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto p-4 md:p-6 animate-fade-in pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm font-semibold text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
          Question {currentQuestionIndex + 1} / {questions.length}
        </span>
        <div className="flex items-center gap-2">
           {/* Simple Timer Visual (optional, purely aesthetic here) */}
           <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
           <span className="text-xs text-green-500 font-mono">LIVE</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-800 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="space-y-8">
        <h2 className="text-2xl md:text-3xl font-bold leading-tight text-white">
          {currentQuestion.question}
        </h2>

        <div className="grid gap-4">
          {currentQuestion.options.map((option, index) => {
            let buttonStyle = "bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-750 hover:border-slate-600";
            let icon = <div className="w-6 h-6 rounded-full border-2 border-slate-600 flex items-center justify-center text-xs text-slate-400">{String.fromCharCode(65 + index)}</div>;

            if (isAnswered) {
              if (index === currentQuestion.correctAnswerIndex) {
                // Correct Answer
                buttonStyle = "bg-green-500/20 border-green-500 text-green-100 shadow-[0_0_15px_rgba(34,197,94,0.3)]";
                icon = <CheckCircle2 className="w-6 h-6 text-green-400" />;
              } else if (index === selectedOption) {
                // Wrong Selection
                buttonStyle = "bg-red-500/20 border-red-500 text-red-100";
                icon = <XCircle className="w-6 h-6 text-red-400" />;
              } else {
                // Unselected options
                buttonStyle = "opacity-50 bg-slate-800/30 border-slate-800 text-slate-500";
              }
            } else if (selectedOption === index) {
                // Selected (before result, technically immediate but for animation)
                 buttonStyle = "bg-indigo-600 border-indigo-500 text-white";
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(index)}
                disabled={isAnswered}
                className={`
                  relative group flex items-center gap-4 w-full p-4 md:p-5 rounded-2xl border-2 text-left transition-all duration-200 
                  ${buttonStyle}
                `}
              >
                <div className="flex-shrink-0">
                  {icon}
                </div>
                <span className="text-lg font-medium">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback / Explanation Section */}
        {isAnswered && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 shadow-xl backdrop-blur-md">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-indigo-500/20 rounded-lg shrink-0">
                  <HelpCircle className="w-6 h-6 text-indigo-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-white text-lg">
                    {selectedOption === currentQuestion.correctAnswerIndex ? 'Correct!' : 'Not quite right...'}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900 via-slate-900/95 to-transparent z-50 flex justify-center">
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className={`
            flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 transform
            ${isAnswered 
              ? 'bg-white text-indigo-900 hover:scale-105 translate-y-0 opacity-100 cursor-pointer' 
              : 'translate-y-20 opacity-0 cursor-default pointer-events-none'
            }
          `}
        >
          <span>{currentQuestionIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};