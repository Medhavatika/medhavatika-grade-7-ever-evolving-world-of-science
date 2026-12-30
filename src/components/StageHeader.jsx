import { CheckCircle2, Clock } from 'lucide-react';
import { PILLAR_STYLES } from '../data/chapterConfig.js';
import AudioNarratorBar from './AudioNarratorBar.jsx';
import FlightTrailMotif from './FlightTrailMotif.jsx';

export default function StageHeader({
  stage,
  completed,
  narration,
  scriptText,
  muted,
  rate,
  onToggleMute,
  onChangeRate,
  progressPercent,
}) {
  const pillar = PILLAR_STYLES[stage.pillar] || PILLAR_STYLES.Learn;

  return (
    <div className="mv-hero-gradient rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-card mb-6">
      <div className="absolute -right-8 -top-6 w-72 opacity-60 hidden md:block">
        <FlightTrailMotif progress={progressPercent} className="w-full text-white" />
      </div>

      <div className="relative z-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-mv-mint">
            <span className="w-1.5 h-1.5 rounded-full bg-mv-mint" />
            Stage 0{stage.order} · {pillar.label}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-white/80 bg-white/10 border border-white/15 rounded-full px-2.5 py-0.5">
            <Clock className="w-3 h-3" /> {stage.duration}
          </span>
          <span className="text-xs font-semibold text-mv-mint bg-mv-mint/15 border border-mv-mint/30 rounded-full px-2.5 py-0.5">
            +{stage.xpReward} XP
          </span>
          {completed && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold bg-mv-emerald text-white rounded-full px-2.5 py-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completed
            </span>
          )}
        </div>

        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
          {stage.title}
        </h1>
        <p className="text-sm sm:text-base text-white/85 mt-2.5 leading-relaxed max-w-2xl">
          {stage.objective}
        </p>

        <div className="mt-5 max-w-xl">
          <AudioNarratorBar
            compact
            narration={narration}
            scriptKey={stage.narrationKey}
            scriptText={scriptText}
            label="Listen to stage guide"
            muted={muted}
            rate={rate}
            onToggleMute={onToggleMute}
            onChangeRate={onChangeRate}
          />
        </div>
      </div>
    </div>
  );
}
