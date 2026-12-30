import { useState } from 'react';
import { CheckCircle2, Eye, Sparkles } from 'lucide-react';
import { CURIOSITY_CARDS, SPARK_REFLECTION_OPTIONS } from '../data/sparkData.js';
import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import StageHeader from '../components/StageHeader.jsx';
import StageFooterNav from '../components/StageFooterNav.jsx';
import FlightTrailSim from '../simulations/FlightTrailSim.jsx';

const CARD_ACCENTS = {
  amber: 'bg-mv-amberSoft border-mv-amber/30 text-[#9A6510]',
  coral: 'bg-mv-coralSoft border-mv-coral/30 text-mv-coral',
  emerald: 'bg-mv-mintSoft border-mv-mintBorder text-mv-emeraldDark',
  teal: 'bg-mv-ice border-mv-border text-mv-tealMid',
};

export default function SparkOfFlightStage({
  stage,
  state,
  dispatch,
  narration,
  progressPercent,
}) {
  const [openCardId, setOpenCardId] = useState(CURIOSITY_CARDS[0].id);
  const completed = state.completedStages.includes(stage.id);
  const viewed = state.spark.curiosityViewed;

  const handleOpenCard = (id) => {
    setOpenCardId(id);
    dispatch({ type: 'SPARK_VIEW_CURIOSITY', id });
  };

  const selectedRef = SPARK_REFLECTION_OPTIONS.find((o) => o.id === state.spark.reflectionPicked);

  return (
    <div>
      <StageHeader
        stage={stage}
        completed={completed}
        narration={narration}
        scriptText={NARRATION_SCRIPTS.stage1}
        muted={state.audio.muted}
        rate={state.audio.rate}
        onToggleMute={() => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { muted: !state.audio.muted } })}
        onChangeRate={(rate) => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { rate } })}
        progressPercent={progressPercent}
      />

      {/* Everyday Curiosity Board */}
      <section className="mb-6">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-emerald">
              From NCERT Curiosity Ch. 1
            </p>
            <h2 className="font-display text-xl font-extrabold text-mv-tealDeep">
              Everyday Curiosity Board
            </h2>
          </div>
          <span className="text-xs font-semibold text-mv-muted">
            {viewed.length} / {CURIOSITY_CARDS.length} explored
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CURIOSITY_CARDS.map((card) => {
            const isOpen = openCardId === card.id;
            const isSeen = viewed.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleOpenCard(card.id)}
                className={`text-left rounded-2xl border p-4 transition flex flex-col justify-between ${
                  isOpen
                    ? 'bg-mv-tealDeep text-white border-mv-tealDeep shadow-card-hover'
                    : 'bg-white text-mv-tealDeep border-mv-border hover:border-mv-emerald shadow-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        isOpen
                          ? 'bg-white/10 text-mv-mint border-white/20'
                          : CARD_ACCENTS[card.color]
                      }`}
                    >
                      {card.tag}
                    </span>
                    {isSeen ? (
                      <CheckCircle2 className={`w-4 h-4 ${isOpen ? 'text-mv-mint' : 'text-mv-emerald'}`} />
                    ) : (
                      <Eye className="w-4 h-4 opacity-50" />
                    )}
                  </div>
                  <h3 className="font-display font-bold text-sm leading-snug">{card.title}</h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded card explanation */}
        {(() => {
          const active = CURIOSITY_CARDS.find((c) => c.id === openCardId) || CURIOSITY_CARDS[0];
          return (
            <div className="mt-3 rounded-2xl bg-white border border-mv-border p-5 shadow-card grid md:grid-cols-12 gap-4">
              <div className="md:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-mv-tealMid">
                  What we notice
                </p>
                <h3 className="font-display font-bold text-lg text-mv-tealDeep mt-0.5">
                  {active.title}
                </h3>
                <p className="text-sm text-mv-slate mt-1.5 leading-relaxed">{active.preview}</p>
              </div>
              <div className="md:col-span-5 space-y-2.5">
                <div className="rounded-xl bg-mv-mintSoft border border-mv-mintBorder p-3 text-xs leading-relaxed text-mv-tealDeep">
                  <strong className="text-mv-emeraldDark">Behind the scenes:</strong>{' '}
                  {active.scienceLink}
                </div>
                <div className="rounded-xl bg-mv-ice border border-mv-border p-3 text-xs leading-relaxed text-mv-tealDeep">
                  <strong className="text-mv-tealMid">Think deeper:</strong> {active.questionPrompt}
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Core Simulation #1: Paper Plane & Butterfly Flight */}
      <section className="mb-6">
        <FlightTrailSim
          runsCount={state.spark.flightRuns.length}
          bestDistance={state.spark.bestDistance}
          onRunRecorded={(run) => dispatch({ type: 'SPARK_RECORD_FLIGHT', run })}
        />
      </section>

      {/* Quick Meaning Check */}
      <section className="rounded-2xl bg-white border border-mv-border p-5 shadow-card space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-emerald flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Quick Pulse Check
        </p>
        <h3 className="font-display font-bold text-base sm:text-lg text-mv-tealDeep">
          After testing the paper plane & everyday mysteries, which statement describes science best?
        </h3>
        <div className="grid md:grid-cols-3 gap-2.5">
          {SPARK_REFLECTION_OPTIONS.map((opt) => {
            const picked = state.spark.reflectionPicked === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => dispatch({ type: 'SPARK_SET_REFLECTION', value: opt.id })}
                className={`p-3.5 rounded-xl border text-left text-xs sm:text-[13px] font-semibold transition leading-snug ${
                  picked
                    ? opt.correct
                      ? 'bg-mv-mintSoft border-mv-emerald text-mv-tealDeep'
                      : 'bg-mv-amberSoft border-mv-amber text-[#6D4708]'
                    : 'bg-mv-mist/60 border-mv-border text-mv-slate hover:border-mv-tealMid'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {selectedRef && (
          <p
            aria-live="polite"
            className={`text-xs sm:text-sm rounded-xl p-3 border leading-relaxed ${
              selectedRef.correct
                ? 'bg-mv-mintSoft border-mv-mintBorder text-mv-emeraldDark'
                : 'bg-mv-amberSoft border-mv-amber/35 text-[#6D4708]'
            }`}
          >
            {selectedRef.feedback}
          </p>
        )}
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
