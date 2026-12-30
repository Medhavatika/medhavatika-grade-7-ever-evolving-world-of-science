import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { STAGES } from '../data/chapterConfig.js';

export default function StageFooterNav({ currentStageId, isCompleted, onNavigate, onMarkComplete }) {
  const idx = STAGES.findIndex((s) => s.id === currentStageId);
  const prevStage = idx > 0 ? STAGES[idx - 1] : null;
  const nextStage = idx >= 0 && idx < STAGES.length - 1 ? STAGES[idx + 1] : null;

  return (
    <div className="mt-8 pt-6 border-t border-mv-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 no-print">
      <button
        type="button"
        onClick={() => onNavigate(prevStage ? prevStage.id : 'overview')}
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-mv-border text-sm font-semibold text-mv-tealDeep hover:border-mv-emerald hover:bg-mv-mintSoft/50 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{prevStage ? prevStage.title : 'Chapter Overview'}</span>
      </button>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        {!isCompleted && onMarkComplete && (
          <button
            type="button"
            onClick={onMarkComplete}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-mv-mintSoft border border-mv-mintBorder text-sm font-semibold text-mv-emeraldDark hover:bg-mv-mint/40 transition"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Mark Stage Complete</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onNavigate(nextStage ? nextStage.id : 'progress')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-semibold shadow-pill hover:bg-mv-emeraldDark transition"
        >
          <span>{nextStage ? `Next: ${nextStage.title}` : 'View Progress & Badges'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
