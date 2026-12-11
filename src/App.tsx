import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  Book, 
  FileText, 
  Cpu,
  ArrowRight,
  GraduationCap,
  Trophy,
  XCircle,
  CheckCircle2,
  RefreshCcw,
  Clock,
  MoreVertical,
  X,
  Layers,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UNITS, Word, Question } from "./types";
import { Input } from "@/components/ui/input";

import { FINAL_QUESTIONS, FINAL_TF_QUESTIONS } from "./data/finalQuestions";
import { AHK_Y1_T1_QUESTIONS, AHK_Y1_T2_QUESTIONS, AHK_Y2_T1_QUESTIONS } from "./data/ahkQuestions";
import { HardhatIcon } from "./components/HardhatIcon";

type View = "units" | "lessons" | "lesson-selection" | "content" | "testing" | "results" | "final-bank" | "final-testing" | "ahk" | "ahk-selection";

export default function App() {
  const [view, setView] = useState<View>("units");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
  const [multiSelectedLessons, setMultiSelectedLessons] = useState<number[]>([]);
  const [multiSelectedAhk, setMultiSelectedAhk] = useState<number[]>([]);
  
  // Testing state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [testResults, setTestResults] = useState<{ question: Question, userAns: string, isCorrect: boolean }[]>([]);
  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [testType, setTestType] = useState<"normal" | "final" | "final-tf" | "multi" | "ahk-y1-t1" | "ahk-y1-t2" | "ahk-y2-t1" | "ahk-multi">("normal");

  // Final Bank state
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [incorrectQuestions, setIncorrectQuestions] = useState<Question[]>([]);
  const [isRetestMode, setIsRetestMode] = useState(false);

  // Timer state
  const [testTime, setTestTime] = useState(0);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    stopTimer();
    setTestTime(0);
    timerIntervalRef.current = setInterval(() => {
      setTestTime(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const selectedUnit = useMemo(() => UNITS.find(u => u.id === selectedUnitId), [selectedUnitId]);
  const selectedLesson = useMemo(() => selectedUnit?.lessons.find((_, i) => i + 1 === selectedLessonId), [selectedUnit, selectedLessonId]);

  const handleUnitClick = (unit: number) => {
    setSelectedUnitId(unit);
    setView("lessons");
  };

  const handleLessonClick = (lesson: number) => {
    setSelectedLessonId(lesson);
    setView("content");
  };

  const startTest = () => {
    if (!selectedLesson || selectedLesson.questions.length === 0) return;
    setTestQuestions([...selectedLesson.questions].sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    setTestResults([]);
    setTestType("normal");
    startTimer();
    setView("testing");
  };

  const startMultiLessonTest = () => {
    if (!selectedUnit || multiSelectedLessons.length === 0) return;
    
    const allQuestions: Question[] = [];
    multiSelectedLessons.forEach(lessonIdx => {
      const lesson = selectedUnit.lessons[lessonIdx - 1]; // 0-indexed
      if (lesson && lesson.questions) {
        allQuestions.push(...lesson.questions);
      }
    });

    if (allQuestions.length === 0) return;

    setTestQuestions(allQuestions.sort(() => Math.random() - 0.5));
    setCurrentQuestionIndex(0);
    setTestResults([]);
    setTestType("multi");
    startTimer();
    setView("testing");
  };

  const handleAnswerSubmit = (selectedOption: string) => {
    const current = testQuestions[currentQuestionIndex];
    
    const isCorrect = selectedOption === current.answer;

    if (view === "final-testing") {
      setSelectedAnswer(selectedOption);
      setIsAnswerCorrect(isCorrect);
      setShowFeedback(true);
      
      if (!isCorrect) {
        if (!incorrectQuestions.some(q => q.question === current.question)) {
          setIncorrectQuestions(prev => [...prev, current]);
        }
      }

      // We wait for user to click "Next" in final-testing
      return;
    }

    const result = {
      question: current,
      userAns: selectedOption,
      isCorrect,
    };

    setTestResults([...testResults, result]);
    
    if (currentQuestionIndex < testQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      stopTimer();
      setView("results");
    }
  };

  const startMultiAhkTest = () => {
    if (multiSelectedAhk.length === 0) return;
    let combined: Question[] = [];
    if (multiSelectedAhk.includes(1)) combined = [...combined, ...AHK_Y1_T1_QUESTIONS];
    if (multiSelectedAhk.includes(2)) combined = [...combined, ...AHK_Y1_T2_QUESTIONS];
    if (multiSelectedAhk.includes(3)) combined = [...combined, ...AHK_Y2_T1_QUESTIONS];

    startFinalTest(combined, false, "ahk-multi");
  };

  const goBack = () => {
    if (view === "results") {
      if (testType.startsWith("ahk")) setView("ahk");
      else if (isRetestMode) setView("results");
      else setView("content");
    }
    else if (view === "testing") setView("content");
    else if (view === "final-testing") {
      if (testType.startsWith("ahk")) setView("ahk");
      else setView("final-bank");
    }
    else if (view === "final-bank") setView("units");
    else if (view === "content") setView("lessons");
    else if (view === "lesson-selection") setView("lessons");
    else if (view === "lessons") setView("units");
    else if (view === "ahk-selection") setView("ahk");
    else if (view === "ahk") setView("units");
  };

  const startFinalTest = (questionsSource: Question[] = FINAL_QUESTIONS, isRetest = false, type: "final" | "final-tf" | "ahk-y1-t1" | "ahk-y1-t2" | "ahk-y2-t1" | "ahk-multi" = "final") => {
    const questions = [...questionsSource]; // No shuffle as per user request
    setTestQuestions(questions);
    setCurrentQuestionIndex(0);
    setTestResults([]);
    setIncorrectQuestions(isRetest ? [] : []); 
    if (!isRetest) setIncorrectQuestions([]);
    setIsRetestMode(isRetest);
    setTestType(type);
    setShowFeedback(false);
    setSelectedAnswer(null);
    startTimer();
    setView("final-testing");
  };

  const nextFinalQuestion = () => {
    const current = testQuestions[currentQuestionIndex];
    const result = {
      question: current,
      userAns: selectedAnswer || "",
      isCorrect: isAnswerCorrect || false,
    };
    
    const newResults = [...testResults, result];
    setTestResults(newResults);
    
    setShowFeedback(false);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);

    if (currentQuestionIndex < testQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      stopTimer();
      setView("results");
    }
  };

  return (
    <div className="dark min-h-screen bg-slate-900 text-slate-400 font-sans p-4 sm:p-8 relative overflow-x-hidden">
      {/* Side Drawer Navigation */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85vw] sm:w-[50vw] max-w-sm bg-slate-900 border-r border-slate-800 p-6 z-50 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <h2 className="text-base font-black tracking-tighter uppercase italic text-sky-400">Portal Menu</h2>
                    <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Navigation</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsDrawerOpen(false)}
                    className="text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl h-9 w-9"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setView("units");
                      setSelectedUnitId(null);
                      setSelectedLessonId(null);
                      setIsDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-left transition-all ${
                      view !== "ahk" && view !== "ahk-selection"
                        ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20"
                        : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${view !== "ahk" && view !== "ahk-selection" ? "bg-slate-950/15 text-slate-950" : "bg-slate-700/50 text-sky-400"}`}>
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-base font-black uppercase tracking-tight">Question Banks</p>
                      <p className={`text-xs ${view !== "ahk" && view !== "ahk-selection" ? "text-slate-900/80 font-semibold" : "text-slate-500 font-medium"}`}>12 Units & Final Bank</p>
                    </div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setView("ahk");
                      setIsDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-left transition-all ${
                      view === "ahk" || view === "ahk-selection"
                        ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20"
                        : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                    }`}
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden shadow-inner ${view === "ahk" || view === "ahk-selection" ? "bg-slate-950/20 text-slate-950" : "bg-slate-700/50 text-sky-400"}`}>
                      <HardhatIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-base font-black uppercase tracking-tight">AHK</p>
                      <p className={`text-xs ${view === "ahk" ? "text-slate-900/80 font-semibold" : "text-slate-500 font-medium"}`}>Specialized Modules</p>
                    </div>
                  </motion.button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800 text-slate-600 text-[10px] font-bold uppercase tracking-widest text-center">
                <span>Technical Specialization © 2026</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header className="max-w-4xl mx-auto mb-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsDrawerOpen(true)}
            className="text-sky-400 hover:text-sky-300 hover:bg-sky-500/10 rounded-xl w-10 h-10 flex items-center justify-center shrink-0 border border-sky-500/20"
            title="Open Menu"
          >
            <MoreVertical className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic text-sky-400">Technical specialization</h1>
            <p className="text-[11px] sm:text-xs text-sky-400/80 font-bold tracking-widest uppercase">EMPOWER YOUR TECHNICAL SKILLS</p>
          </div>
        </div>
        
        {view !== "units" && (
          <Button 
            variant="ghost" 
            onClick={goBack}
            className="text-sky-400 hover:text-sky-300 hover:bg-sky-500/10 gap-2 font-bold uppercase tracking-wider text-xs"
          >
            <ChevronLeft className="w-4 h-4 text-sky-400" />
            Back
          </Button>
        )}
      </header>

      <main className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {view === "units" && (
            <motion.div
              key="units"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((unit) => (
                <motion.button
                  key={unit}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleUnitClick(unit)}
                  className="aspect-square bg-sky-500 rounded-2xl flex flex-col items-center justify-center p-6 shadow-xl shadow-sky-500/20 group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-slate-900 text-sm font-black uppercase tracking-tighter opacity-60">Unit</span>
                  <span className="text-slate-900 text-5xl sm:text-6xl font-black tracking-tighter">{unit}</span>
                  <ArrowRight className="absolute bottom-4 right-4 w-5 h-5 text-slate-900/40 group-hover:text-slate-900 transition-colors" />
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setView("final-bank")}
                className="aspect-square bg-emerald-500 rounded-2xl flex flex-col items-center justify-center p-4 sm:p-5 shadow-xl shadow-emerald-500/20 group relative overflow-hidden col-span-2 sm:col-span-1 text-center"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-slate-900 mb-1" />
                <span className="text-slate-900 text-xs sm:text-sm font-black uppercase tracking-tighter text-center leading-tight">Final Question Bank</span>
                <span className="text-slate-900/75 font-black text-[9px] sm:text-[10px] uppercase tracking-wider mt-1 text-center">
                  Includes Units 10, 11 & 12
                </span>
              </motion.button>
            </motion.div>
          )}

          {view === "lessons" && (
            <motion.div
              key="lessons"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter text-sky-400">Unit {selectedUnitId}</h2>
                <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">Select your lesson to proceed</p>
                <div className="h-1 w-20 bg-sky-500 mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => i + 1).map((lesson) => (
                  <motion.button
                    key={lesson}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleLessonClick(lesson)}
                    className="aspect-square bg-sky-500 rounded-2xl flex flex-col items-center justify-center p-4 shadow-lg shadow-sky-500/10 group"
                  >
                    <span className="text-slate-900 text-xs font-black uppercase tracking-widest opacity-60">Lesson</span>
                    <span className="text-slate-900 text-4xl font-black tracking-tighter">{lesson}</span>
                  </motion.button>
                ))}
              </div>
              <div className="flex justify-center pt-8">
                <Button 
                  onClick={() => { setMultiSelectedLessons([]); setView("lesson-selection"); }}
                  className="bg-slate-800 text-sky-400 border border-sky-500/30 hover:bg-sky-500/10 font-black uppercase tracking-widest px-8 py-6 rounded-full"
                >
                  Exam on Multiple Lessons
                </Button>
              </div>
            </motion.div>
          )}

          {view === "content" && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <p className="text-sky-400 font-bold uppercase tracking-widest text-xs">Unit {selectedUnitId} • Lesson {selectedLessonId}</p>
                <h2 className="text-4xl font-black italic uppercase tracking-tighter text-slate-300">Choose <span className="text-sky-400">Activity</span></h2>
              </div>

              <div className="flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={startTest}
                  className="bg-sky-500 rounded-3xl p-10 flex flex-col items-center justify-center gap-6 shadow-2xl shadow-sky-500/20 group"
                >
                  <div className="bg-slate-950/10 p-6 rounded-full group-hover:bg-slate-950/20 transition-colors">
                    <FileText className="w-16 h-16 text-slate-900" />
                  </div>
                  <span className="text-slate-900 text-3xl font-black uppercase tracking-tighter text-center leading-none">Questions Bank</span>
                </motion.button>
              </div>
            </motion.div>
          )}

          {view === "lesson-selection" && (
            <motion.div
              key="lesson-selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter text-slate-300">Select <span className="text-sky-400">Lessons</span></h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Array.from({ length: 8 }, (_, i) => i + 1).map((lesson) => {
                  const isSelected = multiSelectedLessons.includes(lesson);
                  return (
                    <motion.button
                      key={lesson}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setMultiSelectedLessons(prev => 
                          isSelected ? prev.filter(l => l !== lesson) : [...prev, lesson]
                        );
                      }}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-4 border-2 transition-all ${
                        isSelected 
                          ? "bg-sky-500 border-sky-300 shadow-xl shadow-sky-500/20" 
                          : "bg-slate-800 border-slate-700 hover:border-sky-500"
                      }`}
                    >
                      <span className={`text-xs font-black uppercase tracking-widest ${isSelected ? "text-slate-900" : "text-slate-500"}`}>Lesson</span>
                      <span className={`text-4xl font-black tracking-tighter ${isSelected ? "text-slate-900" : "text-slate-300"}`}>{lesson}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex justify-center pt-8">
                <Button 
                  onClick={startMultiLessonTest}
                  disabled={multiSelectedLessons.length === 0}
                  className="bg-sky-500 text-slate-950 font-black uppercase tracking-widest px-10 py-6 rounded-full hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Start Exam ({multiSelectedLessons.length} Lessons)
                </Button>
              </div>
            </motion.div>
          )}

          {view === "final-bank" && (
            <motion.div
              key="final-bank"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter text-emerald-400">Final <span className="text-slate-300">Bank</span></h2>
                <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">Includes Units 10, 11 & 12 • Complete Exam Preparation</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <motion.button
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => startFinalTest(FINAL_QUESTIONS, false, "final")}
                  className="bg-emerald-500 rounded-3xl p-8 flex flex-col items-center justify-center gap-6 shadow-2xl shadow-emerald-500/20 group w-full"
                >
                  <div className="bg-slate-950/10 p-6 rounded-full group-hover:bg-slate-950/20 transition-colors">
                    <FileText className="w-12 h-12 text-slate-900" />
                  </div>
                  <span className="text-slate-900 text-2xl font-black uppercase tracking-tighter text-center leading-none">MCQ Exam</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => startFinalTest(FINAL_TF_QUESTIONS, false, "final-tf")}
                  className="bg-sky-500 rounded-3xl p-8 flex flex-col items-center justify-center gap-6 shadow-2xl shadow-sky-500/20 group w-full"
                >
                  <div className="bg-slate-950/10 p-6 rounded-full group-hover:bg-slate-950/20 transition-colors">
                    <CheckCircle2 className="w-12 h-12 text-slate-900" />
                  </div>
                  <span className="text-slate-900 text-2xl font-black uppercase tracking-tighter text-center leading-none">True or False</span>
                </motion.button>
              </div>
            </motion.div>
          )}

          {view === "final-testing" && (
            <motion.div
              key="final-testing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto space-y-8"
            >
              <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-slate-500">
                <div className="flex items-center gap-4">
                  <span>Question {currentQuestionIndex + 1} / {testQuestions.length}</span>
                  <div className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(testTime)}</span>
                  </div>
                </div>
                <span className="text-emerald-400">Score: {testResults.filter(r => r.isCorrect).length}</span>
              </div>
              
              <div className="bg-slate-800 p-6 sm:p-8 rounded-3xl shadow-lg shadow-emerald-500/10 text-center space-y-6 min-h-[120px] flex items-center justify-center">
                <h3 className="text-slate-200 text-xl sm:text-2xl font-black tracking-tighter whitespace-normal break-words leading-snug">
                  {testQuestions[currentQuestionIndex].question}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {testQuestions[currentQuestionIndex].options?.map((option, index) => {
                  let buttonClass = "bg-slate-800 border-emerald-500/30 text-slate-300";
                  if (showFeedback) {
                    if (option === testQuestions[currentQuestionIndex].answer) {
                      buttonClass = "bg-emerald-500/20 border-emerald-500 text-emerald-400";
                    } else if (option === selectedAnswer) {
                      buttonClass = "bg-rose-500/20 border-rose-500 text-rose-400";
                    } else {
                      buttonClass = "bg-slate-800/50 border-slate-700 text-slate-600";
                    }
                  }

                  return (
                    <Button 
                      key={index}
                      onClick={() => !showFeedback && handleAnswerSubmit(option)}
                      disabled={showFeedback}
                      variant="outline"
                      className={`w-full flex justify-start items-center p-5 sm:p-6 text-left rounded-2xl h-auto min-h-[56px] transition-all font-bold text-base sm:text-lg border-2 whitespace-normal break-words text-wrap leading-relaxed ${buttonClass} ${!showFeedback && "hover:bg-emerald-500/10 hover:border-emerald-400"}`}
                    >
                      <span className="w-full text-left whitespace-normal break-words leading-relaxed">{option}</span>
                    </Button>
                  );
                })}
              </div>

              {showFeedback && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className={`p-4 rounded-2xl border-2 flex items-center gap-4 ${isAnswerCorrect ? "bg-emerald-500/10 border-emerald-500/30" : "bg-rose-500/10 border-rose-500/30"}`}>
                    {isAnswerCorrect ? (
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-8 h-8 text-rose-500 shrink-0" />
                    )}
                    <div>
                      <p className={`font-black uppercase tracking-widest text-xs ${isAnswerCorrect ? "text-emerald-500" : "text-rose-500"}`}>
                        {isAnswerCorrect ? "Excellent! Correct Answer" : "Incorrect Answer"}
                      </p>
                      {!isAnswerCorrect && (
                        <p className="text-slate-300 font-bold mt-1">
                          Correct: <span className="text-emerald-400">{testQuestions[currentQuestionIndex].answer}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <Button 
                    onClick={nextFinalQuestion}
                    className="w-full bg-emerald-500 text-slate-950 font-black uppercase tracking-widest h-14 rounded-2xl hover:bg-emerald-400"
                  >
                    {currentQuestionIndex < testQuestions.length - 1 ? "Next Question" : "See Results"}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {view === "testing" && (
            <motion.div
              key="testing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto space-y-8"
            >
              <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-slate-500">
                <div className="flex items-center gap-4">
                  <span>Question {currentQuestionIndex + 1} / {testQuestions.length}</span>
                  <div className="flex items-center gap-1 text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(testTime)}</span>
                  </div>
                </div>
                <span className="text-sky-400">Progress: {Math.round(((currentQuestionIndex) / testQuestions.length) * 100)}%</span>
              </div>
              
              <div className="bg-slate-800 p-6 sm:p-8 rounded-3xl shadow-lg shadow-sky-500/10 text-center space-y-6">
                <h3 className="text-slate-200 text-xl sm:text-2xl font-black tracking-tighter whitespace-normal break-words leading-snug">
                  {testQuestions[currentQuestionIndex].question}
                </h3>
              </div>

              <div className="space-y-4">
                {testQuestions[currentQuestionIndex].options?.map((option, index) => (
                    <Button 
                      key={index}
                      onClick={() => handleAnswerSubmit(option)}
                      variant="outline"
                      className="w-full flex justify-start items-center p-5 sm:p-6 text-left bg-slate-800 border-sky-500/30 text-slate-300 rounded-2xl h-auto min-h-[56px] hover:bg-sky-500/10 hover:border-sky-500 transition-all font-bold text-base sm:text-lg whitespace-normal break-words text-wrap leading-relaxed"
                    >
                      <span className="w-full text-left whitespace-normal break-words leading-relaxed">{option}</span>
                    </Button>
                ))}
              </div>
            </motion.div>
          )}

          {view === "results" && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="inline-block p-4 rounded-full bg-sky-500/10 border border-sky-500/30 mb-4">
                  <Trophy className="w-16 h-16 text-sky-400" />
                </div>
                <h2 className="text-5xl font-black uppercase italic text-sky-400">Test Results</h2>
                <div className="flex justify-center gap-8">
                  <div className="text-center">
                    <p className="text-emerald-500 text-4xl font-black">
                      {testResults.filter(r => r.isCorrect).length} <span className="text-slate-500 text-xl">/ {testQuestions.length}</span>
                    </p>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Correct Answers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sky-400 text-4xl font-black">
                      {Math.round((testResults.filter(r => r.isCorrect).length / testQuestions.length) * 100)}%
                    </p>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Percentage</p>
                  </div>
                  <div className="text-center">
                    <p className="text-amber-500 text-4xl font-black">
                       {formatTime(testTime)}
                    </p>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Time Taken</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-tighter text-slate-300">Review Mistakes</h3>
                <div className="grid grid-cols-1 gap-3">
                  {testResults.filter(r => !r.isCorrect).length === 0 ? (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl text-center">
                      <p className="text-emerald-500 font-bold">Perfect Score! No mistakes found.</p>
                    </div>
                  ) : (
                    <div className="max-h-[400px] overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                      {testResults.filter(r => !r.isCorrect).map((res, i) => (
                        <div key={i} className="bg-slate-800 border border-rose-500/20 p-5 rounded-2xl flex flex-col md:flex-row justify-between gap-4">
                          <div className="flex-1 space-y-1">
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Question</p>
                            <p className="text-sky-400 font-bold text-lg leading-tight">{res.question.question}</p>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                            <div className="text-left sm:text-center min-w-[120px]">
                              <p className="text-rose-500/60 text-[10px] font-bold uppercase">Your Answer</p>
                              <p className="text-rose-500 font-bold whitespace-normal break-words">{res.userAns || "(No Answer)"}</p>
                            </div>
                            <div className="text-left sm:text-right min-w-[120px]">
                              <p className="text-emerald-500/60 text-[10px] font-black uppercase tracking-widest">Correct Answer</p>
                              <p className="text-emerald-500 font-bold whitespace-normal break-words">{res.question.answer}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => {
                    if (testType === "ahk-y1-t1") {
                       startFinalTest(isRetestMode ? incorrectQuestions : AHK_Y1_T1_QUESTIONS, isRetestMode, "ahk-y1-t1");
                    } else if (testType === "ahk-y1-t2") {
                       startFinalTest(isRetestMode ? incorrectQuestions : AHK_Y1_T2_QUESTIONS, isRetestMode, "ahk-y1-t2");
                    } else if (testType === "ahk-y2-t1") {
                       startFinalTest(isRetestMode ? incorrectQuestions : AHK_Y2_T1_QUESTIONS, isRetestMode, "ahk-y2-t1");
                    } else if (testType === "ahk-multi") {
                       let baseQuestions: Question[] = [];
                       if (multiSelectedAhk.includes(1)) baseQuestions = [...baseQuestions, ...AHK_Y1_T1_QUESTIONS];
                       if (multiSelectedAhk.includes(2)) baseQuestions = [...baseQuestions, ...AHK_Y1_T2_QUESTIONS];
                       if (multiSelectedAhk.includes(3)) baseQuestions = [...baseQuestions, ...AHK_Y2_T1_QUESTIONS];
                       startFinalTest(isRetestMode ? incorrectQuestions : baseQuestions, isRetestMode, "ahk-multi");
                    } else if (testType === "final") {
                       startFinalTest(isRetestMode ? incorrectQuestions : FINAL_QUESTIONS, isRetestMode, "final");
                    } else if (testType === "final-tf") {
                       startFinalTest(isRetestMode ? incorrectQuestions : FINAL_TF_QUESTIONS, isRetestMode, "final-tf");
                    } else if (testType === "multi") {
                       startMultiLessonTest();
                    } else {
                       startTest();
                    }
                  }} 
                  className="flex-1 bg-sky-500 text-slate-950 font-black uppercase tracking-widest h-14 rounded-xl hover:bg-sky-400"
                >
                  <RefreshCcw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>

                {incorrectQuestions.length > 0 && (testType === "final" || testType === "final-tf" || testType.startsWith("ahk")) && !isRetestMode && (
                  <Button 
                    onClick={() => startFinalTest(incorrectQuestions, true, testType)}
                    className="flex-1 bg-rose-500 text-slate-950 font-black uppercase tracking-widest h-14 rounded-xl hover:bg-rose-400"
                  >
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Retest Mistakes ({incorrectQuestions.length})
                  </Button>
                )}

                <Button 
                  onClick={() => {
                    if (testType.startsWith("ahk")) {
                      setView("ahk");
                    } else {
                      setSelectedUnitId(null);
                      setSelectedLessonId(null);
                      setView("units");
                    }
                  }} 
                  variant="outline" 
                  className="flex-1 border-sky-500/30 text-sky-400 font-black uppercase tracking-widest h-14 rounded-xl hover:bg-sky-500/10"
                >
                  {testType.startsWith("ahk") ? "Back to AHK" : "Back to Menu"}
                </Button>
              </div>
            </motion.div>
          )}

          {view === "ahk" && (
            <motion.div
              key="ahk"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter text-sky-400">AHK <span className="text-slate-300">Section</span></h2>
                <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">Specialized AHK Modules</p>
                <div className="h-1 w-20 bg-sky-500 mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { num: 1, label: "first year- first term" },
                  { num: 2, label: "first year- second term" },
                  { num: 3, label: "second year- first term" },
                ].map((item) => (
                  <motion.button
                    key={item.num}
                    whileHover={{ scale: 1.05, rotate: 1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (item.num === 1) {
                        startFinalTest(AHK_Y1_T1_QUESTIONS, false, "ahk-y1-t1");
                      } else if (item.num === 2) {
                        startFinalTest(AHK_Y1_T2_QUESTIONS, false, "ahk-y1-t2");
                      } else if (item.num === 3) {
                        startFinalTest(AHK_Y2_T1_QUESTIONS, false, "ahk-y2-t1");
                      }
                    }}
                    className="aspect-square bg-sky-500 rounded-2xl flex flex-col items-center justify-center p-6 shadow-xl shadow-sky-500/20 group relative overflow-hidden text-center cursor-pointer"
                  >
                    <div className="absolute top-0 left-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-slate-900 text-xs font-black uppercase tracking-tighter opacity-60">AHK</span>
                    <span className="text-slate-900 text-5xl sm:text-6xl font-black tracking-tighter my-0.5">{item.num}</span>
                    <span className="text-slate-900 text-xs sm:text-sm font-black uppercase tracking-tighter text-center leading-tight">
                      {item.label}
                    </span>
                    <ArrowRight className="absolute bottom-4 right-4 w-5 h-5 text-slate-900/40 group-hover:text-slate-900 transition-colors" />
                  </motion.button>
                ))}
              </div>

              <div className="flex justify-center pt-8">
                <Button 
                  onClick={() => { setMultiSelectedAhk([]); setView("ahk-selection"); }}
                  className="bg-slate-800 text-sky-400 border border-sky-500/30 hover:bg-sky-500/10 font-black uppercase tracking-widest px-8 py-6 rounded-full"
                >
                  Exam on Multiple Tests
                </Button>
              </div>
            </motion.div>
          )}

          {view === "ahk-selection" && (
            <motion.div
              key="ahk-selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter text-slate-300">Select <span className="text-sky-400">AHK Tests</span></h2>
                <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">Choose multiple tests to combine</p>
                <div className="h-1 w-20 bg-sky-500 mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { num: 1, label: "first year- first term" },
                  { num: 2, label: "first year- second term" },
                  { num: 3, label: "second year- first term" },
                ].map((item) => {
                  const isSelected = multiSelectedAhk.includes(item.num);
                  return (
                    <motion.button
                      key={item.num}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setMultiSelectedAhk(prev => 
                          isSelected ? prev.filter(n => n !== item.num) : [...prev, item.num]
                        );
                      }}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-6 border-2 transition-all text-center cursor-pointer ${
                        isSelected 
                          ? "bg-sky-500 border-sky-300 shadow-xl shadow-sky-500/20" 
                          : "bg-slate-800 border-slate-700 hover:border-sky-500"
                      }`}
                    >
                      <span className={`text-xs font-black uppercase tracking-tighter opacity-60 ${isSelected ? "text-slate-900" : "text-slate-500"}`}>AHK</span>
                      <span className={`text-5xl sm:text-6xl font-black tracking-tighter my-0.5 ${isSelected ? "text-slate-900" : "text-slate-300"}`}>{item.num}</span>
                      <span className={`text-xs sm:text-sm font-black uppercase tracking-tighter text-center leading-tight ${isSelected ? "text-slate-900" : "text-slate-400"}`}>
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex justify-center pt-8">
                <Button 
                  onClick={startMultiAhkTest}
                  disabled={multiSelectedAhk.length === 0}
                  className="bg-sky-500 text-slate-950 font-black uppercase tracking-widest px-10 py-6 rounded-full hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Start Exam ({multiSelectedAhk.length} Tests)
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-4xl mx-auto mt-20 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 text-xs font-bold uppercase tracking-widest">
        <span>© 2026 <span className="text-sky-500">Technical specialization</span></span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-sky-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Support</a>
        </div>
      </footer>
    </div>
  );
}
