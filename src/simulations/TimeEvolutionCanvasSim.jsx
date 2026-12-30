import { useEffect, useRef, useState } from 'react';
import {
  Target,
  SlidersHorizontal,
  Lightbulb,
  Radio,
  Clock,
  Sparkles,
} from 'lucide-react';
import { playTimeWarp, playGpsPing } from '../utils/soundEffects.js';

/**
 * Innovative Chrono-Portal Time Machine (Grade 7 Measurement of Time & Motion)
 * - Outer rotating brass & emerald astrolabe/gear Chrono-Portal bezel
 * - Warp flash & radial speed streaks when jumping between eras!
 * - Rich portal viewport scenes:
 *     1. Jantar Mantar stone sundial with hour ticks & dawn-to-night Sun arc
 *     2. Ornate brass Water Clock (Ghatika) with dripping water, ripples & hour scale
 *     3. Interlocking brass gears + Roman clock face + swinging golden pendulum
 *     4. Orbiting Atomic GPS Satellite beaming green ping waves over Earth + live ms readout
 */
const W = 640;
const H = 370;
const CX = W / 2;
const CY = H / 2 + 4;
const PORTAL_R = 148;

const ERAS = [
  {
    id: 'sundial',
    label: 'Sundial',
    year: '1500 BCE – 1700s',
    accuracy: '±15 min',
    note: 'Jantar Mantar tracks the Sun’s shadow along calibrated stone arcs — watch it vanish after sunset!',
  },
  {
    id: 'water',
    label: 'Water Clock',
    year: 'Ancient – Medieval',
    accuracy: '±5 min',
    note: 'Steady gravity-fed drips fill the lower brass ghatika vessel — works even at night or in cloudy rain!',
  },
  {
    id: 'pendulum',
    label: 'Pendulum',
    year: '1656 CE',
    accuracy: '±10 s/day',
    note: 'Swinging weights & interlocking brass gears shrunk daily clock error from minutes down to seconds!',
  },
  {
    id: 'atomic',
    label: 'Atomic GPS',
    year: 'Today',
    accuracy: '±0.000001 s',
    note: 'Atomic clocks aboard orbiting satellites fire precision radio ticks — powering GPS maps worldwide!',
  },
];

function drawGear(ctx, x, y, r, teeth, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const rad = i % 2 === 0 ? r + 6 : r - 2;
    const ang = (i * Math.PI) / teeth;
    if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#0B1E30';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export default function TimeEvolutionCanvasSim({ exploredTracks, onExploreTrack, onSolveSequence }) {
  const canvasRef = useRef(null);
  const [eraIdx, setEraIdx] = useState(0);
  const [sunHour, setSunHour] = useState(11);
  const [pings, setPings] = useState(0);
  const [visited, setVisited] = useState([0]);
  const [digitalTime, setDigitalTime] = useState('00:00:00.00');

  const era = ERAS[eraIdx];
  const ref = useRef({
    eraIdx: 0,
    sunHour: 11,
    t: 0,
    warp: 0,
    drops: [],
    pingWave: 0,
    frame: 0,
  });

  useEffect(() => {
    if (ref.current.eraIdx !== eraIdx) {
      playTimeWarp();
      ref.current.warp = 1; // trigger time-warp flash!
      ref.current.eraIdx = eraIdx;
    }
    ref.current.sunHour = sunHour;
  }, [eraIdx, sunHour]);

  useEffect(() => {
    if (!visited.includes(eraIdx)) {
      const next = [...visited, eraIdx];
      setVisited(next);
      onExploreTrack(era.id);
      if (next.length >= 4) onSolveSequence('time');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eraIdx]);

  useEffect(() => {
    const id = setInterval(() => {
      const d = new Date();
      const ms = String(Math.floor(d.getMilliseconds() / 10)).padStart(2, '0');
      setDigitalTime(
        `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}.${ms}`
      );
    }, 80);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const tick = () => {
      const s = ref.current;
      s.t += 0.028;
      s.frame += 1;
      if (s.warp > 0) s.warp = Math.max(0, s.warp - 0.045);

      // Deep time-machine chamber backdrop (warm navy-emerald, NOT flat black!)
      const bg = ctx.createRadialGradient(CX, CY, 40, CX, CY, 380);
      bg.addColorStop(0, '#124943');
      bg.addColorStop(0.55, '#0F2C40');
      bg.addColorStop(1, '#081826');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Twinkling background chrono particles & side brass gears
      for (let i = 0; i < 30; i++) {
        const px = (i * 97 + 17) % W;
        const py = (i * 61 + 29) % H;
        ctx.fillStyle = `rgba(168,230,195,${(0.2 + Math.sin(s.t * 2 + i) * 0.15).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, (i % 2) + 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flanking machine gears slowly meshing!
      drawGear(ctx, 118, 128, 38, 12, s.t * 0.35, 'rgba(217,145,30,0.45)');
      drawGear(ctx, 96, 206, 26, 9, -s.t * 0.5, 'rgba(52,211,153,0.35)');
      drawGear(ctx, 522, 134, 40, 12, -s.t * 0.35, 'rgba(217,145,30,0.45)');
      drawGear(ctx, 546, 214, 24, 9, s.t * 0.55, 'rgba(56,189,248,0.35)');

      // Outer glowing time-portal halo ring
      const glow = ctx.createRadialGradient(CX, CY, PORTAL_R - 6, CX, CY, PORTAL_R + 30);
      glow.addColorStop(0, 'rgba(74, 222, 128, 0.55)');
      glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.25)');
      glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(CX, CY, PORTAL_R + 30, 0, Math.PI * 2);
      ctx.fill();

      // Rotating astrolabe tick bezel
      ctx.save();
      ctx.translate(CX, CY);
      ctx.rotate(s.t * 0.12);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      for (let i = 0; i < 24; i++) {
        const ang = (i * Math.PI * 2) / 24;
        const r1 = i % 2 === 0 ? PORTAL_R + 4 : PORTAL_R + 8;
        const r2 = PORTAL_R + 15;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
        ctx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // Clip interior viewport to circular portal glass!
      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, PORTAL_R, 0, Math.PI * 2);
      ctx.clip();

      if (s.eraIdx === 0) {
        // ERA 1: Jantar Mantar Stone Sundial
        const dayFactor = Math.max(0, Math.sin(((s.sunHour - 6) / 12) * Math.PI));
        const isNight = dayFactor < 0.08;
        const sky = ctx.createLinearGradient(0, CY - PORTAL_R, 0, CY + 65);
        if (isNight) {
          sky.addColorStop(0, '#0F172A');
          sky.addColorStop(1, '#1E293B');
        } else if (dayFactor < 0.4) {
          sky.addColorStop(0, '#FB923C');
          sky.addColorStop(1, '#FEF08A');
        } else {
          sky.addColorStop(0, '#38BDF8');
          sky.addColorStop(1, '#E0F2FE');
        }
        ctx.fillStyle = sky;
        ctx.fillRect(CX - PORTAL_R, CY - PORTAL_R, PORTAL_R * 2, PORTAL_R * 2);

        if (!isNight) {
          const sunX = CX - 110 + ((s.sunHour - 6) / 12) * 220;
          const sunY = CY + 40 - dayFactor * 145;
          ctx.fillStyle = '#FACC15';
          ctx.beginPath(); ctx.arc(sunX, sunY, 22, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = '#FFFFFF';
          for (let i = 0; i < 18; i++) {
            ctx.fillRect(CX - 120 + (i * 47) % 240, CY - 120 + (i * 29) % 110, 2, 2);
          }
          ctx.fillStyle = '#FEF9C3';
          ctx.font = '700 11px Poppins, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Night: No shadow!', CX, CY - 82);
          ctx.textAlign = 'left';
        }

        // Warm Jaipur courtyard ground
        ctx.fillStyle = '#D6B88D';
        ctx.fillRect(CX - PORTAL_R, CY + 48, PORTAL_R * 2, 120);

        // Calibrated dial arc
        ctx.strokeStyle = '#7C2D12';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(CX, CY + 58, 92, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();

        // Real moving shadow!
        if (!isNight) {
          const shX = CX + (12 - s.sunHour) * 15;
          ctx.strokeStyle = 'rgba(30, 25, 20, 0.52)';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(CX, CY + 56);
          ctx.lineTo(shX, CY + 68);
          ctx.stroke();
        }

        // Iconic terracotta Jantar Mantar triangular gnomon
        ctx.fillStyle = '#C2410C';
        ctx.beginPath();
        ctx.moveTo(CX - 14, CY + 58);
        ctx.lineTo(CX + 14, CY + 58);
        ctx.lineTo(CX, CY - 34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EA580C';
        ctx.beginPath();
        ctx.moveTo(CX, CY - 34);
        ctx.lineTo(CX + 14, CY + 58);
        ctx.lineTo(CX, CY + 58);
        ctx.closePath();
        ctx.fill();
      } else if (s.eraIdx === 1) {
        // ERA 2: Ornate Brass Water Clock (Ghatika)
        const bg2 = ctx.createLinearGradient(0, CY - PORTAL_R, 0, CY + PORTAL_R);
        bg2.addColorStop(0, '#E0F2FE');
        bg2.addColorStop(1, '#CCFBF1');
        ctx.fillStyle = bg2;
        ctx.fillRect(CX - PORTAL_R, CY - PORTAL_R, PORTAL_R * 2, PORTAL_R * 2);

        // Wooden stand frame
        ctx.fillStyle = '#78350F';
        ctx.fillRect(CX - 76, CY - 72, 10, 174);
        ctx.fillRect(CX + 66, CY - 72, 10, 174);
        ctx.fillRect(CX - 86, CY + 96, 172, 14);

        // Upper brass vessel
        ctx.fillStyle = '#B45309';
        ctx.beginPath(); ctx.roundRect(CX - 54, CY - 82, 108, 66, 14); ctx.fill();
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(CX - 46, CY - 62, 92, 38);

        // Falling water drops
        if (Math.random() < 0.1) s.drops.push({ y: CY - 14 });
        s.drops = s.drops.filter((d) => d.y < CY + 78);
        s.drops.forEach((d) => {
          d.y += 3.1;
          ctx.fillStyle = '#0284C7';
          ctx.beginPath(); ctx.arc(CX, d.y, 4.5, 0, Math.PI * 2); ctx.fill();
        });

        // Lower calibrated brass ghatika bowl
        ctx.fillStyle = '#92400E';
        ctx.beginPath(); ctx.roundRect(CX - 62, CY + 32, 124, 68, 16); ctx.fill();
        const fillH = 12 + ((s.t * 5.5) % 48);
        ctx.fillStyle = '#0EA5E9';
        ctx.fillRect(CX - 54, CY + 92 - fillH, 108, fillH);
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 2;
        [45, 62, 79].forEach((yy) => {
          ctx.beginPath(); ctx.moveTo(CX + 38, CY + yy); ctx.lineTo(CX + 52, CY + yy); ctx.stroke();
        });
      } else if (s.eraIdx === 2) {
        // ERA 3: Pendulum Clockwork
        ctx.fillStyle = '#FDF6E7';
        ctx.fillRect(CX - PORTAL_R, CY - PORTAL_R, PORTAL_R * 2, PORTAL_R * 2);
        // Background meshing brass gears
        drawGear(ctx, CX - 48, CY - 34, 34, 10, s.t * 0.8, '#D97706');
        drawGear(ctx, CX + 44, CY - 24, 28, 9, -s.t * 0.95, '#B45309');
        // Vintage clock dial
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#15803D';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(CX, CY - 34, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Hands
        ctx.strokeStyle = '#0E2433'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(CX, CY - 34); ctx.lineTo(CX + Math.cos(s.t * 0.4) * 30, CY - 34 + Math.sin(s.t * 0.4) * 30); ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(CX, CY - 34); ctx.lineTo(CX + Math.cos(s.t * 2.4) * 40, CY - 34 + Math.sin(s.t * 2.4) * 40); ctx.stroke();
        // Swinging gleaming pendulum
        const swing = Math.sin(s.t * 2.4) * 0.46;
        const bx = CX + Math.sin(swing) * 116;
        const by = CY - 34 + Math.cos(swing) * 116;
        ctx.strokeStyle = '#451A03'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(CX, CY + 16); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#92400E'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(bx, by, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        // ERA 4: Atomic GPS Satellite over Earth
        ctx.fillStyle = '#061526';
        ctx.fillRect(CX - PORTAL_R, CY - PORTAL_R, PORTAL_R * 2, PORTAL_R * 2);
        for (let i = 0; i < 42; i++) {
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = 0.4 + Math.sin(s.t * 3 + i) * 0.35;
          ctx.fillRect(CX - 140 + (i * 73) % 280, CY - 140 + (i * 41) % 240, 2, 2);
        }
        ctx.globalAlpha = 1;
        // Curved Earth
        const eGrad = ctx.createRadialGradient(CX, CY + 170, 80, CX, CY + 170, 175);
        eGrad.addColorStop(0, '#38BDF8');
        eGrad.addColorStop(1, '#1D4ED8');
        ctx.fillStyle = eGrad;
        ctx.beginPath(); ctx.arc(CX, CY + 175, 165, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22C55E';
        ctx.beginPath(); ctx.arc(CX - 34, CY + 62, 32, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(CX + 46, CY + 78, 26, 0, Math.PI * 2); ctx.fill();
        // Orbiting GPS satellite
        const ang = -Math.PI / 2 + Math.sin(s.t * 0.75) * 0.65;
        const sx = CX + Math.cos(ang) * 112;
        const sy = CY + 40 + Math.sin(ang) * 112;
        if (s.pingWave > 0) {
          s.pingWave -= 0.022;
          ctx.strokeStyle = `rgba(74,222,128,${s.pingWave.toFixed(2)})`;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(sx, sy, (1 - s.pingWave) * 150, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(sx - 26, sy - 5, 52, 10);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(sx - 8, sy - 11, 16, 22);
      }

      // Time-warp flash ring when jumping eras!
      if (s.warp > 0) {
        ctx.fillStyle = `rgba(168,230,195,${(s.warp * 0.72).toFixed(2)})`;
        ctx.fillRect(CX - PORTAL_R, CY - PORTAL_R, PORTAL_R * 2, PORTAL_R * 2);
      }

      ctx.restore();

      // Solid brass & emerald portal glass bezel ring
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(CX, CY, PORTAL_R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(CX, CY, PORTAL_R - 4, 0, Math.PI * 2);
      ctx.stroke();

      // Crisp corner HUD badges inside canvas
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath(); ctx.roundRect(14, 14, 178, 30, 10); ctx.fill();
      ctx.fillStyle = '#A7F3D0';
      ctx.font = '800 11.5px Poppins, sans-serif';
      ctx.fillText(`ERA: ${ERAS[s.eraIdx].label.toUpperCase()}`, 24, 33);

      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath(); ctx.roundRect(W - 168, 14, 154, 30, 10); ctx.fill();
      ctx.fillStyle = '#FDE047';
      ctx.textAlign = 'right';
      ctx.fillText(ERAS[s.eraIdx].accuracy, W - 26, 33);
      ctx.textAlign = 'left';

      // Bottom time-machine label bar
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath(); ctx.roundRect(CX - 102, H - 32, 204, 24, 12); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 10.5px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`YEAR: ${ERAS[s.eraIdx].year}`, CX, H - 16);
      ctx.textAlign = 'left';

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  const triggerPing = () => {
    playGpsPing();
    ref.current.pingWave = 1;
    setPings((p) => p + 1);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-3.5 items-start">
      {/* LEFT: Chrono-Portal Time Machine Canvas */}
      <div className="lg:col-span-8 flex flex-col gap-2.5">
        <div className="rounded-2xl overflow-hidden border-[3px] border-[#34D399] bg-[#081826] shadow-card">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            className="w-full h-auto block"
            aria-label="Interactive Chrono-Portal Time Machine"
          />
        </div>

        {/* Single neat row of 4 era buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ERAS.map((e, i) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEraIdx(i)}
              style={
                eraIdx === i
                  ? { backgroundColor: '#10552D', color: '#FFFFFF', borderColor: '#0E4A27' }
                  : { backgroundColor: '#FFFFFF', color: '#0E2433', borderColor: '#CBE6D4' }
              }
              className="px-3 py-2.5 rounded-xl text-xs font-extrabold border-2 transition whitespace-nowrap"
            >
              {i + 1}. {e.label}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT: Compact Aligned Mission + Controls */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-2">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[#E11D48]" /> Mission
          </h3>
          <p className="text-xs text-mv-ink leading-snug">{era.note}</p>
          <div className="h-2 rounded-full bg-[#E3EAE5] overflow-hidden">
            <div className="h-full rounded-full bg-[#16A34A] transition-all" style={{ width: `${(visited.length / 4) * 100}%` }} />
          </div>
          <p className="text-[11px] text-mv-muted flex items-start gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-[#D9911E] shrink-0 mt-0.5" />
            <span>Jump across all 4 eras ({visited.length}/4 visited) to watch accuracy leap 100 million×!</span>
          </p>
        </div>

        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-3">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Chrono Dial
          </h3>

          <div>
            <div className="flex justify-between text-[11.5px] font-bold text-mv-ink mb-1">
              <label htmlFor="tm-era">Warp Era</label>
              <span className="text-[#15803D]">{era.label}</span>
            </div>
            <input id="tm-era" type="range" min={0} max={3} step={1} value={eraIdx} onChange={(e) => setEraIdx(Number(e.target.value))} className="mv-slider" />
          </div>

          {eraIdx === 0 && (
            <div>
              <div className="flex justify-between text-[11.5px] font-bold text-mv-ink mb-1">
                <label htmlFor="tm-sun">Sun Position</label>
                <span className="text-[#D97706]">{sunHour}:00</span>
              </div>
              <input id="tm-sun" type="range" min={6} max={20} step={1} value={sunHour} onChange={(e) => setSunHour(Number(e.target.value))} className="mv-slider" />
            </div>
          )}

          {eraIdx === 3 && (
            <button
              type="button"
              onClick={triggerPing}
              style={{ backgroundColor: '#0284C7', color: '#FFFFFF' }}
              className="w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5"
            >
              <Radio className="w-4 h-4" /> Send Atomic GPS Ping
            </button>
          )}

          <div className="rounded-xl bg-[#0C2238] text-[#A7F3D0] px-3 py-2 text-center font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#FDE047]" />
            <span>{digitalTime}</span>
            <Sparkles className="w-3 h-3 text-[#38BDF8]" />
          </div>

          <p className="text-[10.5px] font-semibold text-mv-muted text-center border-t border-[#E6F1EA] pt-1.5">
            Accuracy: <strong className="text-[#10552D]">{era.accuracy}</strong> · Pings: <strong>{pings || exploredTracks.length}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
