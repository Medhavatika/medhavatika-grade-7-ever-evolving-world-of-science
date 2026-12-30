import { useEffect, useRef, useState } from 'react';
import {
  Target,
  SlidersHorizontal,
  Lightbulb,
  RotateCcw,
  Thermometer,
} from 'lucide-react';
import { playLidSnap, playTabClick } from '../utils/soundEffects.js';

/**
 * Innovative Glass Jar Heat-Transfer Simulator (Grade 7 Heat Transfer in Nature)
 * - Realistic rounded crystal glass jar with threaded rim, specular highlights, & wooden lab bench
 * - Switchable insulation shells: Single Glass Jar | Ceramic Sleeve | Double-Wall Vacuum Flask
 * - Clickable snap-on lid with condensation droplets underneath & curly rising steam when open
 * - Live side-mounted glass thermometer + real-time Cooling Curve sparkline inside the canvas!
 */
const W = 640;
const H = 370;
const JAR = { x: 112, y: 92, w: 184, h: 214 };

const JARS = [
  { id: 'glass', name: 'Glass Jar', k: 0.088, rim: '#4A7B93', wall: '#BAE6FD', desc: 'Single thin wall' },
  { id: 'ceramic', name: 'Ceramic Sleeve', k: 0.052, rim: '#B45309', wall: '#F59E0B', desc: 'Thick clay jacket' },
  { id: 'flask', name: 'Vacuum Flask', k: 0.019, rim: '#10552D', wall: '#34D399', desc: 'Double-wall seal' },
];

export default function HeatParticlesSim({ completed, onComplete }) {
  const canvasRef = useRef(null);
  const [matId, setMatId] = useState('glass');
  const [lidOn, setLidOn] = useState(false);
  const [roomTemp, setRoomTemp] = useState(25);
  const [temp, setTemp] = useState(80);
  const [minutes, setMinutes] = useState(0);

  const simRef = useRef({
    molecules: Array.from({ length: 30 }, () => ({
      x: JAR.x + 24 + Math.random() * (JAR.w - 48),
      y: JAR.y + 44 + Math.random() * (JAR.h - 68),
      vx: (Math.random() - 0.5) * 3.4,
      vy: (Math.random() - 0.5) * 3.4,
    })),
    steam: [],
    drops: [],
    history: [{ m: 0, t: 80 }],
    temp: 80,
    minutes: 0,
    matId: 'glass',
    lidOn: false,
    roomTemp: 25,
    frame: 0,
    doneSent: false,
  });

  useEffect(() => {
    simRef.current.matId = matId;
    simRef.current.lidOn = lidOn;
    simRef.current.roomTemp = roomTemp;
  }, [matId, lidOn, roomTemp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const tick = () => {
      const s = simRef.current;
      s.frame += 1;
      const jar = JARS.find((j) => j.id === s.matId) || JARS[0];
      const k = s.lidOn ? jar.k * 0.42 : jar.k;

      if (s.minutes < 15 && s.frame % 10 === 0) {
        s.minutes = Math.min(15, s.minutes + 0.5);
        s.temp = s.roomTemp + (80 - s.roomTemp) * Math.exp(-k * s.minutes);
        s.history.push({ m: s.minutes, t: s.temp });
        setMinutes(s.minutes);
        setTemp(Number(s.temp.toFixed(1)));
        if (s.minutes >= 15 && s.temp >= 58 && !s.doneSent) {
          s.doneSent = true;
          onComplete();
        }
      }

      // Airy bright lab backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#EDF6FB');
      bg.addColorStop(0.8, '#F6FBF9');
      bg.addColorStop(1, '#E2F0E8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Warm wooden bench under jar
      const benchY = JAR.y + JAR.h + 4;
      ctx.fillStyle = '#D7B892';
      ctx.fillRect(0, benchY, W, H - benchY);
      ctx.fillStyle = '#E8CFAF';
      ctx.fillRect(0, benchY, W, 6);

      // Soft contact shadow under jar
      ctx.fillStyle = 'rgba(14,36,51,0.16)';
      ctx.beginPath();
      ctx.ellipse(JAR.x + JAR.w / 2, benchY + 6, JAR.w * 0.48, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rising steam puffs when lid is OPEN
      if (!s.lidOn && s.temp > s.roomTemp + 8 && s.frame % 6 === 0 && s.steam.length < 28) {
        s.steam.push({
          x: JAR.x + 36 + Math.random() * (JAR.w - 72),
          y: JAR.y - 6,
          vy: -0.9 - Math.random() * 0.7,
          r: 8 + Math.random() * 5,
          life: 1,
        });
      }
      s.steam = s.steam.filter((p) => p.life > 0);
      s.steam.forEach((p) => {
        p.y += p.vy;
        p.x += Math.sin(s.frame * 0.06 + p.y * 0.08) * 0.55;
        p.r += 0.12;
        p.life -= 0.015;
        ctx.fillStyle = `rgba(255,255,255,${(p.life * 0.7).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Double-wall outer vacuum jacket (for Flask) or ceramic band
      if (s.matId === 'flask') {
        ctx.fillStyle = 'rgba(16,85,45,0.16)';
        ctx.strokeStyle = '#10552D';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(JAR.x - 14, JAR.y + 18, JAR.w + 28, JAR.h - 14, 30);
        ctx.fill();
        ctx.stroke();
      } else if (s.matId === 'ceramic') {
        ctx.fillStyle = 'rgba(217,119,6,0.2)';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(JAR.x - 7, JAR.y + 62, JAR.w + 14, JAR.h - 90, 12);
        ctx.fill();
        ctx.stroke();
      }

      // Inner crystal glass jar silhouette
      const heatRatio = Math.max(0, Math.min(1, (s.temp - 20) / 60));
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(JAR.x, JAR.y, JAR.w, JAR.h, 28);
      ctx.fillStyle = 'rgba(224, 242, 254, 0.42)';
      ctx.fill();
      ctx.clip();

      // Warm golden-amber tea liquid shifting cooler as it loses heat
      const liquidTop = JAR.y + 42;
      const lr = Math.round(168 + heatRatio * 74);
      const lg = Math.round(145 + heatRatio * 18);
      const lb = Math.round(135 - heatRatio * 70);
      const liqGrad = ctx.createLinearGradient(0, liquidTop, 0, JAR.y + JAR.h);
      liqGrad.addColorStop(0, `rgba(${lr}, ${lg}, ${lb}, 0.85)`);
      liqGrad.addColorStop(1, `rgba(${Math.max(40, lr - 42)}, ${Math.max(40, lg - 36)}, ${Math.max(30, lb - 30)}, 0.92)`);
      ctx.fillStyle = liqGrad;
      ctx.fillRect(JAR.x, liquidTop, JAR.w, JAR.h);

      // Surface meniscus highlight
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.ellipse(JAR.x + JAR.w / 2, liquidTop, JAR.w / 2 - 4, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bouncing glowing heat molecules scaled by temperature!
      const speedMul = 0.25 + heatRatio * 1.15;
      s.molecules.forEach((m) => {
        m.x += m.vx * speedMul;
        m.y += m.vy * speedMul;
        if (m.x < JAR.x + 16) { m.x = JAR.x + 16; m.vx = Math.abs(m.vx); }
        if (m.x > JAR.x + JAR.w - 16) { m.x = JAR.x + JAR.w - 16; m.vx = -Math.abs(m.vx); }
        if (m.y < liquidTop + 12) { m.y = liquidTop + 12; m.vy = Math.abs(m.vy); }
        if (m.y > JAR.y + JAR.h - 14) { m.y = JAR.y + JAR.h - 14; m.vy = -Math.abs(m.vy); }

        ctx.fillStyle = heatRatio > 0.6 ? '#FEF08A' : heatRatio > 0.35 ? '#FDBA74' : '#93C5FD';
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Condensation droplets on inside glass when lid is ON!
      if (s.lidOn) {
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        [24, 48, 76, 108, 138, 158].forEach((ox, i) => {
          ctx.beginPath();
          ctx.arc(JAR.x + ox, JAR.y + 18 + (i % 2) * 10, 3.2, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Glossy glass curved vertical shine reflections
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.beginPath();
      ctx.roundRect(JAR.x + 14, JAR.y + 16, 16, JAR.h - 36, 8);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath();
      ctx.roundRect(JAR.x + 36, JAR.y + 26, 7, JAR.h - 60, 4);
      ctx.fill();

      ctx.restore();

      // Crystal jar outer border + double-rimmed glass neck
      ctx.strokeStyle = '#33657B';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(JAR.x, JAR.y, JAR.w, JAR.h, 28);
      ctx.stroke();

      // Threaded glass rim collar
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.strokeStyle = '#33657B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(JAR.x + 16, JAR.y - 10, JAR.w - 32, 16, 6);
      ctx.fill();
      ctx.stroke();

      // Clickable Cork / Forest Lid
      if (s.lidOn) {
        ctx.fillStyle = '#15803D';
        ctx.strokeStyle = '#0E4A27';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(JAR.x + 8, JAR.y - 24, JAR.w - 16, 20, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.roundRect(JAR.x + JAR.w / 2 - 22, JAR.y - 36, 44, 14, 6);
        ctx.fill();
      } else {
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.roundRect(JAR.x + 12, JAR.y - 30, JAR.w - 24, 16, 6);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#334155';
        ctx.font = '700 10.5px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Click rim to seal LID', JAR.x + JAR.w / 2, JAR.y - 18);
        ctx.textAlign = 'left';
      }

      // Live Side-Mounted Glass Thermometer
      const tx = 58;
      const ty = 104;
      const th = 168;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#33657B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(tx - 8, ty, 16, th, 8);
      ctx.fill();
      ctx.stroke();
      const fillH = Math.max(12, (s.temp / 100) * (th - 16));
      ctx.fillStyle = s.temp >= 58 ? '#EF4444' : '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(tx - 4, ty + th - 8 - fillH, 8, fillH, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, ty + th + 6, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0E2433';
      ctx.font = '800 11px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${s.temp.toFixed(0)}°`, tx, ty - 10);
      ctx.textAlign = 'left';

      // Embedded Live Cooling Curve Card on right side of canvas!
      const gx = 344;
      const gy = 86;
      const gw = 266;
      const gh = 186;
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.strokeStyle = '#CBE6D4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(gx, gy, gw, gh, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#10552D';
      ctx.font = '800 12px Poppins, sans-serif';
      ctx.fillText('Live Cooling Curve (°C vs min)', gx + 14, gy + 24);

      const px = gx + 32;
      const py = gy + 42;
      const pw = gw - 48;
      const ph = gh - 68;
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      [25, 58, 80].forEach((val) => {
        const yy = py + ph - ((val - 20) / 65) * ph;
        ctx.beginPath();
        ctx.moveTo(px, yy);
        ctx.lineTo(px + pw, yy);
        ctx.stroke();
        ctx.fillStyle = val === 58 ? '#15803D' : '#64748B';
        ctx.font = '700 9.5px Poppins, sans-serif';
        ctx.fillText(`${val}°`, gx + 6, yy + 3);
      });

      // Goal dashed line at 58°C
      const goalY = py + ph - ((58 - 20) / 65) * ph;
      ctx.strokeStyle = 'rgba(22, 163, 74, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(px, goalY);
      ctx.lineTo(px + pw, goalY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Control curve (Open Glass Jar)
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let m = 0; m <= 15; m += 0.5) {
        const ct = s.roomTemp + (80 - s.roomTemp) * Math.exp(-0.088 * m);
        const cx = px + (m / 15) * pw;
        const cy = py + ph - ((ct - 20) / 65) * ph;
        if (m === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Active jar curve
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      s.history.forEach((pt, idx) => {
        const cx = px + (pt.m / 15) * pw;
        const cy = py + ph - ((pt.t - 20) / 65) * ph;
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '600 9.5px Poppins, sans-serif';
      ctx.fillText('Dashed = Open Glass  |  Green = Your Jar', gx + 18, gy + gh - 10);

      // Top HUD pill
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(14, 14, 210, 28);
      ctx.fillStyle = '#0E2433';
      ctx.font = '700 12px Poppins, sans-serif';
      ctx.fillText(`t = ${s.minutes.toFixed(1)} min  |  ${s.temp.toFixed(1)}°C`, 24, 32);

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const restartTest = () => {
    simRef.current.minutes = 0;
    simRef.current.temp = 80;
    simRef.current.history = [{ m: 0, t: 80 }];
    simRef.current.steam = [];
    setMinutes(0);
    setTemp(80);
  };

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    if (x > JAR.x - 10 && x < JAR.x + JAR.w + 10 && y < JAR.y + 40) {
      playLidSnap(!lidOn);
      setLidOn((l) => !l);
      restartTest();
    }
  };

  const lossRate = lidOn ? (matId === 'flask' ? 'Very Low' : 'Low') : matId === 'glass' ? 'High' : 'Medium';
  const passed = temp >= 58 && minutes >= 15;
  const missionPct = Math.round((minutes / 15) * 100);

  return (
    <div className="grid lg:grid-cols-12 gap-3.5 items-start">
      {/* LEFT: Realistic Glass Jar + Thermometer + Embedded Cooling Curve */}
      <div className="lg:col-span-8 flex flex-col gap-2.5">
        <div className="rounded-2xl overflow-hidden border-[3px] border-[#60A5FA] bg-[#EDF6FB] shadow-card">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onClick={handleCanvasClick}
            className="w-full h-auto block cursor-pointer"
            aria-label="Interactive glass jar heat transfer canvas — click lid to seal"
          />
        </div>

        {/* Single crisp row of Jar Material Buttons + Restart */}
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-2.5 shadow-card flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {JARS.map((j) => {
              const active = matId === j.id;
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => { setMatId(j.id); restartTest(); }}
                  style={
                    active
                      ? { backgroundColor: '#10552D', color: '#FFFFFF', borderColor: '#0E4A27' }
                      : { backgroundColor: '#F6FAF7', color: '#0E2433', borderColor: '#D7EBDE' }
                  }
                  className="px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold transition"
                >
                  {j.name}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={restartTest}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F2FAF5] border border-[#CBE6D4] text-xs font-bold text-mv-slate hover:text-[#10552D]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restart 15m
          </button>
        </div>
      </div>

      {/* RIGHT: Compact Aligned Mission + Controls */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-2">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[#E11D48]" /> Mission
          </h3>
          <p className="text-xs text-mv-ink leading-snug">
            {passed || completed
              ? `🎉 Kept warm! ${temp.toFixed(1)}°C after 15 min — watch your green curve stay above the dashed 58°C line!`
              : 'Keep the tea above 58°C after 15 simulated minutes! Compare open glass vs. sealed insulation.'}
          </p>
          <div className="h-2 rounded-full bg-[#E3EAE5] overflow-hidden">
            <div className="h-full rounded-full bg-[#16A34A] transition-all" style={{ width: `${missionPct}%` }} />
          </div>
          <p className="text-[11px] text-mv-muted flex items-start gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-[#D9911E] shrink-0 mt-0.5" />
            <span>Change <strong>one variable</strong> (jar OR lid) per run for a fair test!</span>
          </p>
        </div>

        <div className="bg-white border-2 border-[#CBE6D4] rounded-2xl p-3.5 shadow-card space-y-3">
          <h3 className="font-display font-extrabold text-sm text-[#10552D] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Controls
          </h3>

          <div>
            <div className="flex justify-between text-[11.5px] font-bold text-mv-ink mb-1">
              <label htmlFor="hj-room">Room temperature</label>
              <span className="text-[#15803D]">{roomTemp}°C</span>
            </div>
            <input id="hj-room" type="range" min={10} max={35} value={roomTemp} onChange={(e) => { setRoomTemp(Number(e.target.value)); restartTest(); }} className="mv-slider" />
          </div>

          <button
            type="button"
            onClick={() => {
              playLidSnap(!lidOn);
              setLidOn((l) => !l);
              restartTest();
            }}
            style={{ backgroundColor: lidOn ? '#10552D' : '#0284C7', color: '#FFFFFF' }}
            className="w-full py-2.5 rounded-xl text-xs font-extrabold transition shadow-sm"
          >
            {lidOn ? 'Remove Lid (Release Steam)' : 'Snap Lid ON (Trap Heat)'}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-[#E6F1EA] text-center">
            <div className="rounded-xl bg-[#EEF9F2] py-1.5">
              <p className="text-[10px] font-bold uppercase text-mv-muted flex items-center justify-center gap-1">
                <Thermometer className="w-3 h-3" /> Temp
              </p>
              <p className="font-display font-extrabold text-sm text-[#10552D]">{temp.toFixed(1)}°C</p>
            </div>
            <div className="rounded-xl bg-[#FEF3C7] py-1.5">
              <p className="text-[10px] font-bold uppercase text-[#92400E]">Heat Loss</p>
              <p className="font-display font-extrabold text-xs text-[#92400E] mt-0.5">{lossRate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
