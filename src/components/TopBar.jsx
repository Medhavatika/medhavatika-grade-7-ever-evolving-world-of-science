import { Menu, Volume2, VolumeX, Globe, Trophy, RotateCcw } from 'lucide-react';
import { CHAPTER_META, STAGES } from '../data/chapterConfig.js';

export default function TopBar({
  activeView,
  xp,
  progressPercent,
  muted,
  onToggleMute,
  onOpenMobileMenu,
  onNavigate,
  onRequestReset,
}) {
  const currentStage = STAGES.find((s) => s.id === activeView);
  const viewLabel =
    activeView === 'overview'
      ? 'Overview'
      : activeView === 'notes'
        ? 'EduNotes'
        : activeView === 'progress'
          ? 'My Progress'
          : currentStage
            ? currentStage.title
            : 'Chapter';

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-white border-b border-mv-border px-4 sm:px-6 flex items-center justify-between gap-3 no-print">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open chapter menu"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-mv-border text-mv-tealDeep hover:bg-mv-mist shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* MedhāVatika logo emblem */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2.5 text-left shrink-0"
        >
          <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
            <rect width="40" height="40" rx="10" fill="#EFF8F4" />
            <path
              d="M8 25 C12 14, 17 12, 20 18 C23 12, 28 14, 32 25 C27 23, 23 25, 20 29 C17 25, 13 23, 8 25 Z"
              fill="#176B87"
            />
            <path
              d="M12 19 C14 11, 18 10, 20 15 C22 10, 26 11, 28 19"
              stroke="#2E9B70"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="20" cy="11" r="2.2" fill="#E09F2D" />
          </svg>
          <div className="leading-tight hidden sm:block">
            <span className="block font-display font-extrabold text-[15px] text-mv-tealDeep tracking-tight">
              MedhāVatika
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-mv-emerald">
              {CHAPTER_META.suite} · {CHAPTER_META.grade}
            </span>
          </div>
        </button>

        {/* Pipe-separated breadcrumb echoing medhavatika.com header */}
        <div className="hidden md:flex items-center gap-2.5 pl-3 ml-1 border-l border-mv-border text-xs text-mv-muted min-w-0">
          <span className="shrink-0 font-medium text-mv-slate">Science</span>
          <span className="text-mv-border">/</span>
          <span className="shrink-0 truncate max-w-[190px]">Ch. 1: Ever-Evolving Science</span>
          <span className="text-mv-border">/</span>
          <span className="font-semibold text-mv-tealDeep truncate">{viewLabel}</span>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('progress')}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-mv-mintSoft border border-mv-mintBorder text-xs font-semibold text-mv-emeraldDark hover:bg-mv-mint/40 transition"
          title="View progress and badges"
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>{xp} XP</span>
          <span className="text-mv-emerald/50">·</span>
          <span>{progressPercent}%</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-mv-border text-mv-tealDeep hover:bg-mv-mist transition"
          aria-label={muted ? 'Unmute narration' : 'Mute narration'}
          title={muted ? 'Unmute narration' : 'Mute narration'}
        >
          {muted ? <VolumeX className="w-4 h-4 text-mv-coral" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onRequestReset}
          className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-mv-border text-mv-muted hover:text-mv-coral hover:border-mv-coral/40 hover:bg-mv-coralSoft transition"
          aria-label="Reset chapter progress"
          title="Reset progress"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <div
          className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-mv-border text-xs font-medium text-mv-slate bg-mv-mist"
          title="English active in this module; content architecture is localization-ready."
        >
          <Globe className="w-3.5 h-3.5 text-mv-tealMid" />
          <span>EN</span>
        </div>
      </div>
    </header>
  );
}
