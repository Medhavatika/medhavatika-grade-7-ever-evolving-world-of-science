import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  FileText,
  NotebookPen,
  Printer,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { JOURNAL_BRANCH_OPTIONS, QUIZ_QUESTIONS } from '../data/masteryData.js';
import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import { downloadTextFile } from '../utils/storage.js';
import StageHeader from '../components/StageHeader.jsx';
import StageFooterNav from '../components/StageFooterNav.jsx';

export default function ExplorersLogStage({
  stage,
  state,
  dispatch,
  narration,
  progressPercent,
}) {
  const completed = state.completedStages.includes(stage.id);
  const { quizAnswers, quizScore, quizSubmitted, journalEntry } = state.mastery;

  const [questionText, setQuestionText] = useState(journalEntry.question || '');
  const [branches, setBranches] = useState(journalEntry.branches || []);
  const [variableText, setVariableText] = useState(journalEntry.variable || '');
  const [journalSavedMsg, setJournalSavedMsg] = useState(false);

  const answeredCount = Object.keys(quizAnswers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const handleSubmitQuiz = () => {
    const correct = QUIZ_QUESTIONS.reduce(
      (sum, q) => sum + (quizAnswers[q.id] === q.correct ? 1 : 0),
      0
    );
    const pct = Math.round((correct / QUIZ_QUESTIONS.length) * 100);
    dispatch({ type: 'MASTERY_SUBMIT_QUIZ', score: pct });
  };

  const toggleBranch = (b) => {
    setBranches((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  const handleSaveJournal = (e) => {
    e.preventDefault();
    if (questionText.trim().length < 8) return;
    dispatch({
      type: 'MASTERY_SAVE_JOURNAL',
      entry: {
        question: questionText.trim(),
        branches,
        variable: variableText.trim(),
      },
    });
    setJournalSavedMsg(true);
    setTimeout(() => setJournalSavedMsg(false), 3500);
  };

  const handleDownloadJournal = () => {
    const content = [
      'MEDHĀVATIKA | MEDHALAB™ | GRADE 7 SCIENCE',
      'Chapter 1: The Ever-Evolving World of Science',
      '----------------------------------------------',
      `My Curiosity Question: ${questionText || journalEntry.question || 'Not recorded yet'}`,
      `Connected Branches: ${(branches.length ? branches : journalEntry.branches || []).join(', ') || 'None selected'}`,
      `Variable I Would Test: ${variableText || journalEntry.variable || 'Not recorded yet'}`,
      `Knowledge Check Score: ${quizScore !== null ? `${quizScore}%` : 'Pending'}`,
      `Stages Completed: ${state.completedStages.length} / 6`,
      `Explorer XP: ${state.xp}`,
    ].join('\n');
    downloadTextFile('medhavatika-g7-curiosity-log.txt', content);
  };

  return (
    <div>
      <StageHeader
        stage={stage}
        completed={completed}
        narration={narration}
        scriptText={NARRATION_SCRIPTS.stage6}
        muted={state.audio.muted}
        rate={state.audio.rate}
        onToggleMute={() => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { muted: !state.audio.muted } })}
        onChangeRate={(rate) => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { rate } })}
        progressPercent={progressPercent}
      />

      {/* Quick EduNotes shortcut */}
      <div className="mb-6 rounded-2xl bg-mv-ice border border-mv-border p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-white text-mv-tealMid flex items-center justify-center border border-mv-border shrink-0">
            <FileText className="w-5 h-5" />
          </span>
          <div>
            <p className="font-display font-bold text-sm text-mv-tealDeep">
              Want a quick recap before the quiz?
            </p>
            <p className="text-xs text-mv-slate">
              Skim the concise EduNotes summary sheet anytime.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: 'SET_VIEW', view: 'notes' })}
          className="px-4 py-2 rounded-full bg-white border border-mv-border text-xs font-bold text-mv-tealDeep hover:border-mv-emerald transition"
        >
          Open EduNotes
        </button>
      </div>

      {/* Knowledge Check */}
      <section className="mb-6 bg-white border border-mv-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-mv-borderSoft bg-mv-mist flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-indigo">
              Practice & Assessment
            </span>
            <h2 className="font-display font-bold text-lg text-mv-tealDeep">
              Chapter Knowledge Check (8 Questions)
            </h2>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-mv-indigoSoft text-mv-indigo border border-[#C7D2F2]">
            {quizSubmitted ? `Score: ${quizScore}%` : `${answeredCount}/${QUIZ_QUESTIONS.length} Answered`}
          </span>
        </div>

        <div className="p-5 space-y-5">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const picked = quizAnswers[q.id];
            const isCorrect = picked === q.correct;
            return (
              <div key={q.id} className="pb-5 border-b border-mv-borderSoft last:border-b-0 last:pb-0">
                <p className="font-display font-bold text-sm sm:text-[15px] text-mv-tealDeep mb-3">
                  <span className="text-mv-emerald mr-1.5">Q{idx + 1}.</span>
                  {q.question}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const selected = picked === opt.id;
                    let cls =
                      'bg-mv-mist/60 border-mv-border text-mv-slate hover:border-mv-tealMid';
                    if (quizSubmitted) {
                      if (opt.id === q.correct) {
                        cls = 'bg-mv-mintSoft border-mv-emerald text-mv-tealDeep';
                      } else if (selected && opt.id !== q.correct) {
                        cls = 'bg-mv-coralSoft border-mv-coral text-[#7A2A2A]';
                      } else {
                        cls = 'bg-mv-mist/30 border-mv-borderSoft text-mv-muted';
                      }
                    } else if (selected) {
                      cls = 'bg-mv-tealDeep border-mv-tealDeep text-white';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() =>
                          dispatch({
                            type: 'MASTERY_SET_ANSWER',
                            questionId: q.id,
                            answer: opt.id,
                          })
                        }
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] font-medium transition flex items-start gap-2 ${cls}`}
                      >
                        <span className="font-bold uppercase opacity-75 shrink-0">{opt.id}.</span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <p
                    className={`mt-2.5 text-xs rounded-xl p-3 border flex items-start gap-2 leading-relaxed ${
                      isCorrect
                        ? 'bg-mv-mintSoft border-mv-mintBorder text-mv-tealDeep'
                        : 'bg-mv-amberSoft border-mv-amber/35 text-[#6D4708]'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-mv-emerald shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-mv-coral shrink-0 mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!quizSubmitted ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmitQuiz}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition disabled:opacity-45"
              >
                <Sparkles className="w-4 h-4" />
                Submit & Grade Quiz
              </button>
            ) : (
              <>
                <div
                  aria-live="polite"
                  className={`px-4 py-2 rounded-xl border text-sm font-bold ${
                    quizScore >= 70
                      ? 'bg-mv-mintSoft border-mv-emerald text-mv-emeraldDark'
                      : 'bg-mv-amberSoft border-mv-amber text-[#6D4708]'
                  }`}
                >
                  {quizScore >= 70
                    ? `Great work! You scored ${quizScore}% (Passed ≥ 70%)`
                    : `You scored ${quizScore}%. Review the feedback and retry!`}
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'MASTERY_RESET_QUIZ' })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-mv-border text-xs font-semibold text-mv-tealDeep hover:bg-mv-mist"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retry Quiz
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Personal Curiosity Journal */}
      <section className="mb-6 bg-white border border-mv-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-mv-borderSoft bg-mv-mist flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-emerald">
              Personal Science Log
            </span>
            <h2 className="font-display font-bold text-lg text-mv-tealDeep flex items-center gap-2">
              <NotebookPen className="w-5 h-5 text-mv-emerald" /> My Curiosity Journal
            </h2>
          </div>
        </div>

        <form onSubmit={handleSaveJournal} className="p-5 space-y-4">
          <div>
            <label htmlFor="curiosity-q" className="block text-xs font-bold text-mv-tealDeep mb-1.5">
              Write one real “I wonder…” question from your home, school, or neighbourhood:
            </label>
            <textarea
              id="curiosity-q"
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Example: I wonder why wet clothes dry faster on a breezy balcony than inside a bathroom…"
              className="w-full rounded-xl border border-mv-border bg-mv-mist/50 p-3 text-sm text-mv-tealDeep focus:bg-white focus:border-mv-emerald transition"
            />
          </div>

          <div>
            <p className="text-xs font-bold text-mv-tealDeep mb-2">
              Which branches of science might connect to your question?
            </p>
            <div className="flex flex-wrap gap-2">
              {JOURNAL_BRANCH_OPTIONS.map((b) => {
                const active = branches.includes(b);
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleBranch(b)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                      active
                        ? 'bg-mv-tealDeep text-white border-mv-tealDeep'
                        : 'bg-mv-mist text-mv-slate border-mv-border hover:border-mv-emerald'
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="curiosity-var" className="block text-xs font-bold text-mv-tealDeep mb-1.5">
              One variable you could change to run a FAIR test (optional):
            </label>
            <input
              id="curiosity-var"
              type="text"
              value={variableText}
              onChange={(e) => setVariableText(e.target.value)}
              placeholder="Example: Put one shirt near a moving fan and an identical shirt in still air."
              className="w-full rounded-xl border border-mv-border bg-mv-mist/50 px-3 py-2.5 text-sm text-mv-tealDeep focus:bg-white focus:border-mv-emerald transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={questionText.trim().length < 8}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition disabled:opacity-45"
            >
              <CheckCircle2 className="w-4 h-4" /> Save Curiosity Entry
            </button>
            <button
              type="button"
              onClick={handleDownloadJournal}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-mv-border text-xs font-semibold text-mv-tealDeep hover:bg-mv-mist"
            >
              <Download className="w-3.5 h-3.5" /> Download Summary (.txt)
            </button>
            {journalSavedMsg && (
              <span className="text-xs font-bold text-mv-emeraldDark">
                Saved to your Explorer Log!
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Completion Certificate Card */}
      <section className="rounded-3xl border-2 border-mv-mintBorder bg-gradient-to-br from-white via-mv-creamCard to-mv-mintSoft p-6 sm:p-8 text-center shadow-card">
        <div className="w-14 h-14 rounded-2xl bg-mv-tealDeep text-mv-mint flex items-center justify-center mx-auto mb-3 shadow-md">
          <Award className="w-8 h-8" />
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-mv-emerald">
          MedhāVatika · MedhaLab™ Certificate
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-mv-tealDeep mt-1">
          Ever-Evolving Science Explorer
        </h3>
        <p className="text-sm text-mv-slate mt-2 max-w-xl mx-auto">
          Awarded for exploring <strong>Grade 7 Science · Chapter 1</strong> —{' '}
          <em>The Ever-Evolving World of Science</em>.
        </p>
        <div className="mt-5 inline-flex flex-wrap justify-center gap-4 text-xs font-semibold text-mv-tealDeep bg-white border border-mv-border rounded-2xl px-5 py-3">
          <span>Stages: {state.completedStages.length}/6</span>
          <span>·</span>
          <span>Badges: {state.badges.length}/6</span>
          <span>·</span>
          <span>XP: {state.xp}</span>
          <span>·</span>
          <span>Quiz: {quizScore !== null ? `${quizScore}%` : '—'}</span>
        </div>
        <div className="mt-5 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mv-tealDeep text-white text-xs font-bold hover:bg-mv-tealHover transition"
          >
            <Printer className="w-4 h-4" /> Print Certificate Summary
          </button>
        </div>
      </section>

      <StageFooterNav
        currentStageId={stage.id}
        isCompleted={completed}
        onNavigate={(view) => dispatch({ type: 'SET_VIEW', view })}
        onMarkComplete={() => dispatch({ type: 'COMPLETE_STAGE_MANUAL', stageId: stage.id })}
      />
    </div>
  );
}
