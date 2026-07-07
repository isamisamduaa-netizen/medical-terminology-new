/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Award, 
  RotateCcw, 
  Play, 
  ArrowRight, 
  BookOpen, 
  Activity, 
  HelpCircle, 
  Info, 
  Sparkles, 
  Clock, 
  ShieldCheck,
  BookMarked,
  FileText,
  Bookmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { questions, Question } from './questions';

// Self-contained sound synthesis using browser Web Audio API
const playRewardSound = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(587.33, now); // D5
    osc1.frequency.exponentialRampToValueAtTime(1174.66, now + 0.15); // D6
    
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(783.99, now + 0.05); // G5
    osc2.frequency.exponentialRampToValueAtTime(1567.98, now + 0.2); // G6
    
    gainNode.gain.setValueAtTime(0.12, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc1.start(now);
    osc1.stop(now + 0.4);
    osc2.start(now + 0.05);
    osc2.stop(now + 0.4);
  } catch (e) {
    console.warn('Web Audio support issue', e);
  }
};

const playFailureSound = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(261.63, now); // C4
    osc.frequency.linearRampToValueAtTime(196.00, now + 0.3); // G3
    
    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.35);
  } catch (e) {
    console.warn('Web Audio support issue', e);
  }
};

interface Particle {
  id: number;
  text: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
}

export default function App() {
  const [screen, setScreen] = useState<'welcome' | 'quiz' | 'results'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(() => {
    return Number(localStorage.getItem('medical_terms_high_score') || '0');
  });
  
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(new Array(50).fill(null));
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdCounter = useRef<number>(0);

  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect'>('all');

  useEffect(() => {
    if (screen === 'quiz') {
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [screen]);

  const currentQuestion: Question = useMemo(() => {
    return questions[currentQuestionIndex];
  }, [currentQuestionIndex]);

  // Handle Answer Celebrations or Motivations
  const triggerCelebration = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      playRewardSound();
      const newParticles: Particle[] = [];
      for (let i = 0; i < 12; i++) {
        const id = particleIdCounter.current++;
        newParticles.push({
          id,
          text: "شتت ✌️",
          x: 15 + Math.random() * 70,
          y: 20 + Math.random() * 50,
          rotation: (Math.random() - 0.5) * 50,
          scale: 0.9 + Math.random() * 0.9,
          color: "text-blue-400"
        });
      }
      setParticles(newParticles);
    } else {
      playFailureSound();
      const newParticles: Particle[] = [];
      for (let i = 0; i < 8; i++) {
        const id = particleIdCounter.current++;
        newParticles.push({
          id,
          text: "لي خير 🤍",
          x: 20 + Math.random() * 60,
          y: 25 + Math.random() * 45,
          rotation: (Math.random() - 0.5) * 30,
          scale: 0.8 + Math.random() * 0.6,
          color: "text-slate-300"
        });
      }
      setParticles(newParticles);
    }

    setTimeout(() => {
      setParticles([]);
    }, 2400);
  }, []);

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentQuestionIndex] = optionIndex;
    setUserAnswers(updatedAnswers);

    const correct = optionIndex === currentQuestion.correctAnswer;
    if (correct) {
      setScore((prev) => prev + 1);
    }
    triggerCelebration(correct);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setScreen('results');
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem('medical_terms_high_score', score.toString());
      }
    }
  };

  const startQuiz = () => {
    setScreen('quiz');
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setUserAnswers(new Array(50).fill(null));
    setElapsedSeconds(0);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredQuestions = useMemo(() => {
    return questions.map((q, idx) => ({
      ...q,
      userAnswerIndex: userAnswers[idx],
      isCorrect: userAnswers[idx] === q.correctAnswer
    })).filter(q => {
      if (reviewFilter === 'all') return true;
      if (reviewFilter === 'correct') return q.isCorrect;
      if (reviewFilter === 'incorrect') return !q.isCorrect;
      return true;
    });
  }, [userAnswers, reviewFilter]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col relative overflow-hidden antialiased">
      
      {/* Pure White Background - No background grid/light overlays as requested */}

      {/* Main Container */}
      <div className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8 flex flex-col justify-center z-10">
        
        {/* Header (Hidden or kept very minimal in Welcome screen) */}
        {screen !== 'welcome' && (
          <header className="text-center mb-6 flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-xs uppercase tracking-wider mb-2"
              id="app-badge"
            >
              <Activity className="w-3.5 h-3.5 animate-pulse text-blue-500" />
              Medical Terms
            </motion.div>
          </header>
        )}

        {/* Dynamic Screens */}
        <main className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {/* SCREEN 1: WELCOME (SIMPLE - ONLY TITLE AND START BUTTON) */}
            {screen === 'welcome' && (
              <motion.div
                key="welcome-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center text-center py-16 px-4"
                id="welcome-card"
              >
                {/* Blue Title as requested */}
                <h1 
                  className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-blue-600 tracking-tight mb-8 font-sans"
                  id="welcome-title"
                >
                  مصطلحات طبية
                </h1>
                
                {/* Start Exam Button directly below the title */}
                <button
                  onClick={startQuiz}
                  className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-blue-600 text-white text-lg font-extrabold hover:bg-blue-500 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-100 hover:shadow-xl hover:shadow-blue-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  id="start-button"
                >
                  <Play className="w-5 h-5 fill-current text-white" />
                  إبدأ الامتحان
                </button>
              </motion.div>
            )}

            {/* SCREEN 2: ACTIVE QUIZ */}
            {screen === 'quiz' && (
              <motion.div
                key="quiz-screen"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white border border-blue-100 rounded-3xl p-5 sm:p-7 md:p-8 shadow-xl shadow-blue-100/40 relative"
                id="quiz-card"
              >
                {/* Floating Particle Celebration/Failure Container */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
                  <AnimatePresence>
                    {particles.map((p) => (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, scale: 0.3, y: 120 }}
                        animate={{ 
                          opacity: [0, 1, 1, 0], 
                          scale: [p.scale * 0.6, p.scale, p.scale, p.scale * 1.3], 
                          x: `${p.x}%`, 
                          y: `${p.y - 20}%`,
                          rotate: p.rotation 
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2.0, ease: "easeOut" }}
                        className={`absolute font-extrabold text-3xl sm:text-4xl md:text-5xl select-none font-sans ${p.color} drop-shadow-sm`}
                      >
                        {p.text}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Score & Timer Header Bar (Blue / Light Theme) */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-blue-50 text-blue-600 font-mono text-xs sm:text-sm">
                  <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-xl">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>الزمن المنقضي:</span>
                    <span className="text-blue-700 font-bold font-mono">{formatTime(elapsedSeconds)}</span>
                  </div>

                  <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-xl">
                    <Award className="w-4 h-4 text-blue-500" />
                    <span>الدرجة:</span>
                    <span className="text-blue-700 font-bold font-mono">{score} / 50</span>
                  </div>
                </div>

                {/* Progress Bar with Blue styling */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2 font-mono text-xs text-blue-600 font-semibold">
                    <span>السؤال {currentQuestionIndex + 1} من 50</span>
                    <span className="text-blue-600 font-bold">{Math.round(((currentQuestionIndex + 1) / 50) * 100)}%</span>
                  </div>
                  
                  {/* Custom Progress Bar */}
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/60 p-0.5">
                    <motion.div 
                      className="h-full bg-blue-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestionIndex + 1) / 50) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Micro-dot Indicator */}
                  <div className="flex gap-0.5 mt-2 overflow-x-auto pb-1 invisible sm:visible">
                    {Array.from({ length: 50 }).map((_, idx) => (
                      <div 
                        key={idx}
                        className={`h-1.5 flex-1 min-w-[4px] rounded-full transition-all duration-200 ${
                          idx === currentQuestionIndex 
                            ? 'bg-blue-600 scale-y-125 shadow-[0_0_8px_rgba(37,99,235,0.4)]' 
                            : idx < currentQuestionIndex 
                              ? userAnswers[idx] === questions[idx].correctAnswer 
                                ? 'bg-blue-400' 
                                : 'bg-rose-400'
                              : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Question & Options Area with Blue Typography */}
                <div className="space-y-6" id="question-area">
                  <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100/60">
                    <div className="flex gap-2 mb-2 items-start">
                      <span className="bg-blue-600 text-white text-xs font-bold font-mono px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                        Q-{currentQuestionIndex + 1}
                      </span>
                      <span className="text-blue-600 font-mono text-xs font-semibold uppercase tracking-wider self-center">
                        تحليل المصطلحات الطبية
                      </span>
                    </div>
                    {/* Blue Color for Question Text */}
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-900 tracking-tight leading-relaxed">
                      {currentQuestion.question}
                    </h3>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 gap-3.5" id="options-container">
                    {currentQuestion.options.map((option, idx) => {
                      let optionStyle = "bg-white border-slate-200 text-slate-700 hover:bg-blue-50/30 hover:border-blue-300";
                      let iconElement = null;

                      if (isAnswered) {
                        if (idx === currentQuestion.correctAnswer) {
                          optionStyle = "bg-blue-50 border-blue-500 text-blue-900 font-semibold shadow-md shadow-blue-50";
                          iconElement = <CheckCircle className="w-5 h-5 text-blue-600 shrink-0" />;
                        } else if (idx === selectedOption) {
                          optionStyle = "bg-rose-50 border-rose-500 text-rose-900";
                          iconElement = <XCircle className="w-5 h-5 text-rose-500 shrink-0" />;
                        } else {
                          optionStyle = "bg-white border-slate-100 text-slate-400 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleOptionClick(idx)}
                          disabled={isAnswered}
                          className={`w-full p-4 rounded-xl border text-left font-sans text-sm sm:text-base transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer relative group ${optionStyle}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                              isAnswered 
                                ? idx === currentQuestion.correctAnswer
                                  ? 'bg-blue-600 border-blue-500 text-white'
                                  : idx === selectedOption
                                    ? 'bg-rose-600 border-rose-500 text-white'
                                    : 'bg-slate-100 border-slate-200 text-slate-400'
                                : 'bg-slate-50 border-slate-200 text-slate-500 group-hover:bg-blue-100 group-hover:border-blue-400 group-hover:text-blue-700'
                            }`}>
                              {['A', 'B', 'C', 'D'][idx]}
                            </span>
                            <span className="font-semibold leading-snug">{option}</span>
                          </div>
                          {iconElement}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Correct Answer ("شتت ✌️") and Wrong Answer ("لي خير 🤍") Card Alert Overlays */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ scale: 0.3, opacity: 0, y: -20 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border-2 px-8 py-5 rounded-3xl shadow-2xl text-center z-30 flex flex-col items-center gap-2 pointer-events-none min-w-[220px] border-blue-500 shadow-blue-100"
                    >
                      {selectedOption === currentQuestion.correctAnswer ? (
                        <>
                          <motion.span 
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="text-4xl font-extrabold text-blue-600 font-sans tracking-widest drop-shadow-sm"
                          >
                            شتت ✌️
                          </motion.span>
                          <span className="text-blue-500 font-mono text-xs font-bold uppercase tracking-wider">إجابة صحيحة</span>
                        </>
                      ) : (
                        <>
                          <motion.span 
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 1.2 }}
                            className="text-3xl font-extrabold text-slate-700 font-sans tracking-wide"
                          >
                            لي خير 🤍
                          </motion.span>
                          <span className="text-rose-500 font-mono text-xs font-bold uppercase tracking-wider">إجابة خاطئة</span>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Explanation Box (Blue styling) */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100 text-xs sm:text-sm text-blue-800 space-y-2 leading-relaxed"
                      id="explanation-box"
                    >
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-blue-700 uppercase tracking-wider">
                        <Info className="w-4 h-4 text-blue-600" />
                        التحليل المعجمي الطبي
                      </div>
                      <p>{currentQuestion.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer Controls */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="text-xs text-slate-400 font-mono">
                    مصطلحات طبية • Medical Terms App
                  </div>

                  {isAnswered && (
                    <motion.button
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      onClick={handleNext}
                      className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-all duration-200 flex items-center gap-2 shadow-md shadow-blue-100 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                      id="next-button"
                    >
                      {currentQuestionIndex < questions.length - 1 ? "السؤال التالي" : "عرض النتائج"}
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )}

            {/* SCREEN 3: RESULTS & FULL EXAM REVIEW */}
            {screen === 'results' && (
              <motion.div
                key="results-screen"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                className="space-y-6"
                id="results-container"
              >
                {/* Result Overview Card */}
                <div className="bg-slate-900/90 border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500" />

                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-blue-950 border border-blue-500/30 flex items-center justify-center mx-auto text-blue-400">
                      <Award className="w-8 h-8" />
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-sans">
                        Assessment Completed
                      </h2>
                      <p className="text-sm text-blue-500 font-mono">
                        COMPLETED IN {formatTime(elapsedSeconds)}
                      </p>
                    </div>

                    {/* Big Score Display */}
                    <div className="py-4">
                      <div className="inline-block bg-slate-950/80 border border-blue-500/20 px-8 py-5 rounded-2xl">
                        <div className="text-sm font-mono text-blue-500 uppercase tracking-widest mb-1">Your Total Score</div>
                        <div className="text-5xl sm:text-6xl font-extrabold font-mono text-blue-400">
                          {score} <span className="text-2xl text-blue-600 font-semibold">/ 50</span>
                        </div>
                        <div className="text-xs font-mono text-blue-400 font-bold mt-1.5">
                          ACCURACY: {Math.round((score / 50) * 100)}%
                        </div>
                      </div>
                    </div>

                    {/* Sudanese / Arabic feedback praises with premium blue layout */}
                    <div className="max-w-md mx-auto p-4 rounded-xl bg-blue-950/20 border border-blue-900/50 text-center">
                      {score >= 45 ? (
                        <>
                          <p className="text-blue-300 font-bold text-lg mb-1">ما شاء الله! شتت الامتحان تشتيت! ✌️🔥</p>
                          <p className="text-xs text-blue-500">You have achieved a perfect clinical grasp of medical word structure and descriptors.</p>
                        </>
                      ) : score >= 35 ? (
                        <>
                          <p className="text-blue-300 font-bold text-base mb-1">ممتاز جداً! شتت الأسئلة ببراعة ✌️</p>
                          <p className="text-xs text-blue-500">Excellent performance! You possess highly solid foundational knowledge for clinical practice.</p>
                        </>
                      ) : score >= 25 ? (
                        <>
                          <p className="text-blue-400 font-bold text-base mb-1">أداء جيد! خطوة ممتازة نحو الإتقان 👍</p>
                          <p className="text-xs text-blue-500">Good attempt! Review the missed roots below to build your confidence.</p>
                        </>
                      ) : (
                        <>
                          <p className="text-blue-500 font-bold text-base mb-1">لي خير 🤍 محاولة جيدة لتعلم المصطلحات!</p>
                          <p className="text-xs text-blue-600">Repetition is the secret to mastering medicine. Go through the list below and try again!</p>
                        </>
                      )}
                    </div>

                    {/* Retry Button */}
                    <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                      <button
                        onClick={startQuiz}
                        className="px-6 py-3.5 rounded-xl bg-blue-500 text-slate-950 font-bold hover:bg-blue-400 transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.4)] transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                        id="retry-button"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Retry Exam (إعادة المحاولة)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Full Question Review list */}
                <div className="bg-slate-900/90 border border-blue-500/20 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-md space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-blue-950">
                    <div className="flex items-center gap-2.5">
                      <BookMarked className="w-5.5 h-5.5 text-blue-400" />
                      <div>
                        <h3 className="text-lg font-bold text-blue-300">Detailed Exam Review</h3>
                        <p className="text-xs text-blue-600 font-mono">Study every definition, suffix and root combination</p>
                      </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex bg-slate-950 p-1 rounded-lg border border-blue-950 text-xs font-mono">
                      <button 
                        onClick={() => setReviewFilter('all')}
                        className={`px-3 py-1.5 rounded-md transition-colors font-bold cursor-pointer ${reviewFilter === 'all' ? 'bg-blue-500 text-slate-950' : 'text-blue-500'}`}
                      >
                        All (50)
                      </button>
                      <button 
                        onClick={() => setReviewFilter('correct')}
                        className={`px-3 py-1.5 rounded-md transition-colors font-bold cursor-pointer ${reviewFilter === 'correct' ? 'bg-blue-900 text-blue-200' : 'text-blue-600'}`}
                      >
                        Correct ({score})
                      </button>
                      <button 
                        onClick={() => setReviewFilter('incorrect')}
                        className={`px-3 py-1.5 rounded-md transition-colors font-bold cursor-pointer ${reviewFilter === 'incorrect' ? 'bg-rose-950 text-rose-300' : 'text-blue-600'}`}
                      >
                        Incorrect ({50 - score})
                      </button>
                    </div>
                  </div>

                  {/* Review questions list */}
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2" id="review-list">
                    {filteredQuestions.length === 0 ? (
                      <div className="text-center py-10 text-blue-600 font-mono text-sm">
                        No questions found under this filter.
                      </div>
                    ) : (
                      filteredQuestions.map((q) => (
                        <div 
                          key={q.id}
                          className={`p-4 rounded-2xl border text-sm space-y-3 transition-colors ${
                            q.isCorrect 
                              ? 'bg-blue-950/10 border-blue-500/25' 
                              : 'bg-rose-950/5 border-rose-950/60'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-3">
                            <div className="flex items-start gap-2.5">
                              <span className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                                q.isCorrect 
                                  ? 'bg-blue-500 border-blue-400 text-slate-950' 
                                  : 'bg-rose-600 border-rose-500 text-white'
                              }`}>
                                {q.id}
                              </span>
                              <h4 className="font-bold text-blue-300 leading-relaxed text-sm sm:text-base">
                                {q.question}
                              </h4>
                            </div>

                            <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded uppercase border shrink-0 ${
                              q.isCorrect 
                                ? 'bg-blue-950/80 text-blue-400 border-blue-500/30' 
                                : 'bg-rose-950/80 text-rose-400 border-rose-900/50'
                            }`}>
                              {q.isCorrect ? "Correct" : "Incorrect"}
                            </span>
                          </div>

                          {/* Options Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-8.5 font-mono text-xs">
                            {q.options.map((opt, optIdx) => {
                              const isUsersChoice = optIdx === q.userAnswerIndex;
                              const isCorrectAnswer = optIdx === q.correctAnswer;
                              
                              let style = "bg-slate-950/20 border-slate-950 text-blue-500 opacity-70";
                              if (isCorrectAnswer) {
                                style = "bg-blue-950/40 border-blue-800 text-blue-300 font-bold";
                              } else if (isUsersChoice) {
                                style = "bg-rose-950/30 border-rose-900/60 text-rose-400 font-bold";
                              }

                              return (
                                <div key={optIdx} className={`p-2.5 rounded-lg border flex items-center gap-2 ${style}`}>
                                  <span className={`w-4 h-4 rounded text-[9px] flex items-center justify-center shrink-0 border ${
                                    isCorrectAnswer 
                                      ? 'bg-blue-500 border-blue-400 text-slate-950 font-bold' 
                                      : 'bg-slate-900 border-slate-800 text-blue-600'
                                  }`}>
                                    {['A', 'B', 'C', 'D'][optIdx]}
                                  </span>
                                  <span className="truncate">{opt}</span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Explanations */}
                          <div className="pl-8.5 text-xs text-blue-500 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-blue-950/50">
                            <strong className="text-blue-400">Word Analysis: </strong>
                            {q.explanation}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="text-center py-6 mt-8 border-t border-blue-950 text-xs font-mono text-blue-600 tracking-wider">
          <p>© 2026 Medical Terminology Assessment • Department of Medical Education</p>
          <p className="text-[10px] mt-1 text-blue-700">Created with clinical high-yield directives • https://Medical Terms</p>
        </footer>

      </div>
    </div>
  );
}
