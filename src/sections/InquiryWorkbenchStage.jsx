import { useState } from 'react';
import { CheckCircle2, Droplets, Flame, Zap } from 'lucide-react';
import { NARRATION_SCRIPTS } from '../data/narrationScripts.js';
import StageHeader from '../components/StageHeader.jsx';
import StageFooterNav from '../components/StageFooterNav.jsx';
import TurmericLabSim from '../simulations/TurmericLabSim.jsx';
import TorchCircuitSim from '../simulations/TorchCircuitSim.jsx';
import CoolingTeaLabSim from '../simulations/CoolingTeaLabSim.jsx';

const LAB_TABS = [
  { id: 'turmeric', label: 'Lab A · Turmeric Clue', icon: Droplets },
  { id: 'torch', label: 'Lab B · Silent Torch', icon: Zap },
  { id: 'cooling', label: 'Lab C · Cooling Tea', icon: Flame },
];

export default function InquiryWorkbenchStage({
  stage,
  state,
  dispatch,
  narration,
  progressPercent,
}) {
  const [activeLab, setActiveLab] = useState('turmeric');
  const completed = state.completedStages.includes(stage.id);
  const doneLabs = state.workbench.completedLabs;

  return (
    <div>
      <StageHeader
        stage={stage}
        completed={completed}
        narration={narration}
        scriptText={NARRATION_SCRIPTS.stage4}
        muted={state.audio.muted}
        rate={state.audio.rate}
        onToggleMute={() => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { muted: !state.audio.muted } })}
        onChangeRate={(rate) => dispatch({ type: 'SET_AUDIO_PREFS', prefs: { rate } })}
        progressPercent={progressPercent}
      />

      {/* Scientific Inquiry Cycle Strip */}
      <div className="mb-5 rounded-2xl bg-white border border-mv-border p-4 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-amber">
            The 5-Step Fair Test Cycle
          </span>
          <span className="text-xs font-bold text-mv-emeraldDark bg-mv-mintSoft border border-mv-mintBorder rounded-full px-2.5 py-0.5">
            {doneLabs.length}/3 Labs Complete (Complete ≥ 2 to pass)
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs font-semibold">
          {['1. Observe', '2. Predict', '3. Fair Test', '4. Evidence', '5. Conclude'].map((step) => (
            <div
              key={step}
              className="rounded-xl bg-mv-mist border border-mv-borderSoft py-2 px-2 text-mv-tealDeep"
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      {/* Lab Switcher + Active Workbench */}
      <div className="bg-white border border-mv-border rounded-2xl shadow-card overflow-hidden">
        <div className="flex flex-wrap border-b border-mv-border bg-mv-mist p-2 gap-2">
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeLab === tab.id;
            const done = doneLabs.includes(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveLab(tab.id)}
                className={`flex-1 min-w-[155px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  active
                    ? 'bg-mv-tealDeep text-white shadow-sm'
                    : done
                      ? 'bg-mv-mintSoft text-mv-emeraldDark border border-mv-mintBorder'
                      : 'bg-white text-mv-slate border border-mv-border hover:border-mv-emerald'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
                {done && <CheckCircle2 className="w-4 h-4 shrink-0 text-mv-emerald" />}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          {activeLab === 'turmeric' && (
            <TurmericLabSim
              completed={doneLabs.includes('turmeric')}
              onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'turmeric' })}
            />
          )}
          {activeLab === 'torch' && (
            <TorchCircuitSim
              completed={doneLabs.includes('torch')}
              onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'torch' })}
            />
          )}
          {activeLab === 'cooling' && (
            <CoolingTeaLabSim
              completed={doneLabs.includes('cooling')}
              onComplete={() => dispatch({ type: 'WORKBENCH_COMPLETE_LAB', labId: 'cooling' })}
            />
          )}
        </div>
      </div>

      <StageFooterNav
        currentStageId={stage.id}
        isCompleted={completed}
        onNavigate={(view) => dispatch({ type: 'SET_VIEW', view })}
        onMarkComplete={() => dispatch({ type: 'COMPLETE_STAGE_MANUAL', stageId: stage.id })}
      />
    </div>
  );
}
