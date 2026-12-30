import {
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  FlaskConical,
  Home,
  Lightbulb,
  Network,
  Trophy,
  Wind,
  Award,
  X,
  GraduationCap,
} from 'lucide-react';
import { CHAPTER_META, STAGES } from '../data/chapterConfig.js';

const STAGE_ICONS = {
  'spark-of-flight': Wind,
  'web-of-science': Network,
  'shifting-horizons': Compass,
  'inquiry-workbench': FlaskConical,
  'future-builders': Lightbulb,
  'explorers-log': Award,
};

const STAGE_TINTS = {
  'spark-of-flight': 'bg-[#E6F6EE] text-[#1E7552]',
  'web-of-science': 'bg-[#E6F1F6] text-[#17556F]',
  'shifting-horizons': 'bg-[#EEF2FC] text-[#364A8E]',
  'inquiry-workbench': 'bg-[#FEF6E4] text-[#9A6510]',
  'future-builders': 'bg-[#E6F6EE] text-[#1E7552]',
  'explorers-log': 'bg-[#FDEFEF] text-[#A23B3B]',
};

function SidebarContent({
  activeView,
  completedStages,
  progressPercent,
  xp,
  onNavigate,
  onCloseMobile,
}) {
  const handleSelect = (view) => {
    onNavigate(view);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <div className="flex flex-col h-full bg-mv-tealDeep text-white select-none">
      {/* Mobile close bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 lg:hidden">
        <span className="font-display font-bold text-sm text-mv-mint">MedhaLab™ Menu</span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto mv-scroll-dark space-y-5">
        {/* YOUR CLASS card echoing medhavatika.com/learn */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#1F556D] via-[#19465D] to-[#243D66] border border-white/15 shadow-lg">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mv-mint/90 mb-2.5">
            Your Class
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4C95D] text-mv-navy flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm leading-tight truncate">
                {CHAPTER_META.grade} · {CHAPTER_META.subject}
              </p>
              <p className="text-[11px] text-white/75 truncate">
                Chapter 0{CHAPTER_META.chapterNumber} · Curiosity
              </p>
            </div>
          </div>

          <div className="mt-3.5">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="text-white/80">Chapter Progress</span>
              <span className="font-bold text-mv-mint">{progressPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-black/25 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-mv-emerald to-mv-mint transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-[11px] text-white/75">
              <span>
                {completedStages.length}/{STAGES.length} stages done
              </span>
              <span className="font-semibold text-[#F7D774]">{xp} XP</span>
            </div>
          </div>
        </div>

        {/* WORKSPACE section */}
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 mb-2">
            Workspace
          </p>
          <nav className="space-y-1.5">
            <button
              type="button"
              onClick={() => handleSelect('overview')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                activeView === 'overview'
                  ? 'bg-white text-mv-tealDeep shadow-sm'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <span className="w-8 h-8 rounded-lg bg-[#FEF6E4] text-[#B87D14] flex items-center justify-center shrink-0">
                <Home className="w-4 h-4" />
              </span>
              <span className="truncate">Chapter Space</span>
              {activeView === 'overview' && (
                <span className="ml-auto w-2 h-2 rounded-full bg-mv-amber" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSelect('progress')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                activeView === 'progress'
                  ? 'bg-white text-mv-tealDeep shadow-sm'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <span className="w-8 h-8 rounded-lg bg-[#EEF2FC] text-[#4259A8] flex items-center justify-center shrink-0">
                <Trophy className="w-4 h-4" />
              </span>
              <span className="truncate">My Progress & Badges</span>
            </button>
          </nav>
        </div>

        {/* EXPEDITION STAGES */}
        <div>
          <div className="flex items-center justify-between px-2 mb-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
              Chapter Journey
            </p>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-mv-mint">
              {completedStages.length}/{STAGES.length}
            </span>
          </div>

          <nav className="space-y-1.5" aria-label="Chapter stages">
            {STAGES.map((stage) => {
              const Icon = STAGE_ICONS[stage.id] || BookOpen;
              const isActive = activeView === stage.id;
              const isDone = completedStages.includes(stage.id);
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelect(stage.id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition ${
                    isActive
                      ? 'bg-white text-mv-tealDeep shadow-sm'
                      : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      STAGE_TINTS[stage.id] || 'bg-mv-ice text-mv-tealDeep'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[10px] uppercase tracking-wider font-semibold ${
                        isActive ? 'text-mv-emerald' : 'text-mv-mint/80'
                      }`}
                    >
                      0{stage.order} · {stage.pillar}
                    </span>
                    <span className="block text-[13px] font-semibold leading-tight truncate">
                      {stage.title}
                    </span>
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-mv-emerald' : 'text-mv-mint'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* LEARNING ESSENTIALS echoing medhavatika.com/learn */}
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 mb-2">
            Learning Essentials
          </p>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => handleSelect('notes')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition ${
                activeView === 'notes'
                  ? 'bg-white text-mv-tealDeep shadow-sm'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <span className="w-8 h-8 rounded-lg bg-[#E6F1F6] text-[#176B87] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </span>
              <span className="truncate">EduNotes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Encouraging footer matching medhavatika.com/learn */}
      <div className="px-4 py-3.5 border-t border-white/10 bg-[#123143]">
        <p className="text-[11px] font-semibold text-mv-mint">Need a hand?</p>
        <p className="text-[11px] text-white/75 leading-snug mt-0.5">
          Every question is a chance to grow. Explore freely — science rewards curiosity.
        </p>
      </div>
    </div>
  );
}

export default function Sidebar(props) {
  return (
    <>
      {/* Desktop persistent left rail */}
      <aside className="hidden lg:block w-[276px] shrink-0 sticky top-[72px] h-[calc(100vh-72px)] border-r border-mv-tealDark z-20 no-print">
        <SidebarContent {...props} />
      </aside>

      {/* Mobile slide-over drawer */}
      {props.mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-mv-navy/60 backdrop-blur-xs"
            onClick={props.onCloseMobile}
          />
          <div className="relative w-[288px] max-w-[85vw] h-full shadow-2xl">
            <SidebarContent {...props} />
          </div>
        </div>
      )}
    </>
  );
}
