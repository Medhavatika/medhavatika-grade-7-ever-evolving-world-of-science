import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { CUP_MATERIALS } from '../data/workbenchData.js';

/**
 * Newton's Law of Cooling model: T(t) = T_env + (T0 - T_env) * exp(-k*t)
 * Control baseline: Thin Steel Cup, Open (no lid), starting at 80°C, room at 25°C.
 */
function buildCurve(k, t0 = 80, tEnv = 25) {
  const pts = [];
  for (let m = 0; m <= 15; m += 1) {
    const temp = tEnv + (t0 - tEnv) * Math.exp(-k * m);
    pts.push({ m, temp: Number(temp.toFixed(1)) });
  }
  return pts;
}

const W = 520;
const H = 200;
const PL = 42;
const PR = 18;
const PT = 16;
const PB = 30;
const xPos = (m) => PL + (m / 15) * (W - PL - PR);
const yPos = (t) => H - PB - ((t - 20) / 65) * (H - PT - PB);
const toPath = (pts) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xPos(p.m).toFixed(1)} ${yPos(p.temp).toFixed(1)}`).join(' ');

export default function CoolingTeaLabSim({ completed, onComplete }) {
  const [material, setMaterial] = useState('steel');
  const [hasLid, setHasLid] = useState(false);
  const [runData, setRunData] = useState(null);
  const [animKey, setAnimKey] = useState(0);

  const controlCurve = useMemo(() => buildCurve(0.085), []);
  const changedMaterial = material !== 'steel';
  const changedLid = hasLid !== false;
  const bothChanged = changedMaterial && changedLid;
  const noneChanged = !changedMaterial && !changedLid;

  const handleRun = () => {
    const mat = CUP_MATERIALS.find((c) => c.id === material) || CUP_MATERIALS[0];
    const k = hasLid ? mat.kBase * 0.56 : mat.kBase;
    const testCurve = buildCurve(k);
    const controlEnd = controlCurve[15].temp;
    const testEnd = testCurve[15].temp;

    setRunData({
      testCurve,
      materialLabel: mat.label,
      hasLid,
      bothChanged,
      noneChanged,
      controlEnd,
      testEnd,
      diff: Number((testEnd - controlEnd).toFixed(1)),
    });
    setAnimKey((n) => n + 1);

    // Reward completing a TRUE fair test (exactly 1 variable changed from control)
    if (!bothChanged && !noneChanged) {
      onComplete();
    }
  };

  const handleReset = () => {
    setMaterial('steel');
    setHasLid(false);
    setRunData(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display font-bold text-lg text-mv-tealDeep">
            Lab C: The Cooling Tea Challenge
          </h4>
          <p className="text-xs sm:text-sm text-mv-slate">
            Control cup = <strong>Thin Steel Cup, NO lid (80°C)</strong>. Change{' '}
            <strong>exactly ONE variable</strong> to run a fair heat-transfer test!
          </p>
        </div>
        {completed && (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-mv-mintSoft text-mv-emeraldDark border border-mv-mintBorder">
            <CheckCircle2 className="w-3.5 h-3.5" /> Fair Test Complete
          </span>
        )}
      </div>

      <div className="grid md:grid-cols-12 gap-5">
        {/* Controls */}
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-xl border border-mv-border bg-white p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-mv-tealMid">
              Variable 1 · Cup Material
            </p>
            <div className="space-y-2">
              {CUP_MATERIALS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaterial(m.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition ${
                    material === m.id
                      ? 'bg-mv-tealDeep text-white border-mv-tealDeep'
                      : 'bg-mv-mist border-mv-border text-mv-tealDeep hover:border-mv-emerald'
                  }`}
                >
                  <span>{m.label}</span>
                  {m.id === 'steel' && (
                    <span className={`text-[10px] ${material === m.id ? 'text-mv-mint' : 'text-mv-muted'}`}>
                      Control
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-mv-border bg-white p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-mv-tealMid">
              Variable 2 · Lid Cover
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHasLid(false)}
                className={`py-2.5 rounded-xl border text-xs font-semibold transition ${
                  !hasLid
                    ? 'bg-mv-tealDeep text-white border-mv-tealDeep'
                    : 'bg-mv-mist border-mv-border text-mv-tealDeep'
                }`}
              >
                No Lid (Control)
              </button>
              <button
                type="button"
                onClick={() => setHasLid(true)}
                className={`py-2.5 rounded-xl border text-xs font-semibold transition ${
                  hasLid
                    ? 'bg-mv-emerald text-white border-mv-emerald'
                    : 'bg-mv-mist border-mv-border text-mv-tealDeep'
                }`}
              >
                Covered Lid
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRun}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mv-emerald text-white text-sm font-bold shadow-pill hover:bg-mv-emeraldDark transition"
            >
              <Flame className="w-4 h-4" /> Run 15-Min Test
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset cooling lab"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-mv-border text-mv-tealDeep hover:bg-mv-mist"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cooling Curve SVG */}
        <div className="md:col-span-7 space-y-3">
          <div className="rounded-2xl border border-mv-border bg-[#F5FAFC] p-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" role="img" aria-label="Cooling curve temperature over 15 minutes">
              {[25, 40, 60, 80].map((t) => (
                <g key={t}>
                  <line x1={PL} x2={W - PR} y1={yPos(t)} y2={yPos(t)} stroke="#D7E5E9" strokeDasharray="4 4" />
                  <text x={PL - 7} y={yPos(t) + 4} textAnchor="end" fontSize="10" fill="#647580">
                    {t}°
                  </text>
                </g>
              ))}
              {[0, 5, 10, 15].map((m) => (
                <text key={m} x={xPos(m)} y={H - 10} textAnchor="middle" fontSize="10" fill="#647580">
                  {m} min
                </text>
              ))}

              {/* Control line */}
              <path d={toPath(controlCurve)} fill="none" stroke="#82929B" strokeWidth="2.5" strokeDasharray="5 5" />

              {/* Test line */}
              {runData && (
                <motion.path
                  key={animKey}
                  d={toPath(runData.testCurve)}
                  fill="none"
                  stroke={runData.bothChanged ? '#D9911E' : '#2E9B70'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9 }}
                />
              )}
            </svg>
            <div className="flex flex-wrap items-center gap-4 px-2 pt-2 text-[11px] text-mv-slate">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-0.5 bg-[#82929B] border-b border-dashed" /> Control (Steel, Open): 40.3°C at 15 min
              </span>
              {runData && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-mv-tealDeep">
                  <span className={`w-4 h-1 rounded ${runData.bothChanged ? 'bg-mv-amber' : 'bg-mv-emerald'}`} />
                  Your Test: {runData.testEnd}°C at 15 min
                </span>
              )}
            </div>
          </div>

          {runData && (
            <div
              aria-live="polite"
              className={`rounded-xl border p-4 text-xs sm:text-[13px] leading-relaxed ${
                runData.bothChanged
                  ? 'bg-mv-amberSoft border-mv-amber/40 text-[#6D4708]'
                  : runData.noneChanged
                    ? 'bg-mv-ice border-mv-border text-mv-tealDeep'
                    : 'bg-mv-mintSoft border-mv-mintBorder text-mv-tealDeep'
              }`}
            >
              {runData.bothChanged ? (
                <p className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-mv-amber" />
                  <span>
                    <strong>Not a fair test!</strong> You changed <em>both</em> the cup material and
                    the lid, so the curve (+{runData.diff}°C warmer) cannot prove which change
                    actually kept the tea warm! Reset one variable back to control and test again.
                  </span>
                </p>
              ) : runData.noneChanged ? (
                <p>
                  This matched the control exactly ({runData.testEnd}°C). Change either{' '}
                  <strong>Cup Material</strong> OR <strong>Lid Cover</strong> to test a hypothesis!
                </p>
              ) : (
                <p>
                  <strong className="text-mv-emeraldDark">Fair test verified!</strong> By changing
                  only <strong>{runData.hasLid ? 'adding a lid' : `switching to ${runData.materialLabel}`}</strong>,
                  your tea stayed <strong>+{runData.diff}°C warmer</strong> after 15 minutes
                  ({runData.testEnd}°C vs {runData.controlEnd}°C). Clear, trustworthy evidence!
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
