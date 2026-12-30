import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  CloudRain,
  Flame,
  RotateCcw,
  Rocket,
  Zap,
  Droplets,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { playBuildPop, playTabClick, playCorrect } from '../utils/soundEffects.js';

/**
 * Clean, unmistakable Future Eco-Village Builder
 * Cropped cleanly onto the self-contained isometric eco-village ONLY
 * (Solar Roofs, Wind Turbine, Drip Garden, Rainwater Tank, Battery Storage, & Diesel trap)
 * with crystal-clear labeled pills so Grade 7 students understand every part instantly!
 */
const BUDGET = 100;

const UPGRADES = [
  { id: 'solar', label: 'Solar Roof', short: 'Sunlight → Power', cost: 25, power: 36, water: 0, resil: 10, eco: 12, icon: '☀️', x: 38, y: 40 },
  { id: 'wind', label: 'Wind Turbine', short: 'Wind → Power', cost: 20, power: 28, water: 0, resil: 18, eco: 10, icon: '🌀', x: 20, y: 24 },
  { id: 'battery', label: 'Battery Bank', short: 'Saves Night Power', cost: 20, power: 16, water: 0, resil: 32, eco: 8, icon: '🔋', x: 24, y: 58 },
  { id: 'drip', label: 'Drip Garden', short: 'Saves Water', cost: 20, power: 0, water: 44, resil: 16, eco: 14, icon: '🌱', x: 54, y: 69 },
  { id: 'rain', label: 'Rain Tank', short: 'Stores Rainwater', cost: 15, power: 0, water: 38, resil: 24, eco: 10, icon: '💧', x: 84, y: 43 },
  { id: 'diesel', label: 'Diesel Gen', short: 'Pollutes Air', cost: 15, power: 30, water: -10, resil: 16, eco: -34, icon: '💨', x: 11, y: 72 },
];

export default function InnovationChallengeSim({ onRecordChallenge }) {
  const [selected, setSelected] = useState(['solar', 'wind', 'drip']);
  const [weather, setWeather] = useState('sun'); // 'sun' | 'rain' | 'heat'
  const [testedResult, setTestedResult] = useState(null);

  const spent = selected.reduce((sum, id) => {
    const u = UPGRADES.find((x) => x.id === id);
    return sum + (u ? u.cost : 0);
  }, 0);
  const remaining = BUDGET - spent;
  const has = (id) => selected.includes(id);

  const rawPower = selected.reduce((s, id) => s + (UPGRADES.find((x) => x.id === id)?.power || 0), 0);
  const rawWater = selected.reduce((s, id) => s + (UPGRADES.find((x) => x.id === id)?.water || 0), 0);
  const rawResil = selected.reduce((s, id) => s + (UPGRADES.find((x) => x.id === id)?.resil || 0), 0);
  const rawEco = selected.reduce((s, id) => s + (UPGRADES.find((x) => x.id === id)?.eco || 0), 0);

  const weatherPowerMod = weather === 'rain' && !has('battery') && !has('wind') ? -24 : 0;
  const weatherWaterMod = weather === 'heat' && !has('drip') && !has('rain') ? -28 : 0;
  const weatherResilMod = weather === 'sun' ? 12 : has('battery') || has('rain') ? 10 : -14;

  const powerScore = Math.max(0, Math.min(100, rawPower + weatherPowerMod));
  const waterScore = Math.max(0, Math.min(100, rawWater + weatherWaterMod));
  const resilScore = Math.max(0, Math.min(100, rawResil + weatherResilMod + Math.min(0, rawEco)));
  const ecoPenalty = has('diesel') ? 18 : 0;
  const overall = Math.max(0, Math.min(100, Math.round((powerScore + waterScore + resilScore) / 3) - ecoPenalty));

  const toggleUpgrade = (u) => {
    setTestedResult(null);
    if (selected.includes(u.id)) {
      playBuildPop(false);
      setSelected((p) => p.filter((x) => x !== u.id));
    } else if (spent + u.cost <= BUDGET) {
      playBuildPop(true);
      setSelected((p) => [...p, u.id]);
    }
  };

  const runTest = () => {
    playCorrect();
    setTestedResult(overall);
    if (onRecordChallenge) onRecordChallenge('smart-garden', overall);
  };

  const resetCity = () => {
    setSelected([]);
    setWeather('sun');
    setTestedResult(null);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-3.5 items-start">
      {/* LEFT: Crystal-Clear Zoomed Isometric Eco-Village ONLY (zero Moon/space clutter) */}
      <div className="lg:col-span-8 flex flex-col gap-2.5">
        <div className="relative rounded-2xl overflow-hidden border-[3px] border-[#34D399] bg-[#F7FBF9] shadow-card aspect-[16/10]">
          {/* Cropped cleanly to ONLY the Eco-Village island (left 48% of artwork) via eager decoded img */}
          <img
            src="/images/spread-4-future.jpg"
            alt="Modern sustainable eco-village with solar panels, wind turbine, drip garden, and rainwater tank"
            decoding="sync"
            fetchPriority="high"
            className="absolute top-1/2 -translate-y-1/2 left-[-2%] w-[206%] max-w-none h-auto pointer-events-none select-none transition-[filter] duration-300"
            style={{
              filter:
                weather === 'rain'
                  ? 'brightness(0.84) contrast(1.04) saturate(0.95)'
                  : weather === 'heat'
                    ? 'brightness(1.05) saturate(1.2) sepia(0.2)'
                    : 'none',
            }}
          />

          {/* Monsoon falling rain */}
          {weather === 'rain' && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#1E3A5F]/18">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ y: -20, x: `${(i * 4.3) % 100}%`, opacity: 0.8 }}
                  animate={{ y: 420 }}
                  transition={{
                    duration: 0.78 + (i % 4) * 0.16,
                    repeat: Infinity,
                    delay: (i * 0.1) % 1,
                    ease: 'linear',
                  }}
                  className="absolute top-0 w-[2px] h-6 rounded-full bg-white/80 -rotate-12"
                />
              ))}
            </div>
          )}

          {/* Heatwave warm sun shimmer */}
          {weather === 'heat' && (
            <motion.div
              animate={{ opacity: [0.14, 0.28, 0.14] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-[#F59E0B]/30 via-transparent to-[#FDE047]/35"
            />
          )}

          {/* Spinning airflow ring directly over the real Wind Turbine */}
          {has('wind') && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: weather === 'rain' ? 1 : 2.1, repeat: Infinity, ease: 'linear' }}
              className="absolute pointer-events-none -translate-x-1/2 -translate-y-1/2"
              style={{ left: '20.5%', top: '24%' }}
            >
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#0284C7]/75" />
            </motion.div>
          )}

          {/* Diesel smoke warning puffs */}
          {has('diesel') && (
            <div className="absolute pointer-events-none" style={{ left: '12%', top: '60%' }}>
              {[0, 0.45, 0.9].map((d) => (
                <motion.span
                  key={d}
                  initial={{ y: 0, x: 0, scale: 0.55, opacity: 0.8 }}
                  animate={{ y: -95, x: 46, scale: 2.4, opacity: 0 }}
                  transition={{ duration: 2.3, delay: d, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute w-10 h-10 rounded-full bg-slate-700/80 blur-[3px]"
                />
              ))}
            </div>
          )}

          {/* Clear Labeled Floating Callout Pills on every part of the town */}
          {UPGRADES.filter((u) => u.id !== 'diesel').map((u) => {
            const on = has(u.id);
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => toggleUpgrade(u)}
                style={{ left: `${u.x}%`, top: `${u.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[11px] font-extrabold border-2 shadow-lg transition-transform hover:scale-105 flex items-center gap-1 whitespace-nowrap ${
                  on
                    ? 'bg-[#10552D] text-white border-[#BBF7D0]'
                    : 'bg-white/95 text-[#0E2433] border-slate-300'
                }`}
              >
                <span>{u.icon}</span>
                <span>{u.label}</span>
                {on && <CheckCircle2 className="w-3.5 h-3.5 text-[#86EFAC]" />}
              </button>
            );
          })}

          {/* Top Status Badge */}
          <div className="absolute top-3 left-3 bg-white/95 border border-[#CBE6D4] px-3 py-1 rounded-full text-xs font-extrabold shadow-sm">
            {has('diesel') ? (
              <span className="text-[#DC2626]">⚠ Smoke Alert! Remove Diesel</span>
            ) : (
              <span className="text-[#10552D]">
                Eco-Village Score: {overall}%
              </span>
            )}
          </div>
        </div>

        {/* Clean Toggle Bar with short 2-word meanings */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-2.5 shadow-card space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#10552D]">
              Turn systems ON/OFF ({remaining} / {BUDGET} credits left):
            </span>
            <button
              type="button"
              onClick={resetCity}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-mv-slate hover:text-[#10552D]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {UPGRADES.map((u) => {
              const on = selected.includes(u.id);
              const cantAfford = !on && spent + u.cost > BUDGET;
              return (
                <button
                  key={u.id}
                  type="button"
                  disabled={cantAfford}
                  onClick={() => toggleUpgrade(u)}
                  style={
                    on
                      ? { backgroundColor: u.id === 'diesel' ? '#DC2626' : '#10552D', color: '#FFFFFF', borderColor: '#0E2433' }
                      : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
                  }
                  className="text-left px-2.5 py-2 rounded-xl border-2 transition disabled:opacity-40 flex items-center justify-between gap-1.5"
                >
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-extrabold leading-tight truncate">
                      {u.icon} {u.label}
                    </p>
                    <p className={`text-[10px] leading-tight truncate ${on ? 'text-white/80' : 'text-mv-muted'}`}>
                      {u.short}
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold shrink-0 ${on ? 'text-[#BBF7D0]' : 'text-mv-muted'}`}>
                    {u.cost}cr
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: Weather Switch + Clean Power/Water/Resilience Bars + Test */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-2.5">
          <h3 className="font-display font-extrabold text-sm text-[#10552D]">
            Weather Stress Test
          </h3>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'sun', label: 'Sunny', icon: Sun, col: '#D97706' },
              { id: 'rain', label: 'Monsoon', icon: CloudRain, col: '#0284C7' },
              { id: 'heat', label: 'Heatwave', icon: Flame, col: '#DC2626' },
            ].map((w) => {
              const Icon = w.icon;
              const active = weather === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWeather(w.id)}
                  style={
                    active
                      ? { backgroundColor: w.col, color: '#FFFFFF', borderColor: '#0E2433' }
                      : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
                  }
                  className="flex flex-col items-center gap-0.5 py-2 rounded-xl border-2 text-[11px] font-extrabold transition"
                >
                  <Icon className="w-4 h-4" />
                  {w.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-3">
          <div className="space-y-2.5">
            {[
              { label: 'Clean Power', value: powerScore, col: '#0284C7', Icon: Zap },
              { label: 'Water Care', value: waterScore, col: '#16A34A', Icon: Droplets },
              { label: 'Resilience', value: resilScore, col: '#D97706', Icon: ShieldCheck },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-xs font-bold text-mv-ink mb-0.5">
                  <span className="inline-flex items-center gap-1">
                    <m.Icon className="w-3.5 h-3.5" style={{ color: m.col }} /> {m.label}
                  </span>
                  <span>{m.value}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#E3EAE5] overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-300" style={{ width: `${m.value}%`, backgroundColor: m.col }} />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={selected.length === 0}
            onClick={runTest}
            style={{ backgroundColor: '#16A34A', color: '#FFFFFF' }}
            className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-pill disabled:opacity-45"
          >
            <Rocket className="w-4 h-4" /> Test My Future City!
          </button>

          {testedResult !== null && (
            <div
              aria-live="polite"
              className={`rounded-xl p-2.5 text-xs font-bold text-center border ${
                testedResult >= 70
                  ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]'
                  : 'bg-[#FEF3C7] border-[#FBBF24] text-[#92400E]'
              }`}
            >
              {has('diesel')
                ? `Score: ${testedResult}% — Remove Diesel Gen to stop air smoke!`
                : testedResult >= 70
                  ? `🏆 GOLD ECO-VILLAGE! (${testedResult}%)`
                  : `Score: ${testedResult}% — Add Rain Tank or Battery!`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
