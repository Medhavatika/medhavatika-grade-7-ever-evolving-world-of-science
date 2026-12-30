import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import StageHeader from '../components/StageHeader.jsx';
import StageFooterNav from '../components/StageFooterNav.jsx';
import EvolutionTimelineSim from '../simulations/EvolutionTimelineSim.jsx';

export default function ShiftingHorizonsStage({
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
        scriptText={NARRATION_SCRIPTS.stage3}
        muted={state.audio.muted}
        rate={state.audio.rate}
        onToggleMute={() => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { muted: !state.audio.muted } })}
        onChangeRate={(rate) => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { rate } })}
        progressPercent={progressPercent}
      />

      <EvolutionTimelineSim
        exploredTracks={state.timeline.exploredTracks}
        solvedSequences={state.timeline.solvedSequences}
        onExploreTrack={(trackId) => dispatch({ type: 'TIMELINE_EXPLORE_TRACK', trackId })}
        onSolveSequence={(trackId) => dispatch({ type: 'TIMELINE_SOLVE_SEQUENCE', trackId })}
      />

      <StageFooterNav
        currentStageId={stage.id}
        isCompleted={completed}
        onNavigate={(view) => dispatch({ type: 'SET_VIEW', view })}
        onMarkComplete={() => dispatch({ type: 'COMPLETE_STAGE_MANUAL', stageId: stage.id })}
      />
    </div>
  );
}
