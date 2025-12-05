import React, { useState } from 'react';
import { generateQuizQuestions } from './services/quizService';
import { QuizConfig, QuizQuestion, GameState, UserAnswer } from './types';
import { StartScreen } from './components/StartScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { QuizGame } from './components/QuizGame';
import { ResultsScreen } from './components/ResultsScreen';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [error, setError] = useState<string | null>(null);

  const startGame = async (newConfig: QuizConfig) => {
    setConfig(newConfig);
    setGameState(GameState.LOADING);
    setError(null);

    try {
      const generatedQuestions = await generateQuizQuestions(newConfig);
      setQuestions(generatedQuestions);
      setGameState(GameState.PLAYING);
    } catch (err) {
      console.error(err);
      setError("Failed to generate quiz. Please check your connection or try a different topic.");
      setGameState(GameState.ERROR);
    }
  };

  const handleQuizComplete = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setGameState(GameState.RESULTS);
  };

  const restartGame = () => {
    setGameState(GameState.MENU);
    setQuestions([]);
    setUserAnswers([]);
    setConfig(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px]"></div>
        <div className="absolute bottom-[5%] left-[20%] w-[30%] h-[30%] rounded-full bg-blue-900/10 blur-[100px]"></div>
      </div>

      <main className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation Bar (Simple) */}
        <nav className="w-full p-6 flex justify-center">
            {gameState !== GameState.MENU && (
                <button 
                  onClick={restartGame} 
                  className="text-xs font-bold tracking-widest text-slate-500 hover:text-white uppercase transition-colors"
                >
                    GenAI Quiz Master
                </button>
            )}
        </nav>

        <div className="flex-1 flex flex-col">
            {gameState === GameState.MENU && (
            <StartScreen onStart={startGame} />
            )}

            {gameState === GameState.LOADING && config && (
            <LoadingScreen topic={config.topic} />
            )}

            {gameState === GameState.PLAYING && (
            <QuizGame 
                questions={questions} 
                onComplete={handleQuizComplete} 
            />
            )}

            {gameState === GameState.RESULTS && (
            <ResultsScreen 
                questions={questions} 
                userAnswers={userAnswers} 
                onRestart={restartGame} 
            />
            )}

            {gameState === GameState.ERROR && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                    <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Oops! Something went wrong</h2>
                <p className="text-slate-400 mb-8 max-w-md">{error}</p>
                <button 
                onClick={restartGame}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors font-medium border border-slate-700"
                >
                Try Again
                </button>
            </div>
            )}
        </div>
      </main>
    </div>
  );
}