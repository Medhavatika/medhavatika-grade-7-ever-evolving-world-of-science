import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Trophy, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import { playCorrect, playWrong, playTabClick } from '../utils/soundEffects.js';

/**
 * Short, fun, ONE-question-at-a-time interactive quiz for Grade 7 Science Ch. 1.
 * Instant visual feedback, progress dots, medal summary, zero scrolling wall!
 */
const SHORT_QUIZ = [
  {
    id: 'q1',
    emoji: '🚀',
    question: 'Why do we call science “ever-evolving”?',
    options: [
      { id: 'a', label: 'New clues & better tools keep updating what we know' },
      { id: 'b', label: 'Facts never change once printed' },
      { id: 'c', label: 'Only ancient ideas count as science' },
    ],
    correct: 'a',
    tip: 'Every discovery opens fresh questions and sharper explanations!',
  },
  {
    id: 'q2',
    emoji: '🟡',
    question: 'Soap water dropped on yellow turmeric (haldi) turns it:',
    options: [
      { id: 'a', label: 'Bright blue' },
      { id: 'b', label: 'Reddish-brown' },
      { id: 'c', label: 'Invisible' },
    ],
    correct: 'b',
    tip: 'Soap is a base — turmeric acts as a natural indicator!',
  },
  {
    id: 'q3',
    emoji: '⏳',
    question: 'Which tool measured time FIRST in history?',
    options: [
      { id: 'a', label: 'Atomic GPS satellite' },
      { id: 'b', label: 'Pendulum clock' },
      { id: 'c', label: 'Sundial (Sun’s shadow)' },
    ],
    correct: 'c',
    tip: 'Jantar Mantar sundials read sunlight centuries before clocks!',
  },
  {
    id: 'q4',
    emoji: '🧪',
    question: 'To keep a tea-cooling experiment FAIR, change:',
    options: [
      { id: 'a', label: 'Only ONE thing at a time (like the lid)' },
      { id: 'b', label: 'Cup, lid, and room all at once' },
      { id: 'c', label: 'Nothing at all' },
    ],
    correct: 'a',
    tip: 'Changing one variable shows clearly what caused the result!',
  },
  {
    id: 'q5',
    emoji: '⚡',
    question: 'Which item lets electric current flow in a circuit?',
    options: [
      { id: 'a', label: 'Plastic ruler' },
      { id: 'b', label: 'Copper wire' },
      { id: 'c', label: 'Rubber eraser' },
    ],
    correct: 'b',
    tip: 'Metals like copper are conductors — plastics & rubber are insulators!',
  },
];

export default function QuickQuizCard({ onQuizComplete }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = SHORT_QUIZ[step];
  const isRight = picked === q?.correct;

  const handlePick = (optId) => {
    if (picked !== null) return;
    setPicked(optId);
    if (optId === q.correct) {
      playCorrect();
      setScore((s) => s + 1);
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    playTabClick();
    if (step + 1 < SHORT_QUIZ.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      const pct = Math.round((score / SHORT_QUIZ.length) * 100);
      setFinished(true);
      if (onQuizComplete) onQuizComplete(pct);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / SHORT_QUIZ.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-2 border-[#4ADE80] rounded-3xl p-6 sm:p-8 text-center shadow-card space-y-4"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto">
          <Trophy className="w-9 h-9" />
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#16A34A]">
            Quiz Complete!
          </p>
          <h3 className="font-display text-3xl font-extrabold text-[#10552D] mt-1">
            {score} / {SHORT_QUIZ.length} ({pct}%)
          </h3>
          <p className="text-sm text-mv-slate mt-1.5">
            {score === 5
              ? '🌟 Perfect score! You are an Ever-Evolving Science Star!'
              : score >= 3
                ? 'Awesome job! You nailed the core Grade 7 science ideas!'
                : 'Nice try! Replay once more to boost your score!'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          style={{ backgroundColor: '#10552D', color: '#FFFFFF' }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-extrabold shadow-pill hover:opacity-90"
        >
          <RotateCcw className="w-4 h-4" /> Play Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border-2 border-[#CBE6D4] rounded-3xl overflow-hidden shadow-card">
      {/* Top progress strip */}
      <div className="px-5 py-3.5 bg-[#F2FAF5] border-b border-[#CBE6D4] flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-extrabold text-sm text-[#10552D] inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#D97706]" /> Quick Fun Quiz ({step + 1}/{SHORT_QUIZ.length})
        </span>
        <div className="flex items-center gap-1.5">
          {SHORT_QUIZ.map((item, i) => (
            <span
              key={item.id}
              className={`h-2.5 rounded-full transition-all ${
                i === step
                  ? 'w-7 bg-[#10552D]'
                  : i < step
                    ? 'w-2.5 bg-[#22C55E]'
                    : 'w-2.5 bg-[#D4E4DA]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Instant single question body */}
      <div className="p-5 sm:p-6">
          <div
            key={q.id}
            className="space-y-4"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl leading-none shrink-0">{q.emoji}</span>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-mv-ink leading-snug">
                {q.question}
              </h3>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5">
              {q.options.map((opt) => {
                const selected = picked === opt.id;
                let styleObj = {
                  backgroundColor: '#F8FBF9',
                  borderColor: '#CBE6D4',
                  color: '#0E2433',
                };
                if (picked !== null) {
                  if (opt.id === q.correct) {
                    styleObj = {
                      backgroundColor: '#15803D',
                      borderColor: '#14532D',
                      color: '#FFFFFF',
                    };
                  } else if (selected && opt.id !== q.correct) {
                    styleObj = {
                      backgroundColor: '#DC2626',
                      borderColor: '#991B1B',
                      color: '#FFFFFF',
                    };
                  } else {
                    styleObj = {
                      backgroundColor: '#F1F5F9',
                      borderColor: '#E2E8F0',
                      color: '#64748B',
                    };
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => handlePick(opt.id)}
                    style={styleObj}
                    className="p-4 rounded-2xl border-2 text-left text-xs sm:text-sm font-bold transition hover:scale-[1.01] disabled:hover:scale-100 leading-snug"
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p
                  aria-live="polite"
                  className={`flex-1 sm:min-w-[200px] text-xs sm:text-sm font-bold rounded-xl px-4 py-2.5 border flex items-center gap-2 ${
                    isRight
                      ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]'
                      : 'bg-[#FEF3C7] border-[#FBBF24] text-[#92400E]'
                  }`}
                >
                  {isRight ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#16A34A]" />
                  ) : (
                    <XCircle className="w-4 h-4 shrink-0 text-[#DC2626]" />
                  )}
                  <span>{isRight ? `Correct! ${q.tip}` : q.tip}</span>
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  style={{ backgroundColor: '#10552D', color: '#FFFFFF' }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold shadow-pill shrink-0"
                >
                  {step + 1 < SHORT_QUIZ.length ? 'Next' : 'See Score'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
      </div>
    </div>
  );
}
