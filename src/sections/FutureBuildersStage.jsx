import { Bot, Cpu, Dna, Leaf, Orbit } from 'lucide-react';
import { FRONTIERS_CARDS } from '../data/futureData.js';
import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import StageHeader from '../components/StageHeader.jsx';
import StageFooterNav from '../components/StageFooterNav.jsx';
import InnovationChallengeSim from '../simulations/InnovationChallengeSim.jsx';

const FRONTIER_ICONS = {
  ai: Cpu,
  robotics: Bot,
  space: Orbit,
  biotech: Dna,
  'green-tech': Leaf,
};

export default function FutureBuildersStage({
  stage,
  state,
  dispatch,
  narration,
  progressPercent,
}) {
  const completed = state.completedStages.includes(stage.id);

  return (
    <div>
      <StageHeader
        stage={stage}
        completed={completed}
        narration={narration}
        scriptText={NARRATION_SCRIPTS.stage5}
        muted={state.audio.muted}
        rate={state.audio.rate}
        onToggleMute={() => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { muted: !state.audio.muted } })}
        onChangeRate={(rate) => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { rate } })}
        progressPercent={progressPercent}
      />

      <section className="mb-6">
        <InnovationChallengeSim
          completedIds={state.future.completedChallenges}
          bestScores={state.future.bestScores}
          onRecordChallenge={(challengeId, score) =>
            dispatch({ type: 'FUTURE_RECORD_CHALLENGE', challengeId, score })
          }
        />
      </section>

      {/* Frontiers of Tomorrow Explorer Cards */}
      <section>
        <div className="mb-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-tealMid">
            Connecting Today’s Classroom to Tomorrow
          </p>
          <h3 className="font-display text-xl font-extrabold text-mv-tealDeep">
            Frontiers of Tomorrow
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {FRONTIERS_CARDS.map((card) => {
            const Icon = FRONTIER_ICONS[card.id] || Leaf;
            return (
              <div
                key={card.id}
                className="bg-white border border-mv-border rounded-2xl p-4 shadow-card flex flex-col justify-between"
              >
                <div>
                  <span className="w-9 h-9 rounded-xl bg-mv-mintSoft text-mv-emeraldDark flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h4 className="font-display font-bold text-sm text-mv-tealDeep leading-snug">
                    {card.title}
                  </h4>
                  <p className="text-xs text-mv-slate mt-1.5 leading-relaxed">{card.summary}</p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-mv-borderSoft text-[10px] font-bold uppercase tracking-wider text-mv-tealMid">
                  G7 Link: {card.g7Link}
                </p>
              </div>
            );
          })}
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
