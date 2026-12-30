import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Lightbulb,
  Network,
  Wind,
  Award,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { CHAPTER_META, PILLAR_STYLES, STAGES } from '../data/chapterConfig.js';
import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import AudioNarratorBar from '../components/AudioNarratorBar.jsx';
import FlightTrailMotif from '../components/FlightTrailMotif.jsx';
import { cardFadeUp } from '../animations/motionPresets.js';

const STAGE_ICONS = {
  'spark-of-flight': Wind,
  'web-of-science': Network,
  'shifting-horizons': Compass,
  'inquiry-workbench': FlaskConical,
  'future-builders': Lightbulb,
  'explorers-log': Award,
};

export default function OverviewHero({
  completedStages,
  progressPercent,
  xp,
  badgesCount,
  narration,
  muted,
  rate,
  onToggleMute,
  onChangeRate,
  onNavigate,
}) {
  const nextStage =
    STAGES.find((s) => !completedStages.includes(s.id)) || STAGES[0];

  return (
    <div className="space-y-8">
      {/* Flagship MedhaLab Hero Card */}
      <section className="mv-hero-gradient rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-card">
        {/* Decorative subtle orbit rings & flight trail */}
        <div
          aria-hidden="true"
          className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full border border-mv-mint/15 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full border border-mv-mint/20 pointer-events-none"
        />
        <div className="hidden lg:block absolute right-8 top-10 w-80 opacity-80">
          <FlightTrailMotif progress={Math.max(progressPercent, 22)} className="w-full text-white" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-mv-mint mb-3">
            <span className="w-5 h-px bg-mv-mint" />
            MedhaLab™ · Grade 7 Science · Chapter 01
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight">
            The <span className="text-mv-mint">Ever-Evolving</span> World of Science
          </h1>

          <p className="text-sm sm:text-base text-white/85 mt-4 leading-relaxed max-w-2xl">
            {CHAPTER_META.tagline} Become an active science explorer across 6 interactive
            expedition stages featuring working simulations, fair-test labs, evolving timelines, and
            real-world innovation challenges.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(nextStage.id)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-mv-mint text-mv-navy text-sm font-bold hover:bg-white transition shadow-lg"
            >
              <span>
                {completedStages.length === 0
                  ? 'Start Chapter Journey'
                  : completedStages.length === STAGES.length
                    ? 'Revisit Explorer’s Log'
                    : `Continue: ${nextStage.title}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Open EduNotes</span>
            </button>
          </div>

          <div className="mt-6 max-w-xl">
            <AudioNarratorBar
              compact
              narration={narration}
              scriptKey="overview"
              scriptText={NARRATION_SCRIPTS.overview}
              label="Play welcome guide"
              muted={muted}
              rate={rate}
              onToggleMute={onToggleMute}
              onChangeRate={onChangeRate}
            />
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-6 text-xs text-white/80">
            <div>
              <span className="block font-display text-xl font-extrabold text-white">06</span>
              Interactive Stages
            </div>
            <div>
              <span className="block font-display text-xl font-extrabold text-white">07</span>
              Hands-on Simulations
            </div>
            <div>
              <span className="block font-display text-xl font-extrabold text-mv-mint">
                {badgesCount}/6
              </span>
              Badges Earned
            </div>
            <div>
              <span className="block font-display text-xl font-extrabold text-[#F7D774]">{xp}</span>
              Explorer XP
            </div>
          </div>
        </div>
      </section>

      {/* Learn -> Understand -> Apply -> Grow Framework Strip */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Learn', desc: 'Spark curiosity via flight & observation', tone: 'Learn' },
          { label: 'Understand', desc: 'Connect branches & evolving timelines', tone: 'Understand' },
          { label: 'Apply', desc: 'Run fair-test labs & design solutions', tone: 'Apply' },
          { label: 'Grow', desc: 'Review EduNotes, quiz & curiosity log', tone: 'Grow' },
        ].map((item) => {
          const st = PILLAR_STYLES[item.tone];
          return (
            <div
              key={item.label}
              className="bg-white border border-mv-border rounded-2xl p-4 shadow-card flex items-start gap-3"
            >
              <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${st.dot}`} />
              <div>
                <p className="font-display font-bold text-sm text-mv-tealDeep">{item.label}</p>
                <p className="text-xs text-mv-muted mt-0.5 leading-snug">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Chapter Journey Card Grid (echoing medhavatika.com/learn clean white cards) */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mv-emerald">
              {CHAPTER_META.curriculum}
            </p>
            <h2 className="font-display text-2xl font-extrabold text-mv-tealDeep mt-0.5">
              Choose a Stage to Explore
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mv-slate">
            <Sparkles className="w-3.5 h-3.5 text-mv-emerald" /> All stages open for free exploration
          </span>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {STAGES.map((stage, i) => {
            const Icon = STAGE_ICONS[stage.id] || Wind;
            const pillar = PILLAR_STYLES[stage.pillar];
            const isDone = completedStages.includes(stage.id);

            return (
              <motion.button
                key={stage.id}
                type="button"
                custom={i}
                variants={cardFadeUp}
                initial="initial"
                animate="animate"
                onClick={() => onNavigate(stage.id)}
                className={`group text-left rounded-2xl border p-5 bg-white shadow-card hover:shadow-card-hover hover:border-mv-emerald transition flex flex-col justify-between min-h-[188px] ${
                  isDone ? 'border-mv-mintBorder bg-mv-mintSoft/30' : 'border-mv-border'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${pillar.bg} ${pillar.text} ${pillar.border}`}
                    >
                      0{stage.order} · {pillar.label}
                    </span>
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-mv-emerald" />
                    ) : (
                      <span className="text-[11px] font-semibold text-mv-muted">
                        +{stage.xpReward} XP
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-mv-ice text-mv-tealMid flex items-center justify-center shrink-0 group-hover:bg-mv-emerald group-hover:text-white transition">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base text-mv-tealDeep group-hover:text-mv-emeraldDark transition">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-mv-slate mt-1 leading-relaxed">
                        {stage.shortDesc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-mv-borderSoft flex items-center justify-between text-xs font-semibold">
                  <span className="text-mv-muted">{stage.duration}</span>
                  <span className="inline-flex items-center gap-1 text-mv-emerald group-hover:translate-x-0.5 transition">
                    {isDone ? 'Replay Stage' : 'Enter Stage'} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
