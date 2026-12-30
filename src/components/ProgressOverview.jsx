import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FlaskConical,
  Lightbulb,
  Network,
  RotateCcw,
  Trophy,
  Wind,
} from 'lucide-react';
import { BADGES, STAGES } from '../data/chapterConfig.js';

const ICON_MAP = { Wind, Network, Compass, FlaskConical, Lightbulb, Award };

export default function ProgressOverview({ state, progressPercent, onNavigate, onRequestReset }) {
  return (
    <div className="space-y-6">
      <div className="mv-hero-gradient rounded-2xl p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-mv-mint">
            MedhaLab™ Explorer Portfolio
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1 flex items-center gap-2.5">
            <Trophy className="w-7 h-7 text-[#F4C95D]" /> My Progress & Badges
          </h1>
          <p className="text-sm text-white/85 mt-1.5">
            Your experiments, quiz scores, and curiosity log are saved automatically on this device.
          </p>
        </div>

        <div className="flex items-center gap-5 bg-white/10 border border-white/20 rounded-2xl px-5 py-4">
          <div className="text-center">
            <span className="block font-display text-2xl font-extrabold text-mv-mint">
              {progressPercent}%
            </span>
            <span className="text-[11px] text-white/75">Complete</span>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <span className="block font-display text-2xl font-extrabold text-[#F7D774]">
              {state.xp}
            </span>
            <span className="text-[11px] text-white/75">Explorer XP</span>
          </div>
          <div className="w-px h-10 bg-white/20" />
          <div className="text-center">
            <span className="block font-display text-2xl font-extrabold text-white">
              {state.badges.length}/6
            </span>
            <span className="text-[11px] text-white/75">Badges</span>
          </div>
        </div>
      </div>

      {/* Badges Gallery */}
      <section>
        <h2 className="font-display text-xl font-extrabold text-mv-tealDeep mb-3">
          Exploration Badges
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const unlocked = state.badges.includes(badge.id);
            const Icon = ICON_MAP[badge.icon] || Award;
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 transition flex items-start gap-4 ${
                  unlocked
                    ? 'bg-white border-mv-emerald shadow-card'
                    : 'bg-mv-mist/60 border-mv-border opacity-75'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked
                      ? 'bg-mv-mintSoft text-mv-emeraldDark border border-mv-mintBorder'
                      : 'bg-white text-mv-muted border border-mv-border'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-sm text-mv-tealDeep">
                      {badge.name}
                    </h3>
                    {unlocked && <CheckCircle2 className="w-4 h-4 text-mv-emerald shrink-0" />}
                  </div>
                  <p className="text-xs text-mv-slate mt-1 leading-relaxed">{badge.description}</p>
                  {!unlocked && (
                    <button
                      type="button"
                      onClick={() => onNavigate(badge.stageId)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-mv-emerald mt-2 hover:underline"
                    >
                      Go earn badge <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stage Checklist */}
      <section className="bg-white border border-mv-border rounded-2xl p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="font-display text-lg font-extrabold text-mv-tealDeep">
            Stage-by-Stage Checklist
          </h2>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-mv-coral hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset All Progress
          </button>
        </div>

        <div className="divide-y divide-mv-borderSoft">
          {STAGES.map((stage) => {
            const done = state.completedStages.includes(stage.id);
            return (
              <div key={stage.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${done ? 'text-mv-emerald' : 'text-mv-border'}`}
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-mv-tealDeep truncate">
                      0{stage.order}. {stage.title}
                    </p>
                    <p className="text-xs text-mv-muted truncate">{stage.shortDesc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(stage.id)}
                  className="text-xs font-bold text-mv-tealMid hover:text-mv-emerald shrink-0"
                >
                  {done ? 'Review' : 'Start'} →
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
