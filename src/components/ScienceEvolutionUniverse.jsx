import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  RefreshCw,
  ArrowRight,
  GitBranch,
  Lightbulb,
  Compass,
  FlaskConical,
  Rocket,
  Eye,
} from 'lucide-react';
import {
  UNIVERSE_CENTER,
  UNIVERSE_NODES,
  UNIVERSE_LINKS,
} from '../data/evolutionUniverseData.js';
import { playNodePop, playTabClick, playCorrect, playWrong } from '../utils/soundEffects.js';

/** Bright, high-contrast colors for each node so the diagram bursts with life */
const VIVID_THEME = {
  curiosity: { main: '#16A34A', dark: '#14532D', light: '#DCFCE7', ring: '#4ADE80' },
  investigation: { main: '#0284C7', dark: '#0C4A6E', light: '#E0F2FE', ring: '#38BDF8' },
  experiments: { main: '#EA8A13', dark: '#7C2D12', light: '#FEF3C7', ring: '#FBBF24' },
  discoveries: { main: '#15803D', dark: '#0B4624', light: '#DCFCE7', ring: '#34D399' },
  innovations: { main: '#4F46E5', dark: '#312E81', light: '#E0E7FF', ring: '#818CF8' },
  future: { main: '#E11D48', dark: '#881337', light: '#FFE4E6', ring: '#FB7185' },
};

/** Larger node coordinates inside a clean spacious 760 × 540 viewBox */
const BIG_POS = {
  center: { x: 380, y: 270 },
  curiosity: { x: 380, y: 72 },
  investigation: { x: 615, y: 170 },
  experiments: { x: 615, y: 372 },
  discoveries: { x: 380, y: 468 },
  innovations: { x: 145, y: 372 },
  future: { x: 145, y: 170 },
};

/** Bold animated SVG micro-illustrations (scaled large for instant visual clarity) */
function NodeArtwork({ id, color, active }) {
  switch (id) {
    case 'curiosity':
      return (
        <motion.g
          transform="scale(1.45)"
          animate={active ? { y: [-1.5, 1.5, -1.5], rotate: [-5, 5, -5] } : { y: [-1, 1, -1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M-11 -4 C-16 -13, -2 -13, 0 -2 C2 -13, 16 -13, 11 -4 C15 5, 4 11, 0 4 C-4 11, -15 5, -11 -4 Z" fill={color} />
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      );
    case 'investigation':
      return (
        <motion.g
          transform="scale(1.45)"
          animate={active ? { x: [-2, 2, -2] } : { x: [-1, 1, -1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="-2" cy="-2" r="8" fill="#FFFFFF" stroke={color} strokeWidth="3" />
          <circle cx="-4" cy="-4" r="2.4" fill={color} fillOpacity="0.4" />
          <line x1="4" y1="4" x2="11" y2="11" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        </motion.g>
      );
    case 'experiments':
      return (
        <g transform="scale(1.45)">
          <path d="M-4.5 -10 L4.5 -10 L4.5 -3 L10.5 9 Q11.5 12 8.5 12 L-8.5 12 Q-11.5 12 -10.5 9 L-4.5 -3 Z" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
          <path d="M-7.5 3.5 L7.5 3.5 L9.5 10 L-9.5 10 Z" fill={color} />
          <motion.circle
            cx="-2"
            cy="2"
            r="2.2"
            fill={color}
            animate={{ cy: [3, -12], opacity: [0.95, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.circle
            cx="3"
            cy="4"
            r="1.8"
            fill="#F59E0B"
            animate={{ cy: [4, -10], opacity: [0.9, 0] }}
            transition={{ duration: 2.0, delay: 0.65, repeat: Infinity, ease: 'easeOut' }}
          />
        </g>
      );
    case 'discoveries':
      return (
        <motion.g
          transform="scale(1.45)"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'linear' }}
        >
          <circle r="10.5" fill="none" stroke={color} strokeWidth="2" strokeDasharray="3 3" />
          <path d="M0 -9 L2.8 -2.8 L9 0 L2.8 2.8 L0 9 L-2.8 2.8 L-9 0 L-2.8 -2.8 Z" fill={color} />
        </motion.g>
      );
    case 'innovations':
      return (
        <motion.g
          transform="scale(1.45)"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        >
          <circle r="7.2" fill="none" stroke={color} strokeWidth="3.2" />
          <circle r="2.8" fill={color} />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <rect key={deg} x="-1.9" y="-11.5" width="3.8" height="4.8" rx="1" fill={color} transform={`rotate(${deg})`} />
          ))}
        </motion.g>
      );
    default:
      return (
        <motion.g
          transform="scale(1.45)"
          animate={active ? { y: [-2, 1.5, -2] } : { y: [-1, 1, -1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M0 -11 Q7.5 -3 5.5 6 L-5.5 6 Q-7.5 -3 0 -11 Z" fill={color} />
          <circle cx="0" cy="-2" r="2.3" fill="#FFFFFF" />
          <path d="M-5.5 3 L-9.5 9.5 L-4 7 Z M5.5 3 L9.5 9.5 L4 7 Z" fill={color} fillOpacity="0.78" />
          <motion.path d="M-3.2 7 L0 13.5 L3.2 7 Z" fill="#F59E0B" animate={{ scaleY: [0.8, 1.35, 0.8] }} transition={{ duration: 0.45, repeat: Infinity }} />
        </motion.g>
      );
  }
}

function makeCurvePath(fromId, toId, curve = 0) {
  const a = BIG_POS[fromId] || BIG_POS.center;
  const b = BIG_POS[toId] || BIG_POS.center;
  if (curve === 0) return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * curve;
  const cy = my + (dx / len) * curve;
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

export default function ScienceEvolutionUniverse({ completedIds = [], onCompleteNode, onResetUniverse }) {
  const [selectedId, setSelectedId] = useState('center');
  const [filterMode, setFilterMode] = useState('all');
  const [quizFeedback, setQuizFeedback] = useState({});
  const [testedSamples, setTestedSamples] = useState([]);
  const [flippedShifts, setFlippedShifts] = useState([]);
  const [pickedFrontier, setPickedFrontier] = useState(null);

  const activeNode = useMemo(
    () => UNIVERSE_NODES.find((n) => n.id === selectedId) || null,
    [selectedId]
  );

  const activeTheme = activeNode ? VIVID_THEME[activeNode.id] : null;

  const visibleLinks = useMemo(
    () => (filterMode === 'feedback' ? UNIVERSE_LINKS.filter((l) => l.type === 'feedback') : UNIVERSE_LINKS),
    [filterMode]
  );

  const isLinkHighlighted = (link) => {
    if (selectedId === 'center') return filterMode === 'feedback' ? link.type === 'feedback' : link.type !== 'spoke';
    return link.from === selectedId || link.to === selectedId;
  };

  const completionPct = Math.round((completedIds.length / UNIVERSE_NODES.length) * 100);

  const handleOptionPick = (nodeId, option) => {
    setQuizFeedback((prev) => ({ ...prev, [nodeId]: option }));
    if (option.correct) {
      playCorrect();
      onCompleteNode(nodeId);
    } else {
      playWrong();
    }
  };

  const handleDropSample = (sample) => {
    playNodePop(sample.id === 'soap' ? 3 : 1);
    const next = testedSamples.includes(sample.id) ? testedSamples : [...testedSamples, sample.id];
    setTestedSamples(next);
    if (next.length >= 3) {
      playCorrect();
      onCompleteNode('experiments');
    }
  };

  const handleFlipShift = (shiftId) => {
    playTabClick();
    const next = flippedShifts.includes(shiftId) ? flippedShifts : [...flippedShifts, shiftId];
    setFlippedShifts(next);
    if (next.length >= 2) {
      playCorrect();
      onCompleteNode('discoveries');
    }
  };

  const handlePickFrontier = (frontier) => {
    playNodePop(5);
    setPickedFrontier(frontier);
    onCompleteNode('future');
    setFilterMode('feedback');
  };

  const activeSampleColor = (() => {
    const last = testedSamples[testedSamples.length - 1];
    return last === 'soap' ? '#9E3223' : '#F5C518';
  })();

  return (
    <div className="space-y-4">
      {/* Top Legend & Toggle Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mv-glass-strip rounded-2xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-mv-slate">
          <span className="inline-flex items-center gap-1.5 text-[#15803D]">
            <span className="w-6 h-1 bg-[#15803D] rounded-full" /> Discovery Flow
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#E11D48]">
            <span className="w-6 h-0.5 border-b-2 border-dashed border-[#E11D48]" /> Feedback Loops
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D]">
            <CheckCircle2 className="w-3.5 h-3.5" /> {completedIds.length}/6 Explored
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterMode === 'all' ? 'mv-pill-active' : 'mv-pill-glass'
            }`}
          >
            All Connections
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('feedback')}
            style={
              filterMode === 'feedback'
                ? { backgroundColor: '#E11D48', color: '#FFFFFF', borderColor: '#BE123C' }
                : { backgroundColor: '#FFFFFF', color: '#0E2433', borderColor: '#D7EBDE' }
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Feedback Loops
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedId('center');
              setFilterMode('all');
              setQuizFeedback({});
              setTestedSamples([]);
              setFlippedShifts([]);
              setPickedFrontier(null);
              if (onResetUniverse) onResetUniverse();
            }}
            aria-label="Reset Science Evolution Universe"
            title="Reset exploration"
            className="p-2 rounded-xl border border-[#D7EBDE] bg-white text-mv-slate hover:text-[#15803D]"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split: Big Bold Colorful Diagram + Clear Visual Panel */}
      <div className="grid lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT: BIG BOLD COLORFUL SVG UNIVERSE — vertically centered, zero empty pocket */}
        <div className="lg:col-span-7 bg-white border-2 border-[#CBE6D4] rounded-3xl p-3 shadow-card flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 760 540"
            className="w-full h-auto block select-none"
            role="group"
            aria-label="Interactive Science Evolution Universe diagram"
          >
            <defs>
              <radialGradient id="uniBg" cx="50%" cy="50%" r="58%">
                <stop offset="0%" stopColor="#DCFCE7" stopOpacity="0.7" />
                <stop offset="48%" stopColor="#ECFEFF" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </radialGradient>
              <linearGradient id="hubGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22C55E" />
                <stop offset="48%" stopColor="#15803D" />
                <stop offset="100%" stopColor="#0E5A52" />
              </linearGradient>
              <marker id="arrowFlow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803D" />
              </marker>
              <marker id="arrowLoop" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#E11D48" />
              </marker>
            </defs>

            {/* Vibrant soft watercolor aura */}
            <rect width="760" height="540" rx="22" fill="url(#uniBg)" />
            <circle cx="145" cy="170" r="95" fill="#FFE4E6" fillOpacity="0.45" />
            <circle cx="615" cy="170" r="95" fill="#E0F2FE" fillOpacity="0.5" />
            <circle cx="615" cy="372" r="95" fill="#FEF3C7" fillOpacity="0.5" />
            <circle cx="145" cy="372" r="95" fill="#E0E7FF" fillOpacity="0.45" />

            {/* Rotating dashed orbital track */}
            <motion.circle
              cx="380"
              cy="270"
              r="212"
              fill="none"
              stroke="#86EFAC"
              strokeWidth="2.5"
              strokeDasharray="8 12"
              animate={{ rotate: 360 }}
              transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '380px 270px' }}
            />

            {/* Bold Animated Connecting Paths + Glowing Pulse Packets */}
            {visibleLinks.map((link, idx) => {
              const d = makeCurvePath(link.from, link.to, link.curve * 1.15);
              const hi = isLinkHighlighted(link);
              const isFeedback = link.type === 'feedback';
              const isSpoke = link.type === 'spoke';
              const strokeColor = isFeedback ? '#E11D48' : isSpoke ? '#86EFAC' : '#15803D';

              return (
                <g key={link.id}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={hi ? (isFeedback ? 4.2 : 3.6) : 1.8}
                    strokeOpacity={hi ? 0.92 : 0.25}
                    strokeDasharray={isFeedback ? '9 7' : isSpoke ? '4 7' : 'none'}
                    markerEnd={!isSpoke && hi ? (isFeedback ? 'url(#arrowLoop)' : 'url(#arrowFlow)') : undefined}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: idx * 0.03 }}
                  />
                  {hi && !isSpoke && (
                    <circle r={isFeedback ? 6.2 : 5.2} fill={isFeedback ? '#FB7185' : '#22C55E'} stroke="#FFFFFF" strokeWidth="2">
                      <animateMotion dur={isFeedback ? '2.5s' : '3.1s'} repeatCount="indefinite" path={d} />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* BIG BOLD CENTER HUB */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'center'}
              aria-label="Center hub: The Ever-Evolving World of Science"
              onClick={() => setSelectedId('center')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId('center');
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <motion.circle
                cx="380"
                cy="270"
                r="92"
                fill="#22C55E"
                fillOpacity="0.18"
                animate={{ r: [88, 102, 88], opacity: [0.28, 0.08, 0.28] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle
                cx="380"
                cy="270"
                r="84"
                fill="url(#hubGrad)"
                stroke={selectedId === 'center' ? '#FBBF24' : '#BBF7D0'}
                strokeWidth={selectedId === 'center' ? 6 : 4}
              />
              {/* Live completion arc */}
              <circle
                cx="380"
                cy="270"
                r="75"
                fill="none"
                stroke="#FDE047"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={`${(completionPct / 100) * 471} 471`}
                transform="rotate(-90 380 270)"
              />
              <foreignObject x="308" y="218" width="144" height="106">
                <div className="w-full h-full flex flex-col items-center justify-center text-center text-white px-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full text-[#FEF08A]">
                    {completedIds.length}/6 Explored
                  </span>
                  <span className="font-display font-extrabold text-[15px] leading-tight mt-1.5 drop-shadow-sm">
                    {UNIVERSE_CENTER.title}
                  </span>
                  <span className="font-display font-bold text-[12.5px] text-[#BBF7D0] leading-tight mt-0.5">
                    {UNIVERSE_CENTER.subtitle}
                  </span>
                </div>
              </foreignObject>
            </g>

            {/* 6 BIG BOLD COLORFUL ORBITING NODES */}
            {UNIVERSE_NODES.map((node) => {
              const pos = BIG_POS[node.id];
              const theme = VIVID_THEME[node.id];
              const isSelected = selectedId === node.id;
              const isDone = completedIds.includes(node.id);
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.label}${isDone ? ' (completed)' : ''}`}
                  onClick={() => {
                    playNodePop(UNIVERSE_NODES.findIndex((x) => x.id === node.id));
                    setSelectedId(node.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <motion.circle
                      r="56"
                      fill={theme.main}
                      fillOpacity="0.2"
                      animate={{ r: [54, 62, 54] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                  )}
                  <circle
                    r="48"
                    fill={theme.light}
                    stroke={isSelected ? theme.dark : theme.main}
                    strokeWidth={isSelected ? 5.5 : 4}
                  />

                  <g transform="translate(0, -10)">
                    <NodeArtwork id={node.id} color={theme.main} active={isSelected} />
                  </g>

                  {/* Big Bold Label Pill with generous side padding */}
                  <rect
                    x="-76"
                    y="24"
                    width="152"
                    height="28"
                    rx="14"
                    fill={isSelected ? theme.dark : theme.main}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text
                    x="0"
                    y="42.5"
                    textAnchor="middle"
                    fontSize="11.6"
                    fontWeight="800"
                    fill="#FFFFFF"
                  >
                    {node.label}
                  </text>

                  {/* Bold completion checkmark */}
                  {isDone && (
                    <g transform="translate(36, -34)">
                      <circle r="13" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2.5" />
                      <path
                        d="M-5.5 0 L-1.5 4 L5.5 -4"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* RIGHT: VIBRANT, COMPACT, PERFECTLY ALIGNED PANEL — instant visible */}
        <div className="lg:col-span-5 flex flex-col">
            {!activeNode ? (
              <div
                key="center-panel"
                className="flex-1 bg-white border-2 border-[#CBE6D4] rounded-3xl overflow-hidden shadow-card flex flex-col justify-between"
              >
                {/* Colorful gradient header strip */}
                <div
                  style={{ background: 'linear-gradient(120deg, #10552D 0%, #15803D 55%, #0284C7 100%)' }}
                  className="p-4 text-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                      <GitBranch className="w-3.5 h-3.5" /> Science Web
                    </span>
                    <span className="font-display font-extrabold text-base text-[#FEF08A]">{completionPct}%</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold leading-tight mt-1.5">
                    Science Never Moves in One Straight Line!
                  </h3>
                </div>

                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  {/* 3 crisp compact colorful visual tiles */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#DCFCE7] border border-[#86EFAC]">
                      <Eye className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#14532D] leading-snug">
                        <strong>1. Wonder & Investigate</strong> — Notice clues & plan a fair test.
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FCD34D]">
                      <FlaskConical className="w-4 h-4 text-[#7C2D12] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#7C2D12] leading-snug">
                        <strong>2. Experiment & Discover</strong> — Evidence updates old ideas!
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#FFE4E6] border border-[#FDA4AF]">
                      <Rocket className="w-4 h-4 text-[#881337] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#881337] leading-snug">
                        <strong>3. Loop Back Forward</strong> — Future tech sparks new questions ↺
                      </p>
                    </div>
                  </div>

                  {/* Color-coded quick node launchers */}
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-mv-muted mb-1.5">
                      Tap any colourful node:
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {UNIVERSE_NODES.map((n) => {
                        const th = VIVID_THEME[n.id];
                        const done = completedIds.includes(n.id);
                        return (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => setSelectedId(n.id)}
                            style={{ backgroundColor: th.light, borderColor: th.ring, color: th.dark }}
                            className="text-left px-3 py-2 rounded-xl border-2 text-xs font-extrabold flex items-center justify-between transition hover:scale-[1.02]"
                          >
                            <span className="truncate">{n.label}</span>
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: '#16A34A' }} />
                            ) : (
                              <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={activeNode.id}
                className="flex-1 bg-white border-2 rounded-3xl overflow-hidden shadow-card flex flex-col justify-between"
                style={{ borderColor: activeTheme.ring }}
              >
                {/* Matching vibrant header banner for selected node */}
                <div
                  style={{ background: `linear-gradient(120deg, ${activeTheme.dark} 0%, ${activeTheme.main} 100%)` }}
                  className="p-5 text-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/25">
                      {activeNode.shortTag}
                    </span>
                    {completedIds.includes(activeNode.id) ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold bg-white/25 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done!
                      </span>
                    ) : (
                      <span className="text-[11px] opacity-85">Complete activity</span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold mt-2">{activeNode.label}</h3>
                  <p className="text-xs sm:text-[13px] text-white/95 mt-1 leading-snug">
                    {activeNode.summary}
                  </p>
                </div>

                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  {/* Fun Mini-Activity Box */}
                  <div
                    className="rounded-2xl border-2 p-4 space-y-2.5"
                    style={{ backgroundColor: activeTheme.light, borderColor: activeTheme.ring }}
                  >
                    <p className="text-xs font-extrabold flex items-center gap-1.5" style={{ color: activeTheme.dark }}>
                      <Sparkles className="w-4 h-4" /> {activeNode.activityTitle}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-mv-ink leading-snug">
                      {activeNode.activityPrompt}
                    </p>

                    {(activeNode.activityType === 'question-flip' ||
                      activeNode.activityType === 'fair-test-fix' ||
                      activeNode.activityType === 'match-innovation') && (
                      <div className="space-y-2">
                        {activeNode.options.map((opt) => {
                          const chosen = quizFeedback[activeNode.id]?.id === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleOptionPick(activeNode.id, opt)}
                              style={
                                chosen
                                  ? opt.correct
                                    ? { backgroundColor: '#15803D', borderColor: '#14532D', color: '#FFFFFF' }
                                    : { backgroundColor: '#DC2626', borderColor: '#991B1B', color: '#FFFFFF' }
                                  : { backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0E2433' }
                              }
                              className="w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-[13px] font-bold transition hover:scale-[1.01]"
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                        {quizFeedback[activeNode.id] && (
                          <p aria-live="polite" className="text-xs font-bold leading-snug pt-1 text-mv-ink">
                            {quizFeedback[activeNode.id].feedback}
                          </p>
                        )}
                      </div>
                    )}

                    {activeNode.activityType === 'mini-drop' && (
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-3 bg-white border border-mv-border rounded-xl p-3">
                          <div
                            className="w-12 h-12 rounded-xl border-2 border-black/10 shrink-0 transition-colors duration-500 shadow-inner"
                            style={{ backgroundColor: activeSampleColor }}
                          />
                          <p className="text-xs font-semibold text-mv-ink leading-snug">
                            {testedSamples.length === 0
                              ? 'Tap all 3 bottles to test this yellow turmeric strip!'
                              : testedSamples[testedSamples.length - 1] === 'soap'
                                ? 'Boom! Soap (base) flipped it reddish-brown!'
                                : 'Stayed golden yellow — keep testing!'}
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {activeNode.samples.map((s) => {
                            const done = testedSamples.includes(s.id);
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => handleDropSample(s)}
                                style={
                                  done
                                    ? { backgroundColor: s.color, color: s.id === 'soap' ? '#FFFFFF' : '#451A03', borderColor: '#0E2433' }
                                    : { backgroundColor: '#FFFFFF', color: '#0E2433', borderColor: '#CBD5E1' }
                                }
                                className="px-2 py-2.5 rounded-xl border-2 text-xs font-extrabold transition"
                              >
                                {s.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeNode.activityType === 'then-now' && (
                      <div className="space-y-2">
                        {activeNode.shifts.map((sh) => {
                          const flipped = flippedShifts.includes(sh.id);
                          return (
                            <button
                              key={sh.id}
                              type="button"
                              onClick={() => handleFlipShift(sh.id)}
                              style={
                                flipped
                                  ? { backgroundColor: '#15803D', borderColor: '#14532D', color: '#FFFFFF' }
                                  : { backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0E2433' }
                              }
                              className="w-full text-left p-3 rounded-xl border-2 text-xs transition"
                            >
                              {flipped ? (
                                <>
                                  <span className="text-[10px] font-extrabold uppercase text-[#BBF7D0] block">Now (Evidence Updated!)</span>
                                  <span className="font-extrabold block mt-0.5">{sh.now}</span>
                                  <span className="text-[11px] opacity-90 block mt-0.5">Via: {sh.evidence}</span>
                                </>
                              ) : (
                                <>
                                  <span className="text-[10px] font-bold uppercase text-mv-muted block">Tap to flip Then → Now</span>
                                  <span className="font-bold block mt-0.5">{sh.then}</span>
                                </>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {activeNode.activityType === 'future-loop' && (
                      <div className="space-y-2">
                        {activeNode.frontiers.map((f) => {
                          const active = pickedFrontier?.id === f.id;
                          return (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => handlePickFrontier(f)}
                              style={
                                active
                                  ? { backgroundColor: '#E11D48', borderColor: '#881337', color: '#FFFFFF' }
                                  : { backgroundColor: '#FFFFFF', borderColor: '#CBD5E1', color: '#0E2433' }
                              }
                              className="w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-[13px] font-bold transition"
                            >
                              {f.label}
                            </button>
                          );
                        })}
                        {pickedFrontier && (
                          <div className="rounded-xl bg-white border-2 border-[#E11D48] p-3 text-xs font-bold text-[#881337]">
                            ↺ Looped back to Curiosity: {pickedFrontier.question}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-mv-slate flex items-start gap-1.5 leading-snug">
                      <Lightbulb className="w-4 h-4 text-[#D9911E] shrink-0 mt-0.5" />
                      <span>{activeNode.loopNote}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedId('center')}
                    className="w-full py-2.5 rounded-xl border-2 border-[#CBE6D4] bg-[#F4FBF7] text-xs font-extrabold text-[#10552D] hover:bg-[#DCFCE7] transition"
                  >
                    <Compass className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
                    Back to Full Universe Map
                  </button>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
