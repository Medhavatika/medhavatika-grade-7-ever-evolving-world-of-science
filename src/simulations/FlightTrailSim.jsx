import { useEffect, useRef, useState } from 'react';
import {
  Send,
  RotateCcw,
  Feather,
  Plane,
  Target,
  SlidersHorizontal,
  Wind,
  Star,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';
import { playLaunch, playRingDing, playStarChime, playTabClick } from '../utils/soundEffects.js';

/**
 * Sky Glider — Big, bold, responsive, genuinely playable HTML5 Canvas aerodynamics game.
 * Features:
 * - Live dotted AIM PREVIEW ARC updating immediately as you tune sliders
 * - Golden Target Rings + Bonus Star Coins + Rising Thermal Updraft column
 * - Dynamic wind badge + particle confetti on ring hits
 * - Clear 1-2-3 "What to Do" visual guide right beside the game canvas
 */
const CANVAS_W = 680;
const CANVAS_H = 400;
const LAUNCH_X = 64;
const LAUNCH_Y = 266;
const GROUND_Y = 352;

const RINGS = [
  { x: 245, y: 185, r: 30 },
  { x: 410, y: 145, r: 30 },
  { x: 565, y: 198, r: 30 },
];

const STARS = [
  { x: 175, y: 208 },
  { x: 332, y: 122 },
  { x: 492, y: 158 },
];

const THERMAL = { x: 315, w: 68 };

function computePreview(wingAngle, noseWeight, launchAngle, mode, windSpeed) {
  const isButterfly = mode === 'butterfly';
  const idealWing = isButterfly ? 22 : 14;
  const wingEff = Math.max(0.28, 1 - Math.abs(wingAngle - idealWing) / 26);
  const rad = (launchAngle * Math.PI) / 180;
  const speed = isButterfly ? 5.2 : 7.4 - noseWeight * 0.16;

  let x = LAUNCH_X;
  let y = LAUNCH_Y;
  let vx = speed * Math.cos(rad) + windSpeed * 0.16;
  let vy = -speed * Math.sin(rad);
  let stalled = false;
  const pts = [{ x, y }];

  const mass = 0.72 + noseWeight * 0.14;
  const drag = isButterfly ? 0.013 : 0.007 + Math.abs(wingAngle - idealWing) * 0.00045;
  const gravity = isButterfly ? 0.105 : 0.165;

  for (let i = 0; i < 190; i++) {
    if (launchAngle > 36 && noseWeight < 2 && i > 20 && !stalled) {
      stalled = true;
      vx *= 0.55;
      vy = 2.0;
    }
    const inThermal = x > THERMAL.x && x < THERMAL.x + THERMAL.w;
    const lift = (isButterfly ? 0.145 : 0.11) * wingEff * Math.max(0.45, vx * 0.25) + (inThermal ? 0.08 : 0);
    vx = Math.max(0.65, vx - drag * vx + windSpeed * 0.002);
    vy += gravity - lift / mass;
    x += vx;
    y += vy;
    if (y < 22) {
      y = 22;
      vy = Math.abs(vy) * 0.25;
    }
    if (i % 3 === 0) pts.push({ x, y });
    if (y >= GROUND_Y - 6 || x >= CANVAS_W - 14) break;
  }
  return pts;
}

export default function FlightTrailSim({ onRunRecorded, bestDistance, runsCount }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  const [wingAngle, setWingAngle] = useState(14);
  const [noseWeight, setNoseWeight] = useState(1);
  const [launchAngle, setLaunchAngle] = useState(20);
  const [mode, setMode] = useState('plane');
  const [windSpeed, setWindSpeed] = useState(2); // -4 headwind .. +5 tailwind

  const [ringsHit, setRingsHit] = useState(0);
  const [starsHit, setStarsHit] = useState(0);
  const [lastDist, setLastDist] = useState(0);
  const [outcomeLabel, setOutcomeLabel] = useState('Ready to fly!');
  const [outcomeTone, setOutcomeTone] = useState('neutral'); // neutral | good | warn
  const [feedbackMsg, setFeedbackMsg] = useState('Line up the dotted arc with the golden rings, then press LAUNCH!');
  const [isFlying, setIsFlying] = useState(false);

  const simRef = useRef({
    flying: false,
    x: LAUNCH_X,
    y: LAUNCH_Y,
    vx: 0,
    vy: 0,
    trail: [],
    hitRings: new Set(),
    hitStars: new Set(),
    confetti: [],
    stalled: false,
    step: 0,
    t: 0,
    clouds: [
      { x: 110, y: 62, s: 1.05 },
      { x: 350, y: 48, s: 0.9 },
      { x: 560, y: 76, s: 1.2 },
    ],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const s = simRef.current;
      s.t += 0.03;

      // Rich sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      sky.addColorStop(0, '#BFE6FA');
      sky.addColorStop(0.55, '#E4F6FD');
      sky.addColorStop(1, '#F6FCF8');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Warm morning sun glow
      const sunGrad = ctx.createRadialGradient(84, 72, 10, 84, 72, 68);
      sunGrad.addColorStop(0, '#FEF08A');
      sunGrad.addColorStop(0.45, 'rgba(253, 224, 71, 0.45)');
      sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(84, 72, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(84, 72, 22, 0, Math.PI * 2);
      ctx.fill();

      // Rising blue Thermal Updraft zone
      const thGrad = ctx.createLinearGradient(0, GROUND_Y, 0, 95);
      thGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
      thGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = thGrad;
      ctx.fillRect(THERMAL.x, 95, THERMAL.w, GROUND_Y - 95);
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const yy = GROUND_Y - ((s.t * 45 + i * 75) % 210);
        const xx = THERMAL.x + 16 + i * 18;
        ctx.beginPath();
        ctx.moveTo(xx, yy);
        ctx.quadraticCurveTo(xx + Math.sin(s.t * 3 + i) * 7, yy - 16, xx, yy - 30);
        ctx.stroke();
      }
      ctx.fillStyle = '#0369A1';
      ctx.font = '700 10.5px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('UPDRAFT ↑', THERMAL.x + THERMAL.w / 2, GROUND_Y - 12);
      ctx.textAlign = 'left';

      // Drifting fluffy clouds
      s.clouds.forEach((c) => {
        c.x += windSpeed * 0.08 + 0.14;
        if (c.x > CANVAS_W + 70) c.x = -70;
        if (c.x < -70) c.x = CANVAS_W + 70;
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.beginPath();
        ctx.arc(c.x, c.y, 20 * c.s, 0, Math.PI * 2);
        ctx.arc(c.x + 22 * c.s, c.y - 6 * c.s, 17 * c.s, 0, Math.PI * 2);
        ctx.arc(c.x + 42 * c.s, c.y + 1 * c.s, 14 * c.s, 0, Math.PI * 2);
        ctx.fill();
      });

      // Rolling distant hills
      ctx.fillStyle = '#A7DFB9';
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.quadraticCurveTo(170, 292, 340, GROUND_Y - 6);
      ctx.quadraticCurveTo(510, 290, CANVAS_W, GROUND_Y - 12);
      ctx.lineTo(CANVAS_W, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Meadow ground + crisp ruler
      ctx.fillStyle = '#4FAE72';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y);
      ctx.fillStyle = '#15803D';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, 4);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11.5px Poppins, sans-serif';
      [0, 5, 10, 15, 20, 25].forEach((m) => {
        const gx = LAUNCH_X + (m / 25) * (CANVAS_W - LAUNCH_X - 24);
        ctx.fillRect(gx, GROUND_Y, 2, 10);
        ctx.fillText(`${m}m`, gx - 10, GROUND_Y + 26);
      });

      // Wooden launch stand
      ctx.fillStyle = '#854D0E';
      ctx.fillRect(LAUNCH_X - 8, LAUNCH_Y + 6, 16, GROUND_Y - LAUNCH_Y - 6);
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(LAUNCH_X, LAUNCH_Y, 8, 0, Math.PI * 2);
      ctx.fill();

      // Dotted live AIM PREVIEW ARC when not flying!
      if (!s.flying) {
        const preview = computePreview(wingAngle, noseWeight, launchAngle, mode, windSpeed);
        ctx.save();
        ctx.fillStyle = 'rgba(21, 128, 61, 0.48)';
        preview.forEach((pt, idx) => {
          if (idx === 0) return;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // Bonus floating Star Coins
      STARS.forEach((st, idx) => {
        if (s.hitStars.has(idx)) return;
        const bob = Math.sin(s.t * 2.5 + idx) * 4;
        ctx.save();
        ctx.translate(st.x, st.y + bob);
        ctx.fillStyle = '#FACC15';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let p = 0; p < 10; p++) {
          const rad = p % 2 === 0 ? 11 : 5;
          const ang = (p * Math.PI) / 5 - Math.PI / 2;
          if (p === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Target Rings
      RINGS.forEach((ring, idx) => {
        const hit = s.hitRings.has(idx);
        ctx.save();
        if (!hit) {
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.ellipse(ring.x, ring.y, 13, ring.r, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = hit ? '#16A34A' : '#EA8A13';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, 13, ring.r, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (hit) {
          ctx.fillStyle = 'rgba(22, 163, 74, 0.25)';
          ctx.fill();
        }
        ctx.restore();
      });

      // Active flight trail
      if (s.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = s.stalled ? '#DC2626' : '#15803D';
        ctx.lineWidth = 3.2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        s.trail.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        ctx.restore();
      }

      // Physics update during flight
      if (s.flying) {
        s.step += 1;
        const isButterfly = mode === 'butterfly';
        const idealWing = isButterfly ? 22 : 14;
        const wingEff = Math.max(0.28, 1 - Math.abs(wingAngle - idealWing) / 26);
        const mass = 0.72 + noseWeight * 0.14;
        const drag = isButterfly ? 0.013 : 0.007 + Math.abs(wingAngle - idealWing) * 0.00045;
        const gravity = isButterfly ? 0.105 : 0.165;

        if (launchAngle > 36 && noseWeight < 2 && s.step > 20 && !s.stalled) {
          s.stalled = true;
          s.vx *= 0.55;
          s.vy = 2.0;
        }

        const inThermal = s.x > THERMAL.x && s.x < THERMAL.x + THERMAL.w;
        const lift = (isButterfly ? 0.145 : 0.11) * wingEff * Math.max(0.45, s.vx * 0.25) + (inThermal ? 0.08 : 0);

        s.vx = Math.max(0.65, s.vx - drag * s.vx + windSpeed * 0.002);
        s.vy += gravity - lift / mass;
        s.x += s.vx;
        s.y += s.vy;

        if (s.y < 22) {
          s.y = 22;
          s.vy = Math.abs(s.vy) * 0.25;
        }

        s.trail.push({ x: s.x, y: s.y });

        // Check rings
        RINGS.forEach((ring, idx) => {
          if (s.hitRings.has(idx)) return;
          if (Math.abs(s.x - ring.x) < 20 && Math.abs(s.y - ring.y) < ring.r + 10) {
            s.hitRings.add(idx);
            playRingDing();
            setRingsHit(s.hitRings.size);
            for (let k = 0; k < 14; k++) {
              s.confetti.push({
                x: ring.x,
                y: ring.y,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5,
                color: k % 2 === 0 ? '#22C55E' : '#FACC15',
                life: 1,
              });
            }
          }
        });

        // Check stars
        STARS.forEach((st, idx) => {
          if (s.hitStars.has(idx)) return;
          if (Math.hypot(s.x - st.x, s.y - st.y) < 22) {
            s.hitStars.add(idx);
            playStarChime();
            setStarsHit(s.hitStars.size);
            for (let k = 0; k < 10; k++) {
              s.confetti.push({
                x: st.x,
                y: st.y,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                color: '#FACC15',
                life: 1,
              });
            }
          }
        });

        // Landed
        if (s.y >= GROUND_Y - 6 || s.x >= CANVAS_W - 14) {
          s.flying = false;
          setIsFlying(false);
          const dist = Math.max(0, Number((((Math.min(s.x, CANVAS_W - 24) - LAUNCH_X) / (CANVAS_W - LAUNCH_X - 24)) * 25).toFixed(1)));
          setLastDist(dist);

          if (s.stalled) {
            setOutcomeLabel('Stalled!');
            setOutcomeTone('warn');
            setFeedbackMsg('Too steep! Forward speed dropped and lift failed — try angle below 34°.');
          } else if (noseWeight >= 4 && launchAngle <= 16) {
            setOutcomeLabel('Nose-Dive');
            setOutcomeTone('warn');
            setFeedbackMsg('Too heavy at the nose! Reduce paper clips or tilt upward.');
          } else if (s.hitRings.size === 3) {
            setOutcomeLabel('GOLD GLIDER!');
            setOutcomeTone('good');
            setFeedbackMsg(`PERFECT! Flew ${dist} m through ALL 3/3 rings and grabbed ${s.hitStars.size}/3 stars!`);
          } else {
            setOutcomeLabel(s.hitRings.size >= 1 ? 'Awesome Glide!' : 'Try Again!');
            setOutcomeTone(s.hitRings.size >= 1 ? 'good' : 'neutral');
            setFeedbackMsg(`Flew ${dist} m! Hit ${s.hitRings.size}/3 rings & ${s.hitStars.size}/3 stars. Tweak the angle to aim higher!`);
          }

          onRunRecorded({
            distance: dist,
            flightTime: Number((s.step / 30).toFixed(1)),
            outcome: s.stalled ? 'stall' : 'balanced',
            wingAngle,
            noseWeight,
            launchAngle,
            mode,
          });
        }
      }

      // Draw confetti bursts
      s.confetti = s.confetti.filter((p) => p.life > 0);
      s.confetti.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.life -= 0.025;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw Plane or Butterfly
      const ang = s.flying ? Math.atan2(s.vy, s.vx) : (-launchAngle * Math.PI) / 180;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(ang);
      if (mode === 'butterfly') {
        const flap = s.flying ? Math.sin(s.step * 0.42) * 8 : Math.sin(s.t * 3) * 3;
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.ellipse(-2, -10 + flap * 0.45, 14, 9, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.ellipse(-4, 9 - flap * 0.45, 11, 7, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0E2433';
        ctx.fillRect(-13, -2.5, 24, 5);
      } else {
        ctx.fillStyle = '#15803D';
        ctx.beginPath();
        ctx.moveTo(26, 0);
        ctx.lineTo(-18, -13);
        ctx.lineTo(-11, 0);
        ctx.lineTo(-18, 13);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#86EFAC';
        ctx.beginPath();
        ctx.moveTo(26, 0);
        ctx.lineTo(-18, -13);
        ctx.lineTo(-7, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Top HUD pills inside game canvas
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(12, 12, 232, 30);
      ctx.fillStyle = '#0E2433';
      ctx.font = '700 12.5px Poppins, sans-serif';
      ctx.fillText(`Rings: ${s.hitRings.size}/3   |   Stars: ${s.hitStars.size}/3`, 22, 31);

      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(CANVAS_W - 160, 12, 148, 30);
      ctx.fillStyle = windSpeed >= 0 ? '#15803D' : '#C2410C';
      ctx.fillText(
        `Wind: ${windSpeed > 0 ? `+${windSpeed} tail` : windSpeed < 0 ? `${windSpeed} head` : 'Calm'}`,
        CANVAS_W - 148,
        31
      );

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [wingAngle, noseWeight, launchAngle, mode, windSpeed, onRunRecorded]);

  const handleLaunch = () => {
    playLaunch();
    const rad = (launchAngle * Math.PI) / 180;
    const speed = mode === 'butterfly' ? 5.2 : 7.4 - noseWeight * 0.16;
    simRef.current.x = LAUNCH_X;
    simRef.current.y = LAUNCH_Y;
    simRef.current.vx = speed * Math.cos(rad) + windSpeed * 0.16;
    simRef.current.vy = -speed * Math.sin(rad);
    simRef.current.trail = [{ x: LAUNCH_X, y: LAUNCH_Y }];
    simRef.current.hitRings = new Set();
    simRef.current.hitStars = new Set();
    simRef.current.stalled = false;
    simRef.current.step = 0;
    simRef.current.flying = true;
    setRingsHit(0);
    setStarsHit(0);
    setOutcomeLabel('Flying…');
    setOutcomeTone('neutral');
    setIsFlying(true);
  };

  const handleReset = () => {
    simRef.current.flying = false;
    simRef.current.x = LAUNCH_X;
    simRef.current.y = LAUNCH_Y;
    simRef.current.trail = [];
    simRef.current.hitRings = new Set();
    simRef.current.hitStars = new Set();
    simRef.current.stalled = false;
    setIsFlying(false);
    setRingsHit(0);
    setStarsHit(0);
    setWingAngle(14);
    setNoseWeight(1);
    setLaunchAngle(20);
    setWindSpeed(2);
    setOutcomeLabel('Ready to fly!');
    setOutcomeTone('neutral');
    setFeedbackMsg('Line up the dotted arc with the golden rings, then press LAUNCH!');
  };

  return (
    <div className="grid lg:grid-cols-12 gap-3.5 items-start">
      {/* LEFT (BIG & WIDE): Playable Sky Glider Game Canvas — zero blue letterbox bars */}
      <div className="lg:col-span-8 flex flex-col gap-2.5">
        <div className="rounded-2xl overflow-hidden border-[3px] border-[#60A5FA] bg-[#BFE6FA] shadow-card">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            onClick={() => !isFlying && handleLaunch()}
            className="w-full h-auto block cursor-pointer"
            aria-label="Sky Glider interactive game canvas — click to launch"
          />
        </div>

        {/* Bottom crisp action bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white border-2 border-[#CBE6D4] rounded-2xl px-3 py-2.5 shadow-card">
          <div className="inline-flex bg-[#F2FAF5] border border-[#CBE6D4] rounded-xl p-1 gap-1">
            <button
              type="button"
              onClick={() => setMode('plane')}
              style={mode === 'plane' ? { backgroundColor: '#10552D', color: '#FFFFFF' } : { color: '#334155' }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition"
            >
              <Plane className="w-4 h-4" /> Paper Plane
            </button>
            <button
              type="button"
              onClick={() => setMode('butterfly')}
              style={mode === 'butterfly' ? { backgroundColor: '#EA8A13', color: '#FFFFFF' } : { color: '#334155' }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition"
            >
              <Feather className="w-4 h-4" /> Butterfly
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLaunch}
              disabled={isFlying}
              style={{ backgroundColor: '#16A34A', color: '#FFFFFF' }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-extrabold shadow-pill hover:opacity-90 transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" /> {isFlying ? 'In Flight…' : 'LAUNCH!'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset game"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F2FAF5] border border-[#CBE6D4] text-mv-slate hover:text-[#10552D]"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: Compact "What to Do" + "Tune Glider" matching canvas height */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        {/* What to Do Step Guide */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3 shadow-card space-y-1.5">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[#E11D48]" /> What to Do
          </h3>
          <div className="space-y-1 text-[11.5px] font-semibold text-mv-ink leading-tight">
            <div className="flex items-center gap-1.5 bg-[#EEF9F2] rounded-lg px-2 py-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
              <span>1. Aim <strong>dotted arc</strong> through rings</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#FEF9C3] rounded-lg px-2 py-1">
              <Star className="w-3.5 h-3.5 text-[#CA8A04] shrink-0" />
              <span>2. Ride blue <strong>UPDRAFT ↑</strong> for stars</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#E0F2FE] rounded-lg px-2 py-1">
              <Send className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
              <span>3. Press <strong>LAUNCH</strong> or tap sky</span>
            </div>
          </div>
          <p
            aria-live="polite"
            className={`text-[11px] font-bold rounded-lg px-2.5 py-1.5 border leading-tight ${
              outcomeTone === 'good'
                ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]'
                : outcomeTone === 'warn'
                  ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#991B1B]'
                  : 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]'
            }`}
          >
            {feedbackMsg}
          </p>
        </div>

        {/* Compact Tune Glider */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3 shadow-card space-y-2">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Tune Glider
          </h3>

          <div className="space-y-1.5">
            <div>
              <div className="flex justify-between text-[11px] font-bold text-mv-ink">
                <label htmlFor="sg-angle">Launch Angle</label>
                <span className="text-[#15803D]">{launchAngle}°</span>
              </div>
              <input id="sg-angle" type="range" min={4} max={48} step={2} value={launchAngle} onChange={(e) => setLaunchAngle(Number(e.target.value))} className="mv-slider" />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold text-mv-ink">
                <label htmlFor="sg-wing">Wing Fold</label>
                <span className="text-[#15803D]">{wingAngle}°</span>
              </div>
              <input id="sg-wing" type="range" min={2} max={34} step={2} value={wingAngle} onChange={(e) => setWingAngle(Number(e.target.value))} className="mv-slider" />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold text-mv-ink">
                <label htmlFor="sg-weight">Nose Weight</label>
                <span className="text-[#15803D]">{noseWeight} {noseWeight === 1 ? 'clip' : 'clips'}</span>
              </div>
              <input id="sg-weight" type="range" min={0} max={5} step={1} value={noseWeight} onChange={(e) => setNoseWeight(Number(e.target.value))} className="mv-slider" />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold text-mv-ink">
                <label htmlFor="sg-wind" className="inline-flex items-center gap-1"><Wind className="w-3 h-3" /> Wind</label>
                <span className="text-[#0284C7]">{windSpeed > 0 ? `+${windSpeed}` : windSpeed}</span>
              </div>
              <input id="sg-wind" type="range" min={-4} max={5} step={1} value={windSpeed} onChange={(e) => setWindSpeed(Number(e.target.value))} className="mv-slider" />
            </div>
          </div>

          <p className="text-[10.5px] font-semibold text-mv-muted text-center border-t border-[#E6F1EA] pt-1.5">
            Best: <strong className="text-[#10552D]">{Math.max(bestDistance, lastDist)} m</strong> · Runs: <strong>{runsCount}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
