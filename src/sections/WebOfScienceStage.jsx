import { BookOpen } from 'lucide-react';
import { GRADE7_ROADMAP } from '../data/webData.js';
import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import StageHeader from '../components/StageHeader.jsx';
import StageFooterNav from '../components/StageFooterNav.jsx';
import ScienceWebSim from '../simulations/ScienceWebSim.jsx';

const BRANCH_TAG = {
  Physics: 'bg-[#E6F1F6] text-[#17556F]',
  Chemistry: 'bg-[#FEF6E4] text-[#9A6510]',
  Biology: 'bg-[#E6F6EE] text-[#1E7552]',
  'Earth & Space': 'bg-[#EEF2FC] text-[#364A8E]',
};

export default function WebOfScienceStage({ stage, state, dispatch, narration, progressPercent }) {
  const completed = state.completedStages.includes(stage.id);

  return (
    <div>
      <StageHeader
        stage={stage}
        completed={completed}
        narration={narration}
        scriptText={NARRATION_SCRIPTS.stage2}
        muted={state.audio.muted}
        rate={state.audio.rate}
        onToggleMute={() => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { muted: !state.audio.muted } })}
        onChangeRate={(rate) => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { rate } })}
        progressPercent={progressPercent}
      />

      <section className="mb-6">
        <ScienceWebSim
          solvedIds={state.web.solvedPhenomena}
          onSolvePhenomenon={(id) => dispatch({ type: 'WEB_SOLVE_PHENOMENON', id })}
        />
      </section>

      {/* NCERT Grade 7 Curiosity Full Roadmap Preview */}
      <section className="rounded-2xl bg-white border border-mv-border p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-tealMid flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Your Year Ahead
            </p>
            <h3 className="font-display text-lg font-extrabold text-mv-tealDeep">
              Grade 7 Curiosity Chapter Roadmap (Ch. 02 – Ch. 12)
            </h3>
          </div>
          <span className="text-xs text-mv-muted">All topics connect back to Ch. 01</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {GRADE7_ROADMAP.map((item) => (
            <div
              key={item.ch}
              className="rounded-xl border border-mv-border bg-mv-mist/60 px-3.5 py-2.5 flex items-start gap-2.5"
            >
              <span className="font-display font-extrabold text-xs text-mv-emerald bg-mv-mintSoft border border-mv-mintBorder rounded-lg px-2 py-1 shrink-0">
                {item.ch}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-mv-tealDeep leading-snug">{item.name}</p>
                <span
                  className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    BRANCH_TAG[item.branch] || 'bg-mv-ice text-mv-tealDeep'
                  }`}
                >
                  {item.branch}
                </span>
              </div>
            </div>
          ))}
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
