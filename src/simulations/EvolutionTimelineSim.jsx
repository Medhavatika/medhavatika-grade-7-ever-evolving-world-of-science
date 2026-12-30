import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  Wrench,
  Layers,
} from 'lucide-react';
import { TIMELINE_TRACKS } from '../data/timelineData.js';

function deterministicShuffle(track) {
  // Reproducible scrambled order so none start in [1,2,3,4]
  const m = track.milestones;
  return [m[2], m[0], m[3], m[1]];
}

export default function EvolutionTimelineSim({
  exploredTracks,
  solvedSequences,
  onExploreTrack,
  onSolveSequence,
}) {
  const [trackId, setTrackId] = useState(TIMELINE_TRACKS[0].id);
  const [mode, setMode] = useState('explore'); // 'explore' | 'sequence'
  const [selectedMilestoneId, setSelectedMilestoneId] = useState(TIMELINE_TRACKS[0].milestones[0].id);
  const [sequenceItems, setSequenceItems] = useState(() =>
    deterministicShuffle(TIMELINE_TRACKS[0])
  );
  const [checkResult, setCheckResult] = useState(null);

  const track = TIMELINE_TRACKS.find((t) => t.id === trackId) || TIMELINE_TRACKS[0];
  const activeMilestone =
    track.milestones.find((m) => m.id === selectedMilestoneId) || track.milestones[0];
  const isTrackSolved = solvedSequences.includes(track.id);

  useEffect(() => {
    onExploreTrack(track.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track.id]);

  const handleSelectTrack = (nextId) => {
    const nextTrack = TIMELINE_TRACKS.find((t) => t.id === nextId);
    setTrackId(nextId);
    setSelectedMilestoneId(nextTrack.milestones[0].id);
    setSequenceItems(deterministicShuffle(nextTrack));
    setCheckResult(null);
  };

  const moveItem = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= sequenceItems.length) return;
    setCheckResult(null);
    setSequenceItems((prev) => {
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const handleCheckOrder = () => {
    const correctFlags = sequenceItems.map((item, idx) => item.order === idx + 1);
    const correctCount = correctFlags.filter(Boolean).length;
    setCheckResult({ flags: correctFlags, correctCount });
    if (correctCount === sequenceItems.length) {
      onSolveSequence(track.id);
    }
  };

  const handleResetSequence = () => {
    setSequenceItems(deterministicShuffle(track));
    setCheckResult(null);
  };

  return (
    <div className="bg-white border border-mv-border rounded-2xl shadow-card overflow-hidden">
      {/* Top Bar */}
      <div className="px-5 py-4 border-b border-mv-borderSoft bg-mv-mist flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-indigo">
            Interactive Simulator 03
          </span>
          <h3 className="font-display font-bold text-lg text-mv-tealDeep">
            Discovery Evolution Timeline & Sequencer
          </h3>
        </div>

        <div className="inline-flex rounded-xl bg-white border border-mv-border p-1 gap-1">
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              mode === 'explore' ? 'bg-mv-tealDeep text-white' : 'text-mv-slate hover:bg-mv-mist'
            }`}
          >
            Explore Track
          </button>
          <button
            type="button"
            onClick={() => setMode('sequence')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              mode === 'sequence' ? 'bg-mv-emerald text-white' : 'text-mv-slate hover:bg-mv-mist'
            }`}
          >
            Sequence Challenge ({solvedSequences.length}/4)
          </button>
        </div>
      </div>

      {/* Track Selector */}
      <div className="px-5 pt-4 flex flex-wrap gap-2">
        {TIMELINE_TRACKS.map((t) => {
          const active = t.id === track.id;
          const solved = solvedSequences.includes(t.id);
          const explored = exploredTracks.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectTrack(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                active
                  ? 'bg-mv-tealDeep text-white border-mv-tealDeep'
                  : solved
                    ? 'bg-mv-mintSoft text-mv-emeraldDark border-mv-mintBorder'
                    : explored
                      ? 'bg-mv-ice text-mv-tealDeep border-mv-border'
                      : 'bg-white text-mv-slate border-mv-border hover:border-mv-tealMid'
              }`}
            >
              {solved ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-mv-emerald" />
              ) : (
                <Compass className="w-3.5 h-3.5" />
              )}
              {t.title}
            </button>
          );
        })}
      </div>

      <div className="p-5 space-y-5">
        {mode === 'explore' ? (
          <>
            <p className="text-xs sm:text-sm text-mv-slate">{track.tagline}</p>

            {/* Horizontal interactive timeline */}
            <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {track.milestones.map((m, idx) => {
                const isSelected = m.id === activeMilestone.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMilestoneId(m.id)}
                    className={`text-left rounded-2xl border p-4 transition flex flex-col justify-between ${
                      isSelected
                        ? 'bg-mv-tealDeep text-white border-mv-tealDeep shadow-card-hover'
                        : 'bg-mv-mist/60 text-mv-tealDeep border-mv-border hover:border-mv-emerald hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isSelected ? 'bg-mv-mint/20 text-mv-mint' : 'bg-white border border-mv-border text-mv-muted'
                          }`}
                        >
                          Step {idx + 1}
                        </span>
                        <span className={`text-[11px] font-medium ${isSelected ? 'text-white/75' : 'text-mv-muted'}`}>
                          {m.era}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-sm leading-snug">{m.title}</h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active milestone detail */}
            <div className="rounded-2xl border border-mv-border bg-mv-creamCard p-5 grid md:grid-cols-12 gap-4">
              <div className="md:col-span-7 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-mv-emerald">
                  {activeMilestone.era}
                </span>
                <h4 className="font-display font-extrabold text-xl text-mv-tealDeep">
                  {activeMilestone.title}
                </h4>
                <p className="text-sm text-mv-slate leading-relaxed">{activeMilestone.summary}</p>
              </div>
              <div className="md:col-span-5 space-y-2.5">
                <div className="rounded-xl bg-mv-ice border border-mv-border p-3 text-xs">
                  <p className="font-bold text-mv-tealDeep flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-mv-tealMid" /> Tool / Breakthrough
                  </p>
                  <p className="text-mv-slate mt-1">{activeMilestone.tool}</p>
                </div>
                <div className="rounded-xl bg-mv-mintSoft border border-mv-mintBorder p-3 text-xs">
                  <p className="font-bold text-mv-emeraldDark flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> What It Unlocked Next
                  </p>
                  <p className="text-mv-tealDeep mt-1">{activeMilestone.enabledNext}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-mv-mist border border-mv-border px-4 py-3 text-xs text-mv-slate">
              <span>
                <strong className="text-mv-tealDeep">Big Connection:</strong>{' '}
                {track.connectionInsight}
              </span>
              <button
                type="button"
                onClick={() => setMode('sequence')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-mv-emerald text-white font-semibold hover:bg-mv-emeraldDark transition shrink-0"
              >
                Try Sequence Challenge <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-mv-slate">
                Arrange <strong>{track.title}</strong> from <strong>earliest (1)</strong> to{' '}
                <strong>most recent (4)</strong> using the arrows. Solve at least <strong>2 tracks</strong>!
              </p>
              {isTrackSolved && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-mv-mintSoft text-mv-emeraldDark border border-mv-mintBorder">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Track Mastered
                </span>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {sequenceItems.map((item, idx) => {
                const flag = checkResult ? checkResult.flags[idx] : null;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
                      flag === true
                        ? 'bg-mv-mintSoft border-mv-emerald'
                        : flag === false
                          ? 'bg-mv-amberSoft border-mv-amber'
                          : 'bg-white border-mv-border'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="w-7 h-7 rounded-full bg-mv-tealDeep text-white text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        {flag === true && <CheckCircle2 className="w-4 h-4 text-mv-emerald" />}
                      </div>
                      <h4 className="font-display font-bold text-sm text-mv-tealDeep leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-mv-slate mt-1.5 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-mv-borderSoft">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, -1)}
                        aria-label={`Move ${item.title} earlier`}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg border border-mv-border bg-mv-mist text-xs font-semibold text-mv-tealDeep hover:bg-white disabled:opacity-35"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Earlier
                      </button>
                      <button
                        type="button"
                        disabled={idx === sequenceItems.length - 1}
                        onClick={() => moveItem(idx, 1)}
                        aria-label={`Move ${item.title} later`}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg border border-mv-border bg-mv-mist text-xs font-semibold text-mv-tealDeep hover:bg-white disabled:opacity-35"
                      >
                        Later <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCheckOrder}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition"
              >
                <Sparkles className="w-4 h-4" /> Check Timeline Order
              </button>
              <button
                type="button"
                onClick={handleResetSequence}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-mv-border text-sm font-semibold text-mv-tealDeep hover:bg-mv-mist transition"
              >
                <RotateCcw className="w-4 h-4" /> Shuffle Again
              </button>
            </div>

            {checkResult && (
              <div
                aria-live="polite"
                className={`rounded-xl border p-4 text-sm ${
                  checkResult.correctCount === 4
                    ? 'bg-mv-mintSoft border-mv-mintBorder text-mv-tealDeep'
                    : 'bg-mv-amberSoft border-mv-amber/35 text-[#6D4708]'
                }`}
              >
                {checkResult.correctCount === 4 ? (
                  <>
                    <p className="font-display font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-mv-emerald" /> Exact chronological order!
                    </p>
                    <p className="text-xs sm:text-[13px] mt-1 leading-relaxed">
                      {track.connectionInsight}
                    </p>
                  </>
                ) : (
                  <p className="text-xs sm:text-[13px]">
                    <strong>{checkResult.correctCount} of 4</strong> cards are in the right spot
                    (green = correct, amber = try moving). Think about which simple tool had to
                    exist <em>before</em> the more complex one!
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
