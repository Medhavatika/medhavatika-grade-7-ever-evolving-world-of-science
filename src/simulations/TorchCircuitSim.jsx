import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Lightbulb, RotateCcw, Zap } from 'lucide-react';
import { TORCH_SCENARIOS } from '../data/workbenchData.js';

export default function TorchCircuitSim({ completed, onComplete }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [parts, setParts] = useState(TORCH_SCENARIOS[0].initial);
  const [changesSinceTest, setChangesSinceTest] = useState(0);
  const [fairTestWarning, setFairTestWarning] = useState(false);
  const [lastTestedLit, setLastTestedLit] = useState(false);
  const [solvedCases, setSolvedCases] = useState([]);

  const scenario = TORCH_SCENARIOS[scenarioIdx];
  const isLit =
    lastTestedLit && parts.switchClosed && parts.wireConnected && parts.cellCorrect && parts.bulbOk;

  const loadScenario = (idx) => {
    setScenarioIdx(idx);
    setParts(TORCH_SCENARIOS[idx].initial);
    setChangesSinceTest(0);
    setFairTestWarning(false);
    setLastTestedLit(false);
  };

  const togglePart = (key) => {
    setParts((prev) => ({ ...prev, [key]: !prev[key] }));
    setLastTestedLit(false);
    setChangesSinceTest((c) => {
      const next = c + 1;
      setFairTestWarning(next > 1);
      return next;
    });
  };

  const handleTestCircuit = () => {
    setChangesSinceTest(0);
    const works = parts.switchClosed && parts.wireConnected && parts.cellCorrect && parts.bulbOk;
    setLastTestedLit(works);
    if (works) {
      setFairTestWarning(false);
      setSolvedCases((prev) => {
        const next = prev.includes(scenario.id) ? prev : [...prev, scenario.id];
        if (next.length >= 2) {
          onComplete();
        }
        return next;
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display font-bold text-lg text-mv-tealDeep">
            Lab B: The Silent Torch Circuit
          </h4>
          <p className="text-xs sm:text-sm text-mv-slate">
            Toggle <strong>one part at a time</strong> and press <strong>Test Circuit</strong>.
            Solve at least <strong>2 of 3 fault cases</strong>!
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-mv-ice text-mv-tealDeep border border-mv-border">
          {solvedCases.length} / 3 Solved
        </span>
      </div>

      {/* Case switcher */}
      <div className="flex flex-wrap gap-2">
        {TORCH_SCENARIOS.map((sc, i) => {
          const solved = solvedCases.includes(sc.id);
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => loadScenario(i)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                i === scenarioIdx
                  ? 'bg-mv-tealDeep text-white border-mv-tealDeep'
                  : solved
                    ? 'bg-mv-mintSoft text-mv-emeraldDark border-mv-mintBorder'
                    : 'bg-white text-mv-slate border-mv-border hover:border-mv-tealMid'
              }`}
            >
              {solved && <CheckCircle2 className="w-3.5 h-3.5 text-mv-emerald" />}
              {sc.title}
            </button>
          );
        })}
      </div>

      <p className="text-xs sm:text-sm bg-mv-mist border border-mv-border rounded-xl p-3 text-mv-tealDeep">
        <strong>Observation Clue:</strong> {scenario.clue}
      </p>

      <div className="grid md:grid-cols-12 gap-5 items-center">
        {/* Interactive SVG Circuit */}
        <div className="md:col-span-7 rounded-2xl border border-mv-border bg-[#F4F8FA] p-3">
          <svg viewBox="0 0 420 220" className="w-full h-auto block" aria-label="Interactive torch circuit diagram">
            {/* Wires */}
            <path d="M90 160 L90 56 L175 56" fill="none" stroke="#173B50" strokeWidth="5" strokeLinecap="round" />
            <path d="M245 56 L330 56 L330 160" fill="none" stroke="#173B50" strokeWidth="5" strokeLinecap="round" />
            <path d="M90 160 L155 160" fill="none" stroke="#173B50" strokeWidth="5" strokeLinecap="round" />
            {/* Right lower wire — toggleable break */}
            <path
              d="M265 160 L330 160"
              fill="none"
              stroke={parts.wireConnected ? '#173B50' : '#C94E4E'}
              strokeWidth="5"
              strokeDasharray={parts.wireConnected ? 'none' : '8 14'}
              strokeLinecap="round"
            />
            {!parts.wireConnected && (
              <text x="298" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="#C94E4E">
                Gap!
              </text>
            )}

            {/* Animated electron flow when lit */}
            {isLit && (
              <motion.path
                d="M90 160 L90 56 L330 56 L330 160 L90 160"
                fill="none"
                stroke="#F7D774"
                strokeWidth="3"
                strokeDasharray="6 14"
                animate={{ strokeDashoffset: [0, -40] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              />
            )}

            {/* Switch on top */}
            <circle cx="175" cy="56" r="6" fill="#173B50" />
            <circle cx="245" cy="56" r="6" fill="#173B50" />
            <line
              x1="175"
              y1="56"
              x2="245"
              y2={parts.switchClosed ? '56' : '26'}
              stroke={parts.switchClosed ? '#2E9B70' : '#D9911E'}
              strokeWidth="5"
              strokeLinecap="round"
              style={{ transition: 'all 0.25s ease' }}
            />
            <text x="210" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#173B50">
              Switch: {parts.switchClosed ? 'CLOSED' : 'OPEN'}
            </text>

            {/* Bulb on right */}
            <g transform="translate(330 108)">
              {isLit && <circle r="40" fill="#FCE588" fillOpacity="0.45" />}
              <circle
                r="26"
                fill={isLit ? '#FFF4B0' : '#E6EEF2'}
                stroke={isLit ? '#D9911E' : '#647580'}
                strokeWidth="3"
              />
              <path d="M-9 8 Q0 -12 9 8" fill="none" stroke={isLit ? '#E09F2D' : '#647580'} strokeWidth="2.5" />
            </g>

            {/* Battery / Cell on bottom */}
            <g transform="translate(210 160)">
              <rect x="-54" y="-18" width="108" height="36" rx="8" fill="#173B50" />
              <rect
                x={parts.cellCorrect ? '52' : '-60'}
                y="-8"
                width="8"
                height="16"
                rx="2"
                fill="#F4C95D"
              />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                {parts.cellCorrect ? '−   CELL   +' : '+  REVERSED  −'}
              </text>
            </g>
          </svg>
        </div>

        {/* Component Controls */}
        <div className="md:col-span-5 space-y-3">
          <button
            type="button"
            onClick={() => togglePart('switchClosed')}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-mv-border bg-white hover:border-mv-emerald text-left transition"
          >
            <span className="text-xs sm:text-sm font-semibold text-mv-tealDeep">Switch</span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                parts.switchClosed
                  ? 'bg-mv-mintSoft text-mv-emeraldDark'
                  : 'bg-mv-amberSoft text-[#9A6510]'
              }`}
            >
              {parts.switchClosed ? 'Closed (ON)' : 'Open (OFF)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => togglePart('wireConnected')}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-mv-border bg-white hover:border-mv-emerald text-left transition"
          >
            <span className="text-xs sm:text-sm font-semibold text-mv-tealDeep">Lower Wire</span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                parts.wireConnected
                  ? 'bg-mv-mintSoft text-mv-emeraldDark'
                  : 'bg-mv-coralSoft text-mv-coral'
              }`}
            >
              {parts.wireConnected ? 'Connected' : 'Disconnected'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => togglePart('cellCorrect')}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-mv-border bg-white hover:border-mv-emerald text-left transition"
          >
            <span className="text-xs sm:text-sm font-semibold text-mv-tealDeep">Cell Direction</span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                parts.cellCorrect
                  ? 'bg-mv-mintSoft text-mv-emeraldDark'
                  : 'bg-mv-amberSoft text-[#9A6510]'
              }`}
            >
              {parts.cellCorrect ? 'Correct (− to +)' : 'Reversed (+ to −)'}
            </span>
          </button>

          {fairTestWarning && (
            <div className="rounded-xl bg-mv-amberSoft border border-mv-amber/40 p-3 text-xs text-[#6D4708] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-mv-amber" />
              <span>
                <strong>Fair test check!</strong> You changed {changesSinceTest} parts before
                testing. Change <em>one</em> component at a time so you know the true fault!
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleTestCircuit}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition"
            >
              <Zap className="w-4 h-4" /> Test Circuit
            </button>
            <button
              type="button"
              onClick={() => loadScenario(scenarioIdx)}
              aria-label="Reset torch case"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-mv-border text-mv-tealDeep hover:bg-mv-mist"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {isLit && (
            <div
              aria-live="polite"
              className="rounded-xl bg-mv-mintSoft border border-mv-mintBorder p-3.5 text-xs sm:text-[13px] text-mv-tealDeep flex items-start gap-2"
            >
              <Lightbulb className="w-4 h-4 shrink-0 text-mv-emerald mt-0.5" />
              <span>
                <strong>Bulb glowing!</strong> {scenario.successNote}
              </span>
            </div>
          )}

          {completed && (
            <p className="text-[11px] font-semibold text-mv-emeraldDark">
              Lab B complete! You may still test the remaining case for extra practice.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
