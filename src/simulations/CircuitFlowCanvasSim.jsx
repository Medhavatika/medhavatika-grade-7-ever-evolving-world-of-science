import { useEffect, useRef, useState } from 'react';
import {
  Target,
  SlidersHorizontal,
  Lightbulb,
  RotateCcw,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { playSwitchClick, playZapWarn, playTabClick, playCorrect } from '../utils/soundEffects.js';

/**
 * Innovative Circuit Flow Lab (Grade 7 Electricity & Circuits)
 * - Blueprint lab workbench with realistic brass switch, dual battery pack, & glowing filament bulb
 * - LIVE Swinging Analog Ammeter Dial on the wire (Green Safe Zone vs Red Overload Zone!)
 * - Drop-in CONDUCTOR vs INSULATOR Material Tester right inside the wire gap
 *   (Copper Wire, Steel Spoon, Pencil Graphite, Plastic Ruler, Wood Stick, Rubber Eraser)
 * - Toggle 1 Bulb vs 2 Bulbs in Series (see resistance double & brightness halve live!)
 * - Real sparks & smoke puffs when filament blows above 0.95 A
 */
const W = 640;
const H = 370;

const MATERIALS = [
  { id: 'none', label: 'Open Gap', factor: 0, kind: 'gap', color: '#DC2626' },
  { id: 'copper', label: 'Copper Wire', factor: 1, kind: 'conductor', color: '#B45309' },
  { id: 'spoon', label: 'Steel Spoon', factor: 0.92, kind: 'conductor', color: '#64748B' },
  { id: 'pencil', label: 'Pencil Lead', factor: 0.42, kind: 'semi', color: '#334155' },
  { id: 'plastic', label: 'Plastic Ruler', factor: 0, kind: 'insulator', color: '#0284C7' },
  { id: 'wood', label: 'Wood Stick', factor: 0, kind: 'insulator', color: '#92400E' },
  { id: 'eraser', label: 'Eraser', factor: 0, kind: 'insulator', color: '#E11D48' },
];

function pointAtLoop(t) {
  // Perimeter: (110,275) -> (110,78) -> (530,78) -> (530,275) -> (110,275)
  // w = 420, h = 197, perimeter = 1234
  let d = (((t % 1) + 1) % 1) * 1234;
  if (d < 197) return { x: 110, y: 275 - d };
  d -= 197;
  if (d < 420) return { x: 110 + d, y: 78 };
  d -= 420;
  if (d < 197) return { x: 530, y: 78 + d };
  d -= 197;
  return { x: 530 - d, y: 275 };
}

export default function CircuitFlowCanvasSim({ completed, onComplete }) {
  const canvasRef = useRef(null);

  const [voltage, setVoltage] = useState(6.0);
  const [resistance, setResistance] = useState(10);
  const [twoBulbs, setTwoBulbs] = useState(false);
  const [switchClosed, setSwitchClosed] = useState(false);
  const [materialId, setMaterialId] = useState('none');
  const [blown, setBlown] = useState(false);
  const [testedCount, setTestedCount] = useState(0);

  const mat = MATERIALS.find((m) => m.id === materialId) || MATERIALS[0];
  const totalR = twoBulbs ? resistance * 2 : resistance;
  const current =
    switchClosed && mat.factor > 0 && !blown
      ? Number(((voltage / totalR) * mat.factor).toFixed(2))
      : 0;
  const optimal = current >= 0.4 && current <= 0.78;

  const ref = useRef({
    t: 0,
    needle: 0,
    current: 0,
    switchClosed: false,
    mat,
    twoBulbs: false,
    blown: false,
    voltage: 6,
    sparks: [],
    smoke: [],
  });

  useEffect(() => {
    ref.current.current = current;
    ref.current.switchClosed = switchClosed;
    ref.current.mat = mat;
    ref.current.twoBulbs = twoBulbs;
    ref.current.blown = blown;
    ref.current.voltage = voltage;
  }, [current, switchClosed, mat, twoBulbs, blown, voltage]);

  useEffect(() => {
    if (current > 0.95 && !blown) {
      playZapWarn();
      setBlown(true);
      for (let i = 0; i < 16; i++) {
        ref.current.sparks.push({
          x: 530,
          y: 174,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          life: 1,
        });
      }
    }
    if (optimal && !completed) {
      playCorrect();
      onComplete();
    }
  }, [current, blown, optimal, completed, onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const drawBulb = (bx, by, cur, isBlown) => {
      if (cur > 0) {
        const gr = 32 + Math.min(60, cur * 72);
        const grad = ctx.createRadialGradient(bx, by, 6, bx, by, gr);
        grad.addColorStop(0, cur > 0.78 ? 'rgba(255,210,120,0.95)' : 'rgba(254,240,138,0.92)');
        grad.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, gr, 0, Math.PI * 2);
        ctx.fill();
      }
      // Brass base
      ctx.fillStyle = '#B45309';
      ctx.fillRect(bx - 12, by + 22, 24, 14);
      // Glass dome
      ctx.fillStyle = isBlown ? '#475569' : cur > 0 ? '#FEF9C3' : '#E2E8F0';
      ctx.strokeStyle = isBlown ? '#DC2626' : cur > 0 ? '#D97706' : '#64748B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(bx, by, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glass highlight
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath();
      ctx.ellipse(bx - 9, by - 9, 5, 9, 0.5, 0, Math.PI * 2);
      ctx.fill();
      // Filament
      ctx.strokeStyle = isBlown ? '#EF4444' : cur > 0 ? '#EA580C' : '#64748B';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      if (isBlown) {
        ctx.moveTo(bx - 10, by + 10); ctx.lineTo(bx - 2, by - 4);
        ctx.moveTo(bx + 10, by + 10); ctx.lineTo(bx + 3, by - 5);
      } else {
        ctx.moveTo(bx - 10, by + 12);
        ctx.quadraticCurveTo(bx, by - 14, bx + 10, by + 12);
      }
      ctx.stroke();
    };

    const tick = () => {
      const s = ref.current;
      s.t += s.current * 0.008;
      s.needle += (s.current - s.needle) * 0.14;

      // Blueprint grid workbench background
      ctx.fillStyle = '#F2F8FC';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(14, 116, 144, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Copper-dark insulated wire frame
      ctx.strokeStyle = '#1E3A4C';
      ctx.lineWidth = 8;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(110, 275);
      ctx.lineTo(110, 78);
      ctx.lineTo(265, 78);
      ctx.moveTo(375, 78);
      ctx.lineTo(530, 78);
      ctx.lineTo(530, 275);
      ctx.lineTo(445, 275);
      ctx.moveTo(345, 275);
      ctx.lineTo(110, 275);
      ctx.stroke();

      // Subtle glowing current aura when flowing
      if (s.current > 0) {
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.32)';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.strokeRect(110, 78, 420, 197);
      }

      // Gap slot (Conductor / Insulator Tester!)
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = s.mat.factor > 0 ? '#16A34A' : '#DC2626';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.roundRect(345, 254, 100, 42, 10);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      if (s.mat.id !== 'none') {
        ctx.fillStyle = s.mat.color;
        ctx.beginPath();
        ctx.roundRect(353, 266, 84, 18, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 9.5px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(s.mat.label, 395, 278.5);
      } else {
        ctx.fillStyle = '#DC2626';
        ctx.font = '700 10px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TEST GAP', 395, 279);
      }
      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Poppins, sans-serif';
      ctx.fillText(
        s.mat.kind === 'conductor'
          ? 'Conductor ✓'
          : s.mat.kind === 'semi'
            ? 'Weak conductor'
            : s.mat.kind === 'insulator'
              ? 'Insulator ✗ (blocks flow)'
              : 'Pick a material below ↓',
        395,
        312
      );
      ctx.textAlign = 'left';

      // Animated golden electron particles
      if (s.current > 0) {
        for (let i = 0; i < 22; i++) {
          const pt = pointAtLoop(s.t + i / 22);
          ctx.fillStyle = s.current > 0.78 ? '#FB923C' : '#FACC15';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Analog Ammeter Dial on LEFT wire!
      const ax = 110;
      const ay = 176;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1E3A4C';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(ax, ay, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Safe Green arc + Danger Red arc
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#16A34A';
      ctx.beginPath(); ctx.arc(ax, ay, 30, Math.PI * 1.15, Math.PI * 1.62); ctx.stroke();
      ctx.strokeStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(ax, ay, 30, Math.PI * 1.62, Math.PI * 1.9); ctx.stroke();

      // Swinging needle
      const needleAng = Math.PI * 0.9 + Math.min(1.2, s.needle) * (Math.PI * 0.95);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax + Math.cos(needleAng) * 28, ay + Math.sin(needleAng) * 28);
      ctx.stroke();
      ctx.fillStyle = '#0E2433';
      ctx.beginPath(); ctx.arc(ax, ay, 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 10px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${s.current.toFixed(2)} A`, ax, ay + 24);
      ctx.textAlign = 'left';

      // Clickable Brass Knife Switch on TOP
      ctx.fillStyle = '#1E3A4C';
      ctx.beginPath(); ctx.arc(265, 78, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(375, 78, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = s.switchClosed ? '#16A34A' : '#EA8A13';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(265, 78);
      ctx.lineTo(375, s.switchClosed ? 78 : 34);
      ctx.stroke();
      ctx.fillStyle = '#0E2433';
      ctx.font = '800 11px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.switchClosed ? 'SWITCH: ON (click)' : 'SWITCH: OFF (click)', 320, 108);

      // Battery Pack on bottom-left
      ctx.fillStyle = '#173B50';
      ctx.beginPath(); ctx.roundRect(162, 250, 128, 50, 10); ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(290, 265, 10, 20);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 13px Poppins, sans-serif';
      ctx.fillText(`−   ${s.voltage.toFixed(1)} V   +`, 226, 280);
      ctx.textAlign = 'left';

      // 1 Bulb or 2 Bulbs in Series!
      if (s.twoBulbs) {
        drawBulb(530, 136, s.current * 0.85, s.blown);
        drawBulb(530, 214, s.current * 0.85, s.blown);
      } else {
        drawBulb(530, 174, s.current, s.blown);
      }

      // Sparks & Smoke if blown
      if (s.blown && Math.random() < 0.14 && s.smoke.length < 18) {
        s.smoke.push({ x: 530 + (Math.random() - 0.5) * 14, y: 146, vy: -1.1, life: 1 });
      }
      s.smoke = s.smoke.filter((p) => p.life > 0);
      s.smoke.forEach((p) => {
        p.y += p.vy; p.life -= 0.02;
        ctx.fillStyle = `rgba(100,116,139,${(p.life * 0.55).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill();
      });
      s.sparks = s.sparks.filter((p) => p.life > 0);
      s.sparks.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.life -= 0.035;
        ctx.fillStyle = `rgba(251,146,60,${p.life.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill();
      });

      // Top HUD pill
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(14, 12, 232, 28);
      ctx.fillStyle = s.blown ? '#DC2626' : '#0E2433';
      ctx.font = '700 12px Poppins, sans-serif';
      ctx.fillText(
        s.blown
          ? 'OVERLOAD! Bulb Filament Burnt!'
          : `I = V / R  →  ${s.current.toFixed(2)} A`,
        24,
        30
      );

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    if (y < 130 && x > 235 && x < 410) {
      playSwitchClick(!switchClosed);
      setSwitchClosed((c) => !c);
    }
  };

  const resetAll = () => {
    setVoltage(6.0);
    setResistance(10);
    setTwoBulbs(false);
    setSwitchClosed(false);
    setMaterialId('none');
    setBlown(false);
    ref.current.smoke = [];
    ref.current.sparks = [];
  };

  const brightness = blown
    ? 'Burnt!'
    : current === 0
      ? 'Dark'
      : current < 0.4
        ? 'Dim'
        : current <= 0.78
          ? 'Optimal!'
          : 'Too Hot';

  const missionPct = blown ? 20 : optimal ? 100 : (switchClosed ? 30 : 0) + (mat.factor > 0 ? 35 : 0);

  return (
    <div className="grid lg:grid-cols-12 gap-3.5 items-start">
      {/* LEFT: Blueprint Circuit Workbench + Conductor/Insulator Tester Strip */}
      <div className="lg:col-span-8 flex flex-col gap-2.5">
        <div className="rounded-2xl overflow-hidden border-[3px] border-[#60A5FA] bg-[#F2F8FC] shadow-card">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onClick={handleCanvasClick}
            className="w-full h-auto block cursor-pointer"
            aria-label="Interactive circuit workbench — click switch to toggle"
          />
        </div>

        {/* Drop-in Material Tester Strip directly aligned below canvas */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3 shadow-card space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#10552D] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#D97706]" /> Drop Material into Test Gap:
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-mv-slate hover:text-[#10552D]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MATERIALS.filter((m) => m.id !== 'none').map((m) => {
              const active = materialId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playSwitchClick(true);
                    setMaterialId(m.id);
                    setTestedCount((c) => c + 1);
                  }}
                  style={
                    active
                      ? { backgroundColor: m.color, color: '#FFFFFF', borderColor: '#0E2433' }
                      : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
                  }
                  className="px-2.5 py-1.5 rounded-xl border-2 text-[11.5px] font-bold transition"
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: Compact Aligned Mission + Controls */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-2">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[#E11D48]" /> Mission
          </h3>
          <p className="text-xs text-mv-ink leading-snug">
            {blown
              ? '⚡ Filament burnt out! Replace bulb and keep current below 0.95 A.'
              : optimal
                ? `🎉 Optimal bright glow (${current.toFixed(2)} A)! Safe, steady loop!`
                : 'Close the switch, drop a conductor into the gap & hit Safe Green Zone (0.40 – 0.78 A)!'}
          </p>
          <div className="h-2 rounded-full bg-[#E3EAE5] overflow-hidden">
            <div className="h-full rounded-full bg-[#16A34A] transition-all" style={{ width: `${missionPct}%` }} />
          </div>
        </div>

        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-2.5">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Controls
          </h3>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                playSwitchClick(!switchClosed);
                setSwitchClosed((c) => !c);
              }}
              style={
                switchClosed
                  ? { backgroundColor: '#10552D', color: '#FFFFFF', borderColor: '#0E4A27' }
                  : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
              }
              className="py-2 rounded-xl border-2 text-xs font-extrabold transition"
            >
              {switchClosed ? 'Switch: ON' : 'Switch: OFF'}
            </button>
            <button
              type="button"
              onClick={() => setTwoBulbs((b) => !b)}
              style={
                twoBulbs
                  ? { backgroundColor: '#0284C7', color: '#FFFFFF', borderColor: '#0369A1' }
                  : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
              }
              className="py-2 rounded-xl border-2 text-xs font-extrabold inline-flex items-center justify-center gap-1 transition"
            >
              <Lightbulb className="w-3.5 h-3.5" /> {twoBulbs ? '2 Bulbs' : '1 Bulb'}
            </button>
          </div>

          <div>
            <div className="flex justify-between text-[11.5px] font-bold text-mv-ink">
              <label htmlFor="cf-v">Battery Voltage</label>
              <span className="text-[#15803D]">{voltage.toFixed(1)} V</span>
            </div>
            <input id="cf-v" type="range" min={1.5} max={9} step={0.5} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="mv-slider" />
          </div>

          <div>
            <div className="flex justify-between text-[11.5px] font-bold text-mv-ink">
              <label htmlFor="cf-r">Bulb Resistance</label>
              <span className="text-[#15803D]">{resistance} Ω</span>
            </div>
            <input id="cf-r" type="range" min={4} max={20} step={1} value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="mv-slider" />
          </div>

          {blown && (
            <button
              type="button"
              onClick={resetAll}
              style={{ backgroundColor: '#0284C7', color: '#FFFFFF' }}
              className="w-full py-2 rounded-xl text-xs font-extrabold"
            >
              Replace Burnt Bulb
            </button>
          )}

          <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-[#E6F1EA] text-center">
            <div className="rounded-xl bg-[#EEF9F2] py-1.5">
              <p className="text-[10px] font-bold uppercase text-mv-muted">Brightness</p>
              <p className="font-display font-extrabold text-xs text-[#10552D]">{brightness}</p>
            </div>
            <div className="rounded-xl bg-[#E0F2FE] py-1.5">
              <p className="text-[10px] font-bold uppercase text-[#0369A1]">Tested</p>
              <p className="font-display font-extrabold text-xs text-[#0369A1] inline-flex items-center gap-1">
                {testedCount} <CheckCircle2 className="w-3 h-3" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
