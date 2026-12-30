import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles, BookOpen } from 'lucide-react';
import { SCIENCE_BRANCHES, WEB_PHENOMENA } from '../data/webData.js';

const CENTER_X = 320;
const CENTER_Y = 170;

export default function ScienceWebSim({ solvedIds, onSolvePhenomenon }) {
  const [activeId, setActiveId] = useState(WEB_PHENOMENA[0].id);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const active = WEB_PHENOMENA.find((p) => p.id === activeId) || WEB_PHENOMENA[0];
  const isSolved = solvedIds.includes(active.id);

  const handleSelectPhenomenon = (id) => {
    setActiveId(id);
    const already = solvedIds.includes(id);
    const target = WEB_PHENOMENA.find((p) => p.id === id);
    setSelectedBranches(already && target ? target.branches : []);
    setFeedback(null);
    setShowHint(false);
  };

  const handleToggleBranch = (branchId) => {
    if (isSolved) return;
    setFeedback(null);

    setSelectedBranches((prev) => {
      if (prev.includes(branchId)) return prev.filter((b) => b !== branchId);
      if (prev.length >= 2) return [prev[1], branchId];
      return [...prev, branchId];
    });
  };

  const handleCheck = () => {
    if (selectedBranches.length < 2) {
      setFeedback({
        type: 'warn',
        text: 'Select 2 science branches on the web to connect this phenomenon.',
      });
      return;
    }

    const correctSet = new Set(active.branches);
    const matches = selectedBranches.filter((b) => correctSet.has(b)).length;

    if (matches === 2) {
      onSolvePhenomenon(active.id);
      setFeedback({
        type: 'success',
        text: active.explanation,
      });
    } else if (matches === 1) {
      setFeedback({
        type: 'warn',
        text: 'One branch is spot on! Look closely at the second part of the mystery and try swapping one branch.',
      });
    } else {
      setFeedback({
        type: 'error',
        text: 'Not quite those two. Ask yourself: what is moving, changing, alive, or happening on Earth/sky here?',
      });
    }
  };

  const handleReset = () => {
    setSelectedBranches([]);
    setFeedback(null);
    setShowHint(false);
  };

  const displayBranches = isSolved ? active.branches : selectedBranches;

  return (
    <div className="bg-white border border-mv-border rounded-2xl shadow-card overflow-hidden">
      <div className="px-5 py-4 border-b border-mv-borderSoft bg-mv-mist flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mv-tealMid">
            Interactive Simulator 02
          </span>
          <h3 className="font-display font-bold text-lg text-mv-tealDeep">
            Interconnected Science Web Connector
          </h3>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-mv-mintSoft text-mv-emeraldDark border border-mv-mintBorder">
          {solvedIds.length} / {WEB_PHENOMENA.length} Connected
        </span>
      </div>

      {/* Phenomenon Tabs */}
      <div className="px-5 pt-4 flex flex-wrap gap-2">
        {WEB_PHENOMENA.map((item) => {
          const done = solvedIds.includes(item.id);
          const current = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectPhenomenon(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                current
                  ? 'bg-mv-tealDeep text-white border-mv-tealDeep shadow-sm'
                  : done
                    ? 'bg-mv-mintSoft text-mv-emeraldDark border-mv-mintBorder hover:bg-mv-mint/40'
                    : 'bg-white text-mv-slate border-mv-border hover:border-mv-tealMid'
              }`}
            >
              {done && <CheckCircle2 className="w-3.5 h-3.5" />}
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="p-5 grid lg:grid-cols-12 gap-6 items-center">
        {/* Interactive SVG Web */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-mv-border bg-gradient-to-br from-[#F5FAFC] to-[#F8F7F2] p-2">
            <svg
              viewBox="0 0 640 340"
              className="w-full h-auto block"
              role="group"
              aria-label="Science branch connector map"
            >
              {/* Subtle guide lines */}
              {SCIENCE_BRANCHES.map((branch) => {
                const isOn = displayBranches.includes(branch.id);
                return (
                  <g key={`line-${branch.id}`}>
                    <line
                      x1={CENTER_X}
                      y1={CENTER_Y}
                      x2={branch.x}
                      y2={branch.y}
                      stroke={isOn ? branch.color : '#CBD9DF'}
                      strokeWidth={isOn ? 4 : 2}
                      strokeDasharray={isOn ? 'none' : '6 6'}
                      strokeLinecap="round"
                    />
                    {isOn && (
                      <motion.circle
                        r="5"
                        fill={branch.color}
                        initial={{ cx: branch.x, cy: branch.y }}
                        animate={{ cx: CENTER_X, cy: CENTER_Y }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Center phenomenon node */}
              <g>
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="64"
                  fill={isSolved ? '#2E9B70' : '#173B50'}
                  stroke="#A8E6C3"
                  strokeWidth="4"
                />
                <foreignObject x={CENTER_X - 54} y={CENTER_Y - 40} width="108" height="80">
                  <div className="w-full h-full flex flex-col items-center justify-center text-center text-white px-1">
                    <span className="text-[8px] uppercase tracking-widest text-mv-mint font-bold">
                      Mystery
                    </span>
                    <span className="text-[11px] font-bold leading-tight mt-0.5">
                      {active.title}
                    </span>
                  </div>
                </foreignObject>
              </g>

              {/* Clickable Branch Nodes */}
              {SCIENCE_BRANCHES.map((branch) => {
                const isOn = displayBranches.includes(branch.id);
                return (
                  <g
                    key={branch.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isOn}
                    aria-label={`${branch.name}: ${branch.subtitle}`}
                    onClick={() => handleToggleBranch(branch.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleToggleBranch(branch.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={branch.x - 95}
                      y={branch.y - 36}
                      width="190"
                      height="72"
                      rx="16"
                      fill={isOn ? branch.color : '#ffffff'}
                      stroke={branch.color}
                      strokeWidth={isOn ? 3 : 2}
                    />
                    <text
                      x={branch.x}
                      y={branch.y - 6}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill={isOn ? '#ffffff' : '#173B50'}
                    >
                      {branch.name}
                    </text>
                    <text
                      x={branch.x}
                      y={branch.y + 14}
                      textAnchor="middle"
                      fontSize="10"
                      fill={isOn ? 'rgba(255,255,255,0.9)' : '#596B78'}
                    >
                      {branch.subtitle}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="text-[11px] text-mv-muted mt-2 text-center">
            Click (or press Enter on) <strong>2 branches</strong> above to connect them to the mystery in the center.
          </p>
        </div>

        {/* Right Side Scenario & Feedback */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-mv-border bg-mv-mist p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-mv-tealMid mb-1">
              Everyday Mystery
            </p>
            <h4 className="font-display font-bold text-base text-mv-tealDeep">{active.title}</h4>
            <p className="text-sm text-mv-slate mt-1.5 leading-relaxed">{active.scenario}</p>
            <div className="mt-3 pt-3 border-t border-mv-border flex items-center justify-between text-xs">
              <span className="text-mv-muted">Selected branches:</span>
              <span className="font-semibold text-mv-tealDeep">
                {displayBranches.length
                  ? displayBranches
                      .map((id) => SCIENCE_BRANCHES.find((b) => b.id === id)?.name)
                      .join(' + ')
                  : 'None yet'}
              </span>
            </div>
          </div>

          {!isSolved ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCheck}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition"
              >
                <Sparkles className="w-4 h-4" />
                Check Connection
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset branch selection"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-mv-border text-mv-tealDeep hover:bg-mv-mist"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-mv-mintBorder bg-mv-mintSoft p-4 space-y-2">
              <p className="font-display font-bold text-sm text-mv-emeraldDark flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Connected! Here’s why:
              </p>
              <p className="text-xs sm:text-[13px] text-mv-tealDeep leading-relaxed">
                {active.explanation}
              </p>
              <p className="text-[11px] font-semibold text-mv-tealMid flex items-center gap-1.5 pt-1">
                <BookOpen className="w-3.5 h-3.5" /> Upcoming in Grade 7: {active.chapterPreview}
              </p>
            </div>
          )}

          {feedback && !isSolved && (
            <div
              aria-live="polite"
              className={`rounded-xl border p-3.5 text-xs sm:text-[13px] leading-relaxed ${
                feedback.type === 'warn'
                  ? 'bg-mv-amberSoft border-mv-amber/35 text-[#6D4708]'
                  : 'bg-mv-coralSoft border-mv-coral/35 text-[#7A2A2A]'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {!isSolved && (
            <div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-mv-tealMid hover:text-mv-emerald"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide hint' : 'Need a hint?'}
              </button>
              {showHint && (
                <p className="mt-2 text-xs bg-mv-ice border border-mv-border rounded-xl p-3 text-mv-tealDeep leading-relaxed">
                  {active.hint}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
