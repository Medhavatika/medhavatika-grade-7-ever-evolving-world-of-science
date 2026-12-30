import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Award,
  Maximize,
  Minimize,
  Compass,
  FlaskConical,
  Lightbulb,
  Network,
  Plane,
  ClipboardCheck,
  PanelLeft,
  Puzzle,
  SquarePen,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTER_META, STAGES } from '../data/chapterConfig.js';
import { isSfxMuted, setSfxMuted, playTabClick, playCorrect } from '../utils/soundEffects.js';
import { useChapterState } from '../hooks/useChapterState.jsx';
import { stageTransition } from '../animations/motionPresets.js';
import StorybookViewer from '../components/StorybookViewer.jsx';
import ScienceEvolutionUniverse from '../components/ScienceEvolutionUniverse.jsx';
import LessonConceptCard from '../components/LessonConceptCard.jsx';
import FrontiersDeck from '../components/FrontiersDeck.jsx';
import QuickQuizCard from '../components/QuickQuizCard.jsx';
import BadgeToast from '../components/BadgeToast.jsx';
import EduNotesView from '../components/EduNotesView.jsx';
import FlightTrailSim from '../simulations/FlightTrailSim.jsx';
import IndicatorTankSim from '../simulations/IndicatorTankSim.jsx';
import CircuitFlowCanvasSim from '../simulations/CircuitFlowCanvasSim.jsx';
import HeatParticlesSim from '../simulations/HeatParticlesSim.jsx';
import TimeEvolutionCanvasSim from '../simulations/TimeEvolutionCanvasSim.jsx';
import InnovationChallengeSim from '../simulations/InnovationChallengeSim.jsx';
import ScienceWebSim from '../simulations/ScienceWebSim.jsx';
import { GRADE7_ROADMAP } from '../data/webData.js';
import { FRONTIERS_CARDS } from '../data/futureData.js';
import { JOURNAL_BRANCH_OPTIONS, QUIZ_QUESTIONS } from '../data/masteryData.js';
import { downloadTextFile } from '../utils/storage.js';
import { CURIOSITY_CARDS } from '../data/sparkData.js';

const LAB_PILLS = [
  { id: 'evolution-universe', label: 'Evolution Universe', sub: 'Non-Linear Map', icon: Network, num: 1 },
  { id: 'spark-of-flight', label: 'Sky Glider', sub: 'Aim & Fly Game', icon: Plane, num: 2 },
  { id: 'indicator-tank', label: 'Indicator Tank', sub: 'Haldi pH Beaker', icon: FlaskConical, num: 3 },
  { id: 'circuit-flow', label: 'Circuit Flow', sub: 'Electron Loop', icon: Lightbulb, num: 4 },
  { id: 'heat-particles', label: 'Heat Particles', sub: 'Cooling & Steam', icon: Compass, num: 5 },
  { id: 'shifting-horizons', label: 'Time Machine', sub: 'Sundial to GPS', icon: Puzzle, num: 6 },
  { id: 'future-builders', label: 'Future City', sub: 'Eco Solutions', icon: Award, num: 7 },
  { id: 'explorers-log', label: 'Quiz & Log', sub: '8-Q Check & Log', icon: ClipboardCheck, num: 8 },
];

const CONCEPT_CARDS = {
  'evolution-universe': {
    number: 1,
    title: 'The Science Evolution Universe',
    intro:
      'Science never moves in one straight line. Click any node in the interactive web above to highlight feedback loops showing how discoveries spark fresh questions and better tools!',
    bullets: [
      'Future possibilities loop straight back into new Curiosity.',
      'Better tools from Modern Innovations unlock sharper Experiments.',
      'Unexpected results send scientists right back to investigate closer.',
    ],
    funFact:
      'Toggle “Feedback Loops” inside the Universe diagram to isolate the curved return loops!',
  },
  'spark-of-flight': {
    number: 2,
    title: 'Sky Glider: Aim, Fly & Ride the Wind',
    intro:
      'Science is not a fixed list of facts to memorize — it begins the moment you watch a paper plane glide or a butterfly drift on the breeze and ask “Why?”.',
    bullets: [
      'A moderate wing fold (12°–18°) builds balanced lift without extra air drag.',
      'Launching too steeply slows forward speed and causes a sudden stall.',
      'Simple everyday observations — like sour lemons or haldi stains — inspire big discoveries.',
    ],
    funFact:
      'The NCERT Class 7 Curiosity textbook uses a butterfly and paper plane motif to remind us that learning takes flight when curiosity leads the way.',
  },
  'indicator-tank': {
    number: 2,
    title: 'Indicator Tank (Acids, Bases & Neutral)',
    intro:
      'Natural turmeric (haldi) stays bright yellow in acids and neutral water, and flips reddish-brown in basic soap water. Click directly inside the tank to drop ions and balance pH!',
    bullets: [
      'Yellow (+) lemon acid neutralises brown (−) soap base on contact.',
      'Faster mixer speed spreads ions evenly so reactions happen quicker.',
      'Too much acid pushes pH below 6.5 — science is all about balance!',
    ],
    funFact:
      'Many flowers (like China rose / hibiscus) and red cabbage juice also act as natural pH indicators!',
  },
  'circuit-flow': {
    number: 3,
    title: 'Electron Flow & Safe Circuits',
    intro:
      'Electric current flows only through a complete, unbroken conductive loop. Fix the gap, close the switch, and balance voltage vs. resistance to light the bulb safely.',
    bullets: [
      'Even one tiny air gap (open switch or broken wire) stops every electron.',
      'Higher voltage pushes current faster; higher resistance slows it down.',
      'Too much current (> 0.95 A) overheats and snaps the glowing filament!',
    ],
    funFact:
      'Every LED streetlamp and phone charger uses resistors inside to keep delicate parts safe from excess current.',
  },
  'heat-particles': {
    number: 4,
    title: 'Heat Particles & Insulation',
    intro:
      'Temperature measures how fast tiny water molecules jiggle inside a cup. Watch steam carry heat away when the lid is open, and slow it down with insulation!',
    bullets: [
      'Hotter water = faster bouncing yellow molecules.',
      'Sealing the lid traps rising steam and dramatically reduces cooling.',
      'An insulated flask slows heat loss far better than thin steel.',
    ],
    funFact:
      'Double-walled vacuum flasks remove the air between two walls so almost zero heat escapes by conduction!',
  },
  'shifting-horizons': {
    number: 3,
    title: 'How Scientific Knowledge Evolves',
    intro:
      'Science never stops updating. Whenever people build sharper tools — from Jaipur’s stone sundials at Jantar Mantar to orbital telescopes — fresh evidence expands our understanding.',
    bullets: [
      'Sundials tracked shadows by day; water clocks (ghatika) measured hours at night.',
      'Curved glass lenses unlocked both tiny living cells and distant moons.',
      'Each discovery solved a limit of the tool that came before it.',
    ],
    funFact:
      'Atomic clocks today keep time accurately to within a fraction of a second over millions of years — making GPS navigation possible!',
  },
  'inquiry-workbench': {
    number: 4,
    title: 'The Golden Rule of a Fair Test',
    intro:
      'Good scientists do not rely on guesses alone. They turn observations into testable predictions and run controlled experiments where only ONE variable changes at a time.',
    bullets: [
      'Turmeric (haldi) stays yellow in acid/neutral water and turns reddish-brown in bases.',
      'Even one tiny open switch or loose wire gap stops electric current in a torch.',
      'Changing both the cup material AND lid at once hides which variable kept tea warm.',
    ],
    funFact:
      'When evidence disagrees with your prediction, science wins! Revising a hypothesis is a sign of sharp scientific thinking.',
  },
  'future-builders': {
    number: 5,
    title: 'Innovation, Sustainability & Tomorrow',
    intro:
      'Scientific power comes with responsibility toward our planet. Real engineers solve community challenges by balancing impact, reliability, cost, and sustainability.',
    bullets: [
      'Drip irrigation and leaf mulch save huge amounts of water during heatwaves.',
      'Rooftop solar panels work best when paired with battery storage and LED lights.',
      'AI, robotics, biotech, and ISRO missions grow straight out of Grade 7 basics.',
    ],
    funFact:
      'Chandrayaan-3 applied motion, light, heat shields, and circuits to land safely near the Moon’s south pole.',
  },
  'explorers-log': {
    number: 6,
    title: 'Keep Questioning — Ever-Evolving Explorer',
    intro:
      'Finishing a chapter is never the end of science — it is the start of your own questions! Review your score, record one testable “I wonder…” question, and print your completion log.',
    bullets: [
      'Great questions start with something you personally noticed at home or school.',
      'Name the science branches involved and one variable you could test fairly.',
      'Share your Curiosity Journal with your teacher or classmates!',
    ],
    funFact:
      'Every major invention — from vaccines to solar panels — began as someone writing down a curious question in a notebook.',
  },
};

export default function ChapterWorkspace() {
  const { state, dispatch, progressPercent, toastBadge, dismissToast } = useChapterState();
  const [activeLabTab, setActiveLabTab] = useState('evolution-universe');
  const [workbenchSubLab, setWorkbenchSubLab] = useState('turmeric');
  const labRef = useRef(null);
  const [showEduNotesModal, setShowEduNotesModal] = useState(false);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [labExpanded, setLabExpanded] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [sfxMuted, setLocalSfxMuted] = useState(() => isSfxMuted());

  const toggleSfx = () => {
    const next = !sfxMuted;
    setLocalSfxMuted(next);
    setSfxMuted(next);
    if (!next) playTabClick();
  };

  const toggleLabFullscreen = async () => {
    const el = labRef.current;
    try {
      if (!document.fullscreenElement && el?.requestFullscreen) {
        await el.requestFullscreen();
        setLabExpanded(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
        setLabExpanded(false);
      } else {
        setLabExpanded((e) => !e);
      }
    } catch {
      setLabExpanded((e) => !e);
    }
  };

  // Stage 6 journal local state
  const [qText, setQText] = useState(state.mastery.journalEntry.question || '');
  const [qBranches, setQBranches] = useState(state.mastery.journalEntry.branches || []);
  const [qVar, setQVar] = useState(state.mastery.journalEntry.variable || '');
  const [savedNotice, setSavedNotice] = useState(false);

  const currentIdx = Math.max(0, LAB_PILLS.findIndex((p) => p.id === activeLabTab));
  const currentConcept = CONCEPT_CARDS[activeLabTab] || CONCEPT_CARDS['spark-of-flight'];
  const isChapterComplete = state.completedStages.length === STAGES.length;
  const isCurrentDone =
    state.completedStages.includes(activeLabTab) ||
    (activeLabTab === 'indicator-tank' && state.workbench.completedLabs.includes('turmeric')) ||
    (activeLabTab === 'circuit-flow' && state.workbench.completedLabs.includes('torch')) ||
    (activeLabTab === 'heat-particles' && state.workbench.completedLabs.includes('cooling'));

  const switchLab = (id) => {
    playTabClick();
    setActiveLabTab(id);
    dispatch({ type: 'SET_VIEW', view: id });
  };

  const handlePrev = () => {
    if (currentIdx > 0) switchLab(LAB_PILLS[currentIdx - 1].id);
  };

  const handleNext = () => {
    if (currentIdx < LAB_PILLS.length - 1) switchLab(LAB_PILLS[currentIdx + 1].id);
  };

  const handleSaveJournal = (e) => {
    e.preventDefault();
    if (qText.trim().length < 8) return;
    dispatch({
      type: 'MASTERY_SAVE_JOURNAL',
      entry: { question: qText.trim(), branches: qBranches, variable: qVar.trim() },
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleDownloadLog = () => {
    downloadTextFile(
      'medhavatika-g7-science-log.txt',
      [
        'MEDHĀVATIKA | GRADE 7 SCIENCE | CH. 1',
        'The Ever-Evolving World of Science',
        '--------------------------------------',
        `Question: ${qText || state.mastery.journalEntry.question || '—'}`,
        `Branches: ${(qBranches.length ? qBranches : state.mastery.journalEntry.branches).join(', ') || '—'}`,
        `Fair-test variable: ${qVar || state.mastery.journalEntry.variable || '—'}`,
        `Quiz Score: ${state.mastery.quizScore !== null ? `${state.mastery.quizScore}%` : '—'}`,
        `Stages Completed: ${state.completedStages.length}/6`,
        `Explorer XP: ${state.xp}`,
      ].join('\n')
    );
  };

  const renderActiveLab = () => {
    switch (activeLabTab) {
      case 'evolution-universe':
        return (
          <ScienceEvolutionUniverse
            completedIds={state.universeCompleted || []}
            onCompleteNode={(nodeId) =>
              dispatch({ type: 'UNIVERSE_COMPLETE_NODE', nodeId })
            }
            onResetUniverse={() => dispatch({ type: 'UNIVERSE_RESET' })}
          />
        );

      case 'spark-of-flight':
        return (
          <FlightTrailSim
            runsCount={state.spark.flightRuns.length}
            bestDistance={state.spark.bestDistance}
            onRunRecorded={(run) => dispatch({ type: 'SPARK_RECORD_FLIGHT', run })}
          />
        );

      case 'indicator-tank':
        return (
          <IndicatorTankSim
            completed={state.workbench.completedLabs.includes('turmeric')}
            onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'turmeric' })}
          />
        );

      case 'circuit-flow':
        return (
          <CircuitFlowCanvasSim
            completed={state.workbench.completedLabs.includes('torch')}
            onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'torch' })}
          />
        );

      case 'heat-particles':
        return (
          <HeatParticlesSim
            completed={state.workbench.completedLabs.includes('cooling')}
            onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'cooling' })}
          />
        );

      case 'shifting-horizons':
        return (
          <TimeEvolutionCanvasSim
            exploredTracks={state.timeline.exploredTracks}
            onExploreTrack={(trackId) => dispatch({ type: 'TIMELINE_EXPLORE_TRACK', trackId })}
            onSolveSequence={(trackId) => dispatch({ type: 'TIMELINE_SOLVE_SEQUENCE', trackId })}
          />
        );

      case 'inquiry-workbench':
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'turmeric', label: '🧴 Indicator Tank' },
                { id: 'torch', label: '⚡ Circuit Flow' },
                { id: 'cooling', label: '🔥 Heat Particles' },
              ].map((sub) => {
                const done = state.workbench.completedLabs.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setWorkbenchSubLab(sub.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border shadow-card transition ${
                      workbenchSubLab === sub.id
                        ? 'bg-mv-forest text-white border-mv-forest'
                        : done
                          ? 'bg-white text-mv-forest border-mv-tipBorder'
                          : 'bg-white text-mv-ink border-mv-border hover:border-mv-forest'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {workbenchSubLab === 'turmeric' && (
              <IndicatorTankSim
                completed={state.workbench.completedLabs.includes('turmeric')}
                onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'turmeric' })}
              />
            )}
            {workbenchSubLab === 'torch' && (
              <CircuitFlowCanvasSim
                completed={state.workbench.completedLabs.includes('torch')}
                onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'torch' })}
              />
            )}
            {workbenchSubLab === 'cooling' && (
              <HeatParticlesSim
                completed={state.workbench.completedLabs.includes('cooling')}
                onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'cooling' })}
              />
            )}
          </div>
        );

      case 'future-builders':
        return (
          <div>
            <InnovationChallengeSim
              completedIds={state.future.completedChallenges}
              bestScores={state.future.bestScores}
              onRecordChallenge={(challengeId, score) =>
                dispatch({ type: 'FUTURE_RECORD_CHALLENGE', challengeId, score })
              }
            />
            <FrontiersDeck />
          </div>
        );

      default: {
        return (
          <div className="space-y-4">
            <QuickQuizCard
              onQuizComplete={(pct) =>
                dispatch({ type: 'MASTERY_SUBMIT_QUIZ', score: pct })
              }
            />

            {/* Short Optional Curiosity Journal */}
            <form onSubmit={handleSaveJournal} className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-4 shadow-card space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> My “I Wonder…” Note (Optional)
                </h3>
                {savedNotice && <span className="text-xs font-extrabold text-[#16A34A]">Saved!</span>}
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  placeholder="Write one science question from your home or school…"
                  className="flex-1 rounded-xl border border-[#CBE6D4] px-3 py-2 text-xs sm:text-sm focus:border-[#10552D]"
                />
                <button
                  type="submit"
                  disabled={qText.trim().length < 6}
                  style={{ backgroundColor: '#10552D', color: '#FFFFFF' }}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold disabled:opacity-40 shrink-0"
                >
                  Save Note
                </button>
                <button
                  type="button"
                  onClick={handleDownloadLog}
                  className="px-3.5 py-2 rounded-xl border border-[#CBE6D4] text-xs font-bold text-mv-ink hover:bg-[#F2FAF5] shrink-0"
                >
                  Download
                </button>
              </div>
            </form>
          </div>
        );
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-mv-ink overflow-x-hidden">
      {/* Slim authentic LearnPress-style top header matching reference screenshot */}
      <header className="sticky top-0 z-30 bg-white border-b border-mv-border px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 no-print">
        <div className="min-w-0">
          <p className="font-display font-bold text-base sm:text-lg text-[#C28D10] leading-tight truncate">
            {CHAPTER_META.grade}
          </p>
          <p className="text-[11px] sm:text-xs text-mv-muted truncate">
            6 Stages · 7 Simulations · 1 Quiz · {CHAPTER_META.subject} Ch. 1
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Minimal thin progress bar matching "5 of 101 items" */}
          <div className="hidden sm:flex flex-col items-start w-36">
            <span className="text-[11px] font-medium text-mv-ink">
              {state.completedStages.length} of {STAGES.length} items
            </span>
            <div className="w-full h-1.5 rounded-full bg-[#ECEFF1] mt-1 relative overflow-hidden">
              <div
                className="h-full rounded-full bg-[#2E9B70] transition-all duration-500"
                style={{ width: `${Math.max(5, progressPercent)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSfx}
            aria-label={sfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={sfxMuted ? 'Sound Effects OFF' : 'Sound Effects ON'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-mv-muted hover:text-[#10552D] hover:bg-mv-mist"
          >
            {sfxMuted ? <VolumeX className="w-4 h-4 text-mv-coral" /> : <Volume2 className="w-4 h-4 text-[#16733B]" />}
          </button>

          <button
            type="button"
            onClick={() => setResetOpen(true)}
            aria-label="Close or reset chapter"
            title="Reset progress"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-mv-muted hover:text-mv-ink hover:bg-mv-mist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main pure-white lesson column with subtle side utility icons matching reference */}
      <div className="relative flex-1 flex">
        {/* Far-left PanelLeft toggle button */}
        <div className="hidden xl:flex flex-col items-center pt-4 pl-3 w-12 shrink-0 no-print">
          <button
            type="button"
            onClick={() => setOutlineOpen((o) => !o)}
            aria-label="Toggle chapter outline"
            title="Chapter outline"
            className="w-8 h-8 rounded-lg text-mv-slate hover:text-mv-forest hover:bg-mv-mist flex items-center justify-center transition"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Optional lightweight slide-out outline drawer */}
        {outlineOpen && (
          <aside className="hidden xl:block w-60 shrink-0 border-r border-mv-border bg-[#FAFDFB] p-4 space-y-2 no-print">
            <p className="text-[10px] font-bold uppercase tracking-widest text-mv-muted mb-2">
              Chapter Outline
            </p>
            {LAB_PILLS.map((pill) => {
              const done = state.completedStages.includes(pill.id);
              const active = activeLabTab === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => switchLab(pill.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
                    active
                      ? 'bg-mv-forest text-white'
                      : 'text-mv-ink hover:bg-mv-tipBg'
                  }`}
                >
                  <span>
                    {pill.num}. {pill.label}
                  </span>
                  {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-mv-mint' : 'text-mv-emerald'}`} />}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowEduNotesModal(true)}
              className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-mv-forest hover:bg-mv-tipBg flex items-center gap-2 mt-2 border-t border-mv-border pt-3"
            >
              <BookOpen className="w-3.5 h-3.5" /> Open EduNotes
            </button>
          </aside>
        )}

      <main className="flex-1 w-full min-w-0 max-w-[980px] mx-auto px-3 sm:px-6 pt-4 pb-24">
        {/* Bold clean chapter title matching "Water" / "Waste Water Story" */}
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-mv-ink tracking-tight mb-4">
          {CHAPTER_META.title}
        </h1>

        {/* Compact horizontal visual spread viewer */}
        <StorybookViewer />

        {/* Soft Mint Interactive Lab Container immediately visible below! */}
        <section
          ref={labRef}
          id="virtual-science-lab"
          style={{ backgroundColor: '#EEF9F2', borderColor: '#CFE7D7' }}
          className={
            labExpanded
              ? 'fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8'
              : 'rounded-2xl p-4 sm:p-5 border'
          }
        >
          {/* Clean dark-to-bright green banner matching Virtual Chemistry Lab */}
          <div className="mv-lesson-banner rounded-2xl px-6 py-5 sm:py-6 text-center text-white relative mb-4">
            <button
              type="button"
              onClick={toggleLabFullscreen}
              title={labExpanded ? 'Exit fullscreen' : 'Zoom fullscreen'}
              aria-label={labExpanded ? 'Exit fullscreen' : 'Zoom fullscreen'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/55 bg-white/15 hover:bg-white/25 text-white absolute right-3.5 top-3.5 transition z-10"
            >
              {labExpanded ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>

            <h2 className="font-display text-xl sm:text-[26px] font-extrabold tracking-tight flex items-center justify-center gap-2 text-white">
              <span>Virtual Science Discovery Lab</span>
              <span aria-hidden="true">🔬</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1.5 max-w-xl mx-auto">
              Interactive Experiments: Explore, Test & Evolve
            </p>
          </div>

          {/* Clean 4-column card tabs matching Virtual Chemistry Lab */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4" role="tablist" aria-label="Virtual lab stages">
            {LAB_PILLS.map((pill) => {
              const Icon = pill.icon;
              const isActive = activeLabTab === pill.id;
              const isDone =
                state.completedStages.includes(pill.id) ||
                (pill.id === 'indicator-tank' && state.workbench.completedLabs.includes('turmeric')) ||
                (pill.id === 'circuit-flow' && state.workbench.completedLabs.includes('torch')) ||
                (pill.id === 'heat-particles' && state.workbench.completedLabs.includes('cooling'));
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => switchLab(pill.id)}
                  className={`relative flex flex-col items-center justify-center text-center px-3 py-3.5 rounded-xl transition-all duration-150 ${
                    isActive ? 'mv-pill-active' : 'mv-pill-glass'
                  }`}
                >
                  {isDone && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 absolute top-2 right-2 ${
                        isActive ? 'text-[#A8E6C3]' : 'text-[#16733B]'
                      }`}
                    />
                  )}
                  <Icon className="w-5 h-5 mb-1.5 shrink-0" />
                  <span className="font-display font-bold text-xs sm:text-[13px] leading-tight">
                    {pill.label}
                  </span>
                  <span
                    className={`text-[10.5px] mt-0.5 leading-tight ${
                      isActive ? 'text-white/80' : 'text-[#5C6E79]'
                    }`}
                  >
                    {pill.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Interactive Stage + White Concept Card below — instant zero-delay render */}
          <div className="min-h-[420px]">
            <div key={activeLabTab}>
              {renderActiveLab()}
              <LessonConceptCard {...currentConcept} />
            </div>
          </div>
        </section>

        {/* Bottom-left Complete button matching Screenshot 3 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => {
              playCorrect();
              dispatch({ type: 'COMPLETE_STAGE_MANUAL', stageId: activeLabTab });
            }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold transition ${
              isCurrentDone || isChapterComplete
                ? 'bg-mv-tipBg border-mv-forest text-mv-forest'
                : 'bg-white border-mv-border text-mv-ink hover:border-mv-forest'
            }`}
          >
            {isCurrentDone && <CheckCircle2 className="w-4 h-4 text-mv-forest" />}
            <span>{isCurrentDone ? 'Stage Completed' : 'Complete'}</span>
          </button>

          <span className="text-xs text-mv-muted">
            MedhāVatika · Grade 7 Science · {state.badges.length}/6 Badges Earned
          </span>
        </div>
      </main>

        {/* Far-right floating Puzzle & Notes utility icons matching reference */}
        <div className="hidden xl:flex flex-col items-center gap-3 pt-4 pr-3 w-12 shrink-0 no-print">
          <button
            type="button"
            onClick={() => setOutlineOpen((o) => !o)}
            aria-label="Toggle stage list"
            title="Stage list"
            className="w-8 h-8 rounded-lg text-mv-slate hover:text-mv-forest hover:bg-mv-mist flex items-center justify-center transition"
          >
            <Puzzle className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowEduNotesModal(true)}
            aria-label="Open EduNotes"
            title="EduNotes"
            className="w-8 h-8 rounded-lg text-mv-slate hover:text-mv-forest hover:bg-mv-mist flex items-center justify-center transition"
          >
            <SquarePen className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Fixed Bottom Prev / Next Bar matching Screenshots 1–3 */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-mv-border px-4 sm:px-8 py-3 no-print">
        <div className="max-w-[1000px] mx-auto flex items-center justify-between">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-mv-border text-xs sm:text-sm font-medium text-mv-ink hover:bg-mv-mist disabled:opacity-35 transition"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <span className="text-xs font-medium text-mv-muted hidden sm:inline">
            Stage {currentIdx + 1} of {LAB_PILLS.length}: {LAB_PILLS[currentIdx].label}
          </span>

          <button
            type="button"
            disabled={currentIdx === LAB_PILLS.length - 1}
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-mv-border text-xs sm:text-sm font-medium text-mv-ink hover:bg-mv-mist disabled:opacity-35 transition"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>

      <BadgeToast badge={toastBadge} onDismiss={dismissToast} />

      {/* EduNotes Modal */}
      {showEduNotesModal && (
        <div className="fixed inset-0 z-50 bg-mv-navy/50 flex items-center justify-center p-4 no-print" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto p-6 shadow-2xl">
            <EduNotesView onNavigate={() => setShowEduNotesModal(false)} />
          </div>
        </div>
      )}

      {/* Reset Confirm Dialog */}
      {resetOpen && (
        <div className="fixed inset-0 z-50 bg-mv-navy/50 flex items-center justify-center p-4 no-print" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-mv-border">
            <h3 className="font-display font-bold text-lg text-mv-ink">Reset Chapter Progress?</h3>
            <p className="text-xs sm:text-sm text-mv-slate mt-2">
              This clears saved badges, XP, lab progress, quiz score, and Curiosity Journal on this device.
            </p>
            <div className="flex justify-end gap-2 mt-5">
              <button
                type="button"
                onClick={() => setResetOpen(false)}
                className="px-4 py-2 rounded-lg border border-mv-border text-xs font-semibold text-mv-ink"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'RESET_ALL' });
                  setResetOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-mv-coral text-white text-xs font-bold"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
