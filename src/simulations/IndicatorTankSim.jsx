import { useEffect, useRef, useState } from 'react';
import {
  Target,
  SlidersHorizontal,
  Lightbulb,
  RotateCcw,
  Droplets,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import { playDropSplash, playStirSwirl, playTabClick, playCorrect } from '../utils/soundEffects.js';

/**
 * Innovative Interactive Natural Indicator Tank (Grade 7 Chemistry)
 * Features:
 * - Switchable natural indicators: Turmeric (Haldi) AND Hibiscus / Red Cabbage!
 * - Animated falling droplet + moving pipette + wave surface + even fluid vortex
 * - Glossy etched mL glass beaker with specular highlights & sparkling fizz bubbles
 * - Live gliding Rainbow pH Scale bar right underneath the beaker
 * - Perfectly aligned left/right layout matching Sky Glider!
 */
const W = 640;
const H = 390;
const TANK = { left: 108, right: 532, top: 88, bottom: 332 };

const SOLUTIONS = [
  { id: 'lemon', label: 'Lemon', kind: 'acid', phShift: -0.22, color: '#FACC15', text: '#422006' },
  { id: 'soap', label: 'Soap', kind: 'base', phShift: 0.22, color: '#9E3223', text: '#FFFFFF' },
  { id: 'soda', label: 'Baking Soda', kind: 'base', phShift: 0.14, color: '#0284C7', text: '#FFFFFF' },
  { id: 'water', label: 'Salt Water', kind: 'neutral', phShift: 0, color: '#10B981', text: '#FFFFFF' },
];

function mixHex(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * k)}, ${Math.round(a[1] + (b[1] - a[1]) * k)}, ${Math.round(a[2] + (b[2] - a[2]) * k)})`;
}

function getIndicatorColor(ph, indicator) {
  if (indicator === 'cabbage') {
    // Acid magenta (#E11D48) -> Neutral purple (#7C3AED) -> Base emerald-teal (#0D9488)
    if (ph < 7) return mixHex([225, 29, 72], [124, 58, 237], (ph - 2.5) / 4.5);
    return mixHex([124, 58, 237], [13, 148, 136], (ph - 7) / 4.8);
  }
  // Turmeric (haldi): Acid/Neutral bright golden (#F8CF3D) -> Base rich reddish-brown (#9B2C20)
  if (ph <= 7.2) return mixHex([250, 218, 72], [244, 198, 42], (ph - 2.5) / 4.7);
  return mixHex([244, 198, 42], [155, 44, 32], (ph - 7.2) / 4.2);
}

function createInitialParticles() {
  const arr = [];
  for (let i = 0; i < 30; i++) {
    arr.push({
      x: TANK.left + 40 + Math.random() * (TANK.right - TANK.left - 80),
      y: TANK.top + 48 + Math.random() * (TANK.bottom - TANK.top - 72),
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      kind: i < 18 ? 'base' : 'indicator',
    });
  }
  return arr;
}

export default function IndicatorTankSim({ completed, onComplete }) {
  const canvasRef = useRef(null);

  const [indicator, setIndicator] = useState('turmeric'); // 'turmeric' | 'cabbage'
  const [activeSolId, setActiveSolId] = useState('lemon');
  const [stirSpeed, setStirSpeed] = useState(5);
  const [dropSize, setDropSize] = useState(4);
  const [ph, setPh] = useState(9.6);
  const [neutralHits, setNeutralHits] = useState(0);
  const [dropsAdded, setDropsAdded] = useState(0);
  const [statusMsg, setStatusMsg] = useState(
    'Click inside the beaker to drop Lemon (acid) and balance this soapy mixture back to Neutral (pH 6.7 – 7.4)!'
  );

  const activeSol = SOLUTIONS.find((s) => s.id === activeSolId) || SOLUTIONS[0];

  const simRef = useRef({
    particles: createInitialParticles(),
    fallingDrops: [],
    ripples: [],
    fizz: [],
    pipetteX: W / 2,
    targetPipetteX: W / 2,
    angle: 0,
    waveT: 0,
    ph: 9.6,
    stir: 5,
    indicator: 'turmeric',
    doneSent: false,
  });

  useEffect(() => {
    simRef.current.stir = stirSpeed;
  }, [stirSpeed]);

  useEffect(() => {
    simRef.current.indicator = indicator;
  }, [indicator]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const tick = () => {
      const s = simRef.current;
      s.angle += 0.045 + s.stir * 0.022;
      s.waveT += 0.04 + s.stir * 0.015;
      s.pipetteX += (s.targetPipetteX - s.pipetteX) * 0.14;

      // Bright lab backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#EDF6FB');
      bg.addColorStop(1, '#E2F2EB');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle lab counter shelf
      ctx.fillStyle = '#CBDCE4';
      ctx.fillRect(0, TANK.bottom + 2, W, H - TANK.bottom);
      ctx.fillStyle = '#DCEBF1';
      ctx.fillRect(0, TANK.bottom + 2, W, 5);

      // Liquid base with animated wavy surface!
      const liquidColor = getIndicatorColor(s.ph, s.indicator);
      const surfaceY = TANK.top + 38;
      const waveAmp = 2 + s.stir * 0.65;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(TANK.left + 4, TANK.bottom - 4);
      ctx.lineTo(TANK.left + 4, surfaceY);
      for (let x = TANK.left + 4; x <= TANK.right - 4; x += 12) {
        const y = surfaceY + Math.sin(x * 0.028 + s.waveT) * waveAmp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(TANK.right - 4, TANK.bottom - 4);
      ctx.closePath();
      ctx.fillStyle = liquidColor;
      ctx.fill();

      // Clip interior effects to liquid
      ctx.clip();

      // Soft bottom depth shading
      const shade = ctx.createLinearGradient(0, surfaceY, 0, TANK.bottom);
      shade.addColorStop(0, 'rgba(255,255,255,0.22)');
      shade.addColorStop(0.55, 'rgba(255,255,255,0)');
      shade.addColorStop(1, 'rgba(0,0,0,0.16)');
      ctx.fillStyle = shade;
      ctx.fillRect(TANK.left, surfaceY - 12, TANK.right - TANK.left, TANK.bottom - surfaceY + 12);

      // Expanding reaction ripples
      s.ripples = s.ripples.filter((r) => r.life > 0);
      s.ripples.forEach((r) => {
        r.radius += 2.8;
        r.life -= 0.03;
        ctx.strokeStyle = `rgba(255,255,255,${(r.life * 0.85).toFixed(2)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Magnetic stirrer rod + spinning orange paddle
      const cx = W / 2;
      const cy = TANK.bottom - 46;
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx, TANK.top - 32);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(s.angle);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-36, 0);
      ctx.lineTo(36, 0);
      ctx.moveTo(0, -24);
      ctx.lineTo(0, 24);
      ctx.stroke();
      ctx.restore();

      // Balanced fluid vortex physics (prevents corner clustering!)
      const arr = s.particles;
      for (let i = 0; i < arr.length; i++) {
        const p = arr[i];
        const dx = p.x - cx;
        const dy = p.y - (surfaceY + TANK.bottom) / 2;
        const dist = Math.hypot(dx, dy) || 1;
        // Gentle tangent swirl + gentle centering pull + random Brownian jitter
        const swirl = 0.008 * s.stir;
        p.vx += (-dy / dist) * swirl * 1.15 - dx * 0.00025 + (Math.random() - 0.5) * 0.16;
        p.vy += (dx / dist) * swirl * 0.65 - dy * 0.00035 + (Math.random() - 0.5) * 0.16;
        // Mild damping so speeds stay smooth & lively
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < TANK.left + 18) { p.x = TANK.left + 18; p.vx = Math.abs(p.vx) + 0.35; }
        if (p.x > TANK.right - 18) { p.x = TANK.right - 18; p.vx = -Math.abs(p.vx) - 0.35; }
        if (p.y < surfaceY + 18) { p.y = surfaceY + 18; p.vy = Math.abs(p.vy) + 0.3; }
        if (p.y > TANK.bottom - 18) { p.y = TANK.bottom - 18; p.vy = -Math.abs(p.vy) - 0.3; }

        // Acid + Base collision -> Neutral Green ✓ + fizz spark!
        if (p.kind === 'acid') {
          for (let j = 0; j < arr.length; j++) {
            if (arr[j].kind === 'base' && Math.hypot(p.x - arr[j].x, p.y - arr[j].y) < 18) {
              p.kind = 'neutral';
              arr[j].kind = 'neutral';
              s.fizz.push({ x: p.x, y: p.y, vy: -1.6, life: 1 });
              break;
            }
          }
        }

        // Draw crisp glossy ion bubble
        const fill =
          p.kind === 'base'
            ? s.indicator === 'cabbage' ? '#0F766E' : '#7F1D1D'
            : p.kind === 'acid'
              ? s.indicator === 'cabbage' ? '#BE123C' : '#D97706'
              : p.kind === 'neutral'
                ? '#16A34A'
                : '#FACC15';

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.kind === 'neutral' ? 9.5 : 8.5, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = p.kind === 'indicator' ? '#451A03' : '#FFFFFF';
        ctx.font = '800 10px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          p.kind === 'base' ? '−' : p.kind === 'acid' ? '+' : p.kind === 'neutral' ? '✓' : 'I',
          p.x,
          p.y + 3.5
        );
      }
      ctx.textAlign = 'left';

      // Tiny sparkling fizz bubbles rising on neutralization
      s.fizz = s.fizz.filter((f) => f.life > 0);
      s.fizz.forEach((f) => {
        f.y += f.vy;
        f.life -= 0.025;
        ctx.strokeStyle = `rgba(255,255,255,${f.life.toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Surface foam highlight
      ctx.strokeStyle = 'rgba(255,255,255,0.82)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = TANK.left + 4; x <= TANK.right - 4; x += 12) {
        const y = surfaceY + Math.sin(x * 0.028 + s.waveT) * waveAmp;
        if (x === TANK.left + 4) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Falling animated droplets from pipette
      s.fallingDrops = s.fallingDrops.filter((d) => {
        d.y += d.vy;
        d.vy += 0.45;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 6, 0, Math.PI * 2);
        ctx.fill();
        if (d.y >= surfaceY + 6) {
          s.ripples.push({ x: d.x, y: surfaceY + 6, radius: 6, life: 1 });
          return false;
        }
        return true;
      });

      // Glossy glass reflection strip & etched mL markings
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(TANK.left + 14, TANK.top + 8, 12, TANK.bottom - TANK.top - 18);

      ctx.strokeStyle = 'rgba(14,36,51,0.32)';
      ctx.fillStyle = 'rgba(14,36,51,0.55)';
      ctx.font = '700 10px Poppins, sans-serif';
      [100, 200, 300].forEach((ml, i) => {
        const my = TANK.bottom - 52 - i * 58;
        ctx.beginPath();
        ctx.moveTo(TANK.right - 20, my);
        ctx.lineTo(TANK.right - 4, my);
        ctx.stroke();
        ctx.fillText(`${ml}`, TANK.right - 46, my + 3);
      });

      // Outer glass beaker walls
      ctx.strokeStyle = '#1E3A4C';
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(TANK.left - 8, TANK.top);
      ctx.lineTo(TANK.left, TANK.top + 10);
      ctx.lineTo(TANK.left, TANK.bottom);
      ctx.lineTo(TANK.right, TANK.bottom);
      ctx.lineTo(TANK.right, TANK.top + 10);
      ctx.lineTo(TANK.right + 8, TANK.top);
      ctx.stroke();

      // Sliding glass dropper pipette above tank
      const px = s.pipetteX;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1E3A4C';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(px - 8, 16, 16, 42, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.roundRect(px - 10, 8, 20, 14, 6);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px - 3, 58);
      ctx.lineTo(px + 3, 58);
      ctx.lineTo(px, 72);
      ctx.closePath();
      ctx.fillStyle = '#1E3A4C';
      ctx.fill();

      // Crisp HUD pills
      const neutralCount = arr.filter((p) => p.kind === 'neutral').length;
      const pct = Math.min(100, Math.round((neutralCount / 22) * 100));
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.fillRect(14, 14, 210, 28);
      ctx.fillStyle = '#0E2433';
      ctx.font = '700 12px Poppins, sans-serif';
      ctx.fillText(`pH ${s.ph.toFixed(1)}  |  Neutralised: ${pct}%`, 24, 32);

      // Legend bottom strip
      ctx.fillStyle = '#0E2433';
      ctx.font = '600 11px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        s.indicator === 'turmeric'
          ? 'Turmeric:  Acid = Yellow  •  Neutral = Gold  •  Base = Reddish-Brown  •  Click tank to drip!'
          : 'Red Cabbage:  Acid = Pink  •  Neutral = Purple  •  Base = Teal  •  Click tank to drip!',
        W / 2,
        H - 18
      );
      ctx.textAlign = 'left';

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  const dropAt = (x, y) => {
    playDropSplash();
    const s = simRef.current;
    const cx = Math.max(TANK.left + 26, Math.min(TANK.right - 26, x));
    const cy = Math.max(TANK.top + 56, Math.min(TANK.bottom - 26, y));
    s.targetPipetteX = cx;

    s.fallingDrops.push({ x: cx, y: 74, vy: 2.5, color: activeSol.color });

    // Pull pH smoothly (Salt water gently nudges toward 7.0)
    const phDelta =
      activeSol.kind === 'neutral'
        ? (7.0 - s.ph) * 0.12
        : activeSol.phShift * (dropSize / 3);
    s.ph = Math.max(2.5, Math.min(11.8, Number((s.ph + phDelta).toFixed(2))));

    for (let i = 0; i < dropSize; i++) {
      s.particles.push({
        x: cx + (Math.random() - 0.5) * 32,
        y: cy + (Math.random() - 0.5) * 24,
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.5) * 2.0,
        kind: activeSol.kind === 'neutral' ? 'neutral' : activeSol.kind,
      });
    }
    if (s.particles.length > 74) s.particles = s.particles.slice(-74);

    setPh(s.ph);
    setDropsAdded((d) => d + 1);
    setNeutralHits(s.particles.filter((p) => p.kind === 'neutral').length);

    if (s.ph >= 6.6 && s.ph <= 7.4) {
      setStatusMsg(`🎉 BALANCED! pH ${s.ph.toFixed(1)} is Neutral — try switching the Natural Indicator above to compare colours!`);
      if (!s.doneSent) {
        s.doneSent = true;
        playCorrect();
        onComplete();
      }
    } else if (s.ph < 6.6) {
      setStatusMsg(`Now ACIDIC (pH ${s.ph.toFixed(1)})! Switch to Soap or Baking Soda to bring it back to 7.0.`);
    } else {
      setStatusMsg(`Still BASIC (pH ${s.ph.toFixed(1)})! Drip Lemon (acid) to neutralise it toward 7.0.`);
    }
  };

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    dropAt(
      ((e.clientX - rect.left) / rect.width) * W,
      ((e.clientY - rect.top) / rect.height) * H
    );
  };

  const handleReset = () => {
    simRef.current = {
      ...simRef.current,
      particles: createInitialParticles(),
      fallingDrops: [],
      ripples: [],
      fizz: [],
      ph: 9.6,
      doneSent: false,
    };
    setPh(9.6);
    setNeutralHits(0);
    setDropsAdded(0);
    setActiveSolId('lemon');
    setStatusMsg('Reset to soapy pH 9.6! Click inside the beaker to drop Lemon (acid).');
  };

  const phPct = ((ph - 2) / 10) * 100;
  const missionPct = completed ? 100 : Math.max(8, Math.round(100 - Math.min(100, Math.abs(ph - 7.0) * 32)));
  const nature = ph > 7.4 ? 'Basic' : ph < 6.6 ? 'Acidic' : 'Neutral';

  return (
    <div className="grid lg:grid-cols-12 gap-3.5 items-start">
      {/* LEFT: Big Glossy Etched Beaker + Rainbow pH Scale — zero letterbox gaps */}
      <div className="lg:col-span-8 flex flex-col gap-2.5">
        <div className="rounded-2xl overflow-hidden border-[3px] border-[#60A5FA] bg-[#EDF6FB] shadow-card">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onClick={handleCanvasClick}
            className="w-full h-auto block cursor-crosshair"
            aria-label="Interactive Natural Indicator Beaker — click to drop solution"
          />
        </div>

        {/* Live Rainbow pH Bar + Solution Bottles aligned crisply */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-3">
          {/* Rainbow pH Meter */}
          <div>
            <div className="flex justify-between text-[11px] font-bold text-mv-muted mb-1">
              <span>Acidic (2)</span>
              <span className="text-[#10552D]">Live pH: {ph.toFixed(1)} · {nature}</span>
              <span>Basic (12)</span>
            </div>
            <div className="relative h-3 rounded-full overflow-visible"
              style={{
                background:
                  indicator === 'cabbage'
                    ? 'linear-gradient(90deg, #E11D48 0%, #9333EA 50%, #0D9488 100%)'
                    : 'linear-gradient(90deg, #FDE047 0%, #F59E0B 52%, #9B2C20 100%)',
              }}
            >
              <div
                className="w-4 h-4 rounded-full bg-white border-[3px] border-[#0E2433] shadow-md absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300"
                style={{ left: `${Math.max(2, Math.min(98, phPct))}%` }}
              />
            </div>
          </div>

          {/* 4 Solution Bottles */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SOLUTIONS.map((sol) => {
                const active = activeSolId === sol.id;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setActiveSolId(sol.id)}
                    style={
                      active
                        ? { backgroundColor: sol.color, color: sol.text, borderColor: '#0E2433' }
                        : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold transition"
                  >
                    <Droplets className="w-3.5 h-3.5" /> {sol.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F2FAF5] border border-[#CBE6D4] text-xs font-bold text-mv-slate hover:text-[#10552D]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: Aligned Indicator Switcher + Mission + Controls */}
      <div className="lg:col-span-4 flex flex-col justify-between gap-3 h-full">
        {/* Switchable Natural Indicator Picker */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-4 shadow-card space-y-2.5">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4" /> Natural Indicator
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setIndicator('turmeric')}
              style={
                indicator === 'turmeric'
                  ? { backgroundColor: '#F59E0B', color: '#FFFFFF', borderColor: '#B45309' }
                  : { backgroundColor: '#F8FAFC', color: '#0E2433', borderColor: '#DCE7E0' }
              }
              className="py-2 rounded-xl border-2 text-xs font-extrabold transition"
            >
              🟡 Turmeric
            </button>
            <button
              type="button"
              onClick={() => setIndicator('cabbage')}
              style={
                indicator === 'cabbage'
                  ? { backgroundColor: '#7C3AED', color: '#FFFFFF', borderColor: '#5B21B6' }
                  : { backgroundColor: '#F8FAFC', color: '#0E2433', borderColor: '#DCE7E0' }
              }
              className="py-2 rounded-xl border-2 text-xs font-extrabold transition"
            >
              🟣 Red Cabbage
            </button>
          </div>
        </div>

        {/* Mission */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-4 shadow-card flex flex-col gap-2">
          <h3 className="font-display font-extrabold text-base text-[#10552D] flex items-center gap-2">
            <Target className="w-4 h-4 text-[#E11D48]" /> Mission
          </h3>
          <p className="text-xs sm:text-[13px] text-mv-ink leading-snug">{statusMsg}</p>
          <div className="h-2.5 rounded-full bg-[#E3EAE5] overflow-hidden mt-1">
            <div className="h-full rounded-full bg-[#16A34A] transition-all duration-300" style={{ width: `${missionPct}%` }} />
          </div>
          <p className="text-[11px] text-mv-muted flex items-start gap-1.5 leading-snug">
            <Lightbulb className="w-3.5 h-3.5 text-[#D9911E] shrink-0 mt-0.5" />
            <span>Try switching to <strong>Red Cabbage</strong> to see magenta, purple & teal!</span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex-1 bg-white border-2 border-[#CBE6D4] rounded-2xl p-4 shadow-card flex flex-col justify-between gap-3">
          <h3 className="font-display font-extrabold text-base text-[#10552D] flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4" /> Controls
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold text-mv-ink mb-1">
                <label htmlFor="ind-stir">Mixer speed</label>
                <span className="text-[#15803D]">{stirSpeed}</span>
              </div>
              <input id="ind-stir" type="range" min={1} max={10} value={stirSpeed} onChange={(e) => { playStirSwirl(); setStirSpeed(Number(e.target.value)); }} className="mv-slider" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold text-mv-ink mb-1">
                <label htmlFor="ind-drop">Ions per drop</label>
                <span className="text-[#15803D]">{dropSize}</span>
              </div>
              <input id="ind-drop" type="range" min={1} max={8} value={dropSize} onChange={(e) => setDropSize(Number(e.target.value))} className="mv-slider" />
            </div>
            <button
              type="button"
              onClick={() => dropAt(W / 2, TANK.top + 80)}
              style={{ backgroundColor: '#0284C7', color: '#FFFFFF' }}
              className="w-full py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 transition"
            >
              <Sparkles className="w-4 h-4" /> Drip {activeSol.label} in Beaker
            </button>
          </div>
          <p className="text-[11px] font-semibold text-mv-muted text-center border-t border-[#E6F1EA] pt-2">
            Drops: <strong>{dropsAdded}</strong> · Neutral ions: <strong className="text-[#16A34A]">{neutralHits}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
