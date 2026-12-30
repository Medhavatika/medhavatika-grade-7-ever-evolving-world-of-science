import { useEffect, useRef, useState } from 'react';
import { playPageFlip, playTabClick } from '../utils/soundEffects.js';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ZoomIn,
  ZoomOut,
  Bookmark,
  Maximize2,
  Minimize2,
  Share2,
} from 'lucide-react';

/**
 * 15-Page Kid-Friendly Grade 7 Flipbook:
 * "The Ever-Evolving World of Science"
 * Compact horizontal spread (~840px × 295px):
 *   LEFT = Clear focused illustration or bespoke SVG diagram
 *   RIGHT = Simple Grade 7 meaning + 3 crisp takeaway pills
 */
const SPREADS = [
  {
    id: 1,
    kind: 'cover',
    tag: 'Page 1 · Cover',
    image: '/images/cover-hero.jpg',
    title: 'The Ever-Evolving World of Science',
    subtitle: 'Grade 7 · Science · Chapter 1 · MedhāVatika',
    meaning: 'Every observation creates a new question — and every discovery launches the next adventure!',
  },
  {
    id: 2,
    tag: 'Page 2 · Meaning',
    image: '/images/spread-1-wonder.jpg',
    cropSide: 'left',
    title: 'What is Science?',
    meaning:
      'Science is not a dusty book of facts to memorize. It is a way of thinking — observing nature carefully, asking “Why?”, and testing ideas to discover how our world works.',
    keyPoints: ['Way of thinking', 'Ask “How?” & “Why?”', 'Always growing'],
  },
  {
    id: 3,
    tag: 'Page 3 · Origins',
    image: '/images/spread-3-time-optics.jpg',
    cropSide: 'left',
    title: 'The Beginning of Scientific Thinking',
    meaning:
      'Long before laboratories existed, curious humans watched sunrises, seasons, stars, and animal tracks. Stone observatories like Jantar Mantar turned careful sky-watching into real science!',
    keyPoints: ['Watched nature daily', 'Tracked Sun & seasons', 'Built early tools'],
  },
  {
    id: 4,
    tag: 'Page 4 · First Step',
    customVisual: 'curiosity',
    title: 'Curiosity: The First Step',
    meaning:
      'Every great discovery starts with a tiny “I wonder…” moment! Watching a butterfly drift or a paper plane glide turns playful wonder into a real scientific question.',
    keyPoints: ['Notice small surprises', 'Stay open-minded', 'Questions start science'],
  },
  {
    id: 5,
    tag: 'Page 5 · Patterns',
    image: '/images/spread-1-wonder.jpg',
    cropSide: 'right',
    title: 'Observation and Questioning',
    meaning:
      'Good scientists spot repeating patterns in everyday life — why lemons taste sour, how a bulb lights instantly, why gears tick steadily, and how light bends through curved glass.',
    keyPoints: ['Use all your senses', 'Spot repeating patterns', 'Write clear questions'],
  },
  {
    id: 6,
    tag: 'Page 6 · Prediction',
    customVisual: 'hypothesis',
    title: 'Forming a Hypothesis',
    meaning:
      'A hypothesis is a smart, testable prediction based on what you already observed — written as an “IF… THEN…” guess that an experiment can check honestly.',
    keyPoints: ['Smart testable guess', 'Based on clues', '“If I do X, then Y”'],
  },
  {
    id: 7,
    tag: 'Page 7 · Fair Test',
    customVisual: 'fair-test',
    title: 'Experimentation and Investigation',
    meaning:
      'Scientists test ideas fairly by changing only ONE variable at a time! To check if a lid keeps tea warm, use two identical mugs and cover only one.',
    keyPoints: ['Change 1 thing only', 'Keep rest equal', 'Measure carefully'],
  },
  {
    id: 8,
    tag: 'Page 8 · Evidence',
    image: '/images/spread-2-chemistry-life.jpg',
    cropSide: 'left',
    title: 'Evidence and Scientific Conclusions',
    meaning:
      'Real results beat blind guesses! When yellow turmeric (haldi) turns reddish-brown with soap water, that colour shift is visible evidence proving soap is basic.',
    keyPoints: ['Collect real results', 'Trust proof over guess', 'Explain what happened'],
  },
  {
    id: 9,
    tag: 'Page 9 · Evolution',
    customVisual: 'evolve',
    title: 'How Scientific Knowledge Evolves',
    meaning:
      'Scientific knowledge is never “locked forever.” Whenever sharper tools uncover new evidence, scientists openly improve or replace older explanations.',
    keyPoints: ['Old ideas get updated', 'New evidence wins', 'Feedback loop never stops'],
  },
  {
    id: 10,
    tag: 'Page 10 · Breakthroughs',
    image: '/images/spread-3-time-optics.jpg',
    cropSide: 'right',
    title: 'Great Scientific Discoveries',
    meaning:
      'From microscopes revealing living cells and vaccines saving millions, to electricity, gravity, and space telescopes — each discovery transformed how humanity lives and thinks.',
    keyPoints: ['Cells & medicine', 'Electricity & gravity', 'Telescopes & space'],
  },
  {
    id: 11,
    tag: 'Page 11 · Teamwork',
    customVisual: 'scitech',
    title: 'Science and Technology',
    meaning:
      'Science and technology power each other! Science discovers how light bends; technology builds microscopes and cameras — which then help science make even bigger discoveries.',
    keyPoints: ['Science discovers “why”', 'Tech builds tools', 'Both lift each other'],
  },
  {
    id: 12,
    tag: 'Page 12 · Daily Life',
    customVisual: 'everyday',
    title: 'Science in Everyday Life',
    meaning:
      'Science works quietly around you every minute — clean drinking water, medicines, phones, fast trains, better crops, and even how plants pull water from soil!',
    keyPoints: ['Health & medicines', 'Transport & phones', 'Smart farming'],
  },
  {
    id: 13,
    tag: 'Page 13 · Modern Era',
    image: '/images/spread-4-future.jpg',
    cropSide: 'right',
    title: 'Modern Science and Innovations',
    meaning:
      'Today’s scientists build lunar landers like Chandrayaan-3, helpful robots, AI climate tools, and clean renewable energy — all rooted in the basics you learn in Grade 7!',
    keyPoints: ['Space & ISRO missions', 'Robotics & AI tools', 'Clean energy grids'],
  },
  {
    id: 14,
    tag: 'Page 14 · Tomorrow',
    image: '/images/spread-4-future.jpg',
    cropSide: 'left',
    title: 'Science of Tomorrow',
    meaning:
      'Future science solves big planet challenges — saving groundwater with drip irrigation, powering towns with wind and solar, and using innovation responsibly to care for Earth.',
    keyPoints: ['Protect water & air', 'Solar, wind & green tech', 'Responsible innovation'],
  },
  {
    id: 15,
    tag: 'Page 15 · Reflect',
    customVisual: 'reflect',
    title: "Let's Explore and Reflect",
    meaning:
      'Ready to put your curiosity to work? Jump into the Virtual Science Discovery Lab below, test every simulation, try the 5-question Quick Quiz, and write your own “I wonder…” question!',
    keyPoints: ['Try all 7 lab tabs', 'Take 5-Q Quick Quiz', 'Keep asking “Why?”'],
  },
];

function CustomDiagram({ kind }) {
  if (kind === 'curiosity') {
    return (
      <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="Curiosity turns wonder into testable questions">
        <rect width="340" height="220" fill="#F0FAF4" />
        <circle cx="110" cy="116" r="52" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" />
        {/* Butterfly */}
        <path d="M92 108 C80 90, 108 86, 110 112 C112 86, 140 90, 128 108 C136 124, 114 134, 110 120 C106 134, 84 124, 92 108 Z" fill="#16A34A" />
        <line x1="110" y1="98" x2="110" y2="128" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M168 116 L208 116" stroke="#15803D" strokeWidth="4" strokeDasharray="6 5" />
        <circle cx="248" cy="110" r="46" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
        <text x="248" y="108" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0284C7">?</text>
        <text x="248" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0C4A6E">Why & How?</text>
        <text x="110" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14532D">Wonder</text>
        <text x="248" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">Science Question</text>
      </svg>
    );
  }
  if (kind === 'hypothesis') {
    return (
      <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="IF THEN hypothesis diagram">
        <rect width="340" height="220" fill="#FFFBEB" />
        <rect x="28" y="54" width="122" height="106" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
        <text x="89" y="96" textAnchor="middle" fontSize="18" fontWeight="900" fill="#92400E">IF…</text>
        <text x="89" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#78350F">I fold wings</text>
        <text x="89" y="136" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#78350F">wider</text>
        <path d="M154 107 L184 107" stroke="#D97706" strokeWidth="4" />
        <polygon points="184,99 196,107 184,115" fill="#D97706" />
        <rect x="198" y="54" width="114" height="106" rx="18" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" />
        <text x="255" y="96" textAnchor="middle" fontSize="18" fontWeight="900" fill="#14532D">THEN…</text>
        <text x="255" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14532D">it glides</text>
        <text x="255" y="136" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14532D">farther!</text>
        <text x="170" y="190" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400E">A testable prediction you can check</text>
      </svg>
    );
  }
  if (kind === 'fair-test') {
    return (
      <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="Fair test: identical mugs, only one lid">
        <rect width="340" height="220" fill="#F0FAF4" />
        <g transform="translate(56 66)">
          <rect x="0" y="24" width="76" height="84" rx="10" fill="#FFFFFF" stroke="#10552D" strokeWidth="3.5" />
          <rect x="6" y="48" width="64" height="54" rx="6" fill="#F5D08A" />
          <path d="M22 14 Q16 2 24 -8 M42 14 Q36 2 44 -8" fill="none" stroke="#64748B" strokeWidth="2.8" strokeLinecap="round" />
          <text x="38" y="128" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0E2433">No Lid</text>
        </g>
        <circle cx="170" cy="118" r="16" fill="#10552D" />
        <text x="170" y="123" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF">VS</text>
        <g transform="translate(208 66)">
          <rect x="0" y="24" width="76" height="84" rx="10" fill="#FFFFFF" stroke="#10552D" strokeWidth="3.5" />
          <rect x="6" y="48" width="64" height="54" rx="6" fill="#F2AE52" />
          <rect x="-5" y="14" width="86" height="12" rx="5" fill="#10552D" />
          <text x="38" y="128" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#10552D">Lid ON</text>
        </g>
        <rect x="62" y="16" width="216" height="26" rx="13" fill="#DCFCE7" stroke="#4ADE80" strokeWidth="2" />
        <text x="170" y="33" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14532D">Change ONLY 1 variable = FAIR!</text>
      </svg>
    );
  }
  if (kind === 'evolve') {
    return (
      <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="Knowledge evolves through evidence feedback loop">
        <rect width="340" height="220" fill="#F0F9FF" />
        <circle cx="170" cy="112" r="68" fill="none" stroke="#0284C7" strokeWidth="4" strokeDasharray="10 8" />
        <rect x="28" y="88" width="90" height="44" rx="12" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
        <text x="73" y="114" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">Old Idea</text>
        <rect x="125" y="20" width="90" height="42" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
        <text x="170" y="45" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7C2D12">New Proof</text>
        <rect x="222" y="88" width="92" height="44" rx="12" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />
        <text x="268" y="114" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14532D">Better Idea</text>
        <rect x="116" y="158" width="108" height="40" rx="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.5" />
        <text x="170" y="182" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#881337">New Questions ↺</text>
      </svg>
    );
  }
  if (kind === 'scitech') {
    return (
      <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="Science and Technology support each other">
        <rect width="340" height="220" fill="#EEF2FF" />
        <circle cx="104" cy="110" r="58" fill="#DCFCE7" stroke="#15803D" strokeWidth="4" />
        <text x="104" y="106" textAnchor="middle" fontSize="15" fontWeight="900" fill="#14532D">SCIENCE</text>
        <text x="104" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">Discovers “Why”</text>
        <circle cx="236" cy="110" r="58" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
        <text x="236" y="106" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0C4A6E">TECH</text>
        <text x="236" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075985">Builds Tools</text>
        <path d="M148 76 Q170 50 192 76" fill="none" stroke="#15803D" strokeWidth="4" />
        <path d="M192 144 Q170 170 148 144" fill="none" stroke="#0284C7" strokeWidth="4" />
        <text x="170" y="42" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#14532D">inspires →</text>
        <text x="170" y="190" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0C4A6E">← sharper tools</text>
      </svg>
    );
  }
  if (kind === 'everyday') {
    return (
      <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="Science in everyday life">
        <rect width="340" height="220" fill="#F8FBF9" />
        {[
          { x: 26, y: 24, bg: '#DCFCE7', col: '#14532D', icon: '🏥', label: 'Health' },
          { x: 178, y: 24, bg: '#E0F2FE', col: '#0C4A6E', icon: '📱', label: 'Communication' },
          { x: 26, y: 120, bg: '#FEF3C7', col: '#7C2D12', icon: '🚆', label: 'Transport' },
          { x: 178, y: 120, bg: '#FFE4E6', col: '#881337', icon: '🌾', label: 'Agriculture' },
        ].map((tile) => (
          <g key={tile.label}>
            <rect x={tile.x} y={tile.y} width="136" height="78" rx="16" fill={tile.bg} stroke={tile.col} strokeOpacity="0.3" strokeWidth="2.5" />
            <text x={tile.x + 68} y={tile.y + 42} textAnchor="middle" fontSize="28">{tile.icon}</text>
            <text x={tile.x + 68} y={tile.y + 66} textAnchor="middle" fontSize="12" fontWeight="800" fill={tile.col}>{tile.label}</text>
          </g>
        ))}
      </svg>
    );
  }
  // reflect
  return (
    <svg viewBox="0 0 340 220" className="w-full h-full" aria-label="Explore, test, and reflect">
      <rect width="340" height="220" fill="#ECFDF5" />
      <circle cx="170" cy="100" r="62" fill="#10552D" />
      <text x="170" y="114" textAnchor="middle" fontSize="48">🏆</text>
      <rect x="64" y="172" width="212" height="28" rx="14" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
      <text x="170" y="190" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14532D">Scroll down to Lab & Quiz ↓</text>
    </svg>
  );
}

const SPREAD_IMAGES = [
  '/images/cover-hero.jpg',
  '/images/spread-1-wonder.jpg',
  '/images/spread-2-chemistry-life.jpg',
  '/images/spread-3-time-optics.jpg',
  '/images/spread-4-future.jpg',
];

export default function StorybookViewer() {
  const [idx, setIdx] = useState(0);
  const [pageInput, setPageInput] = useState('1');
  const [zoom, setZoom] = useState(1); // 1 | 1.2 | 1.4 | 1.6
  const [bookmarks, setBookmarks] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const touchStartX = useRef(null);
  const spreadRef = useRef(null);
  const [baseSize, setBaseSize] = useState({ w: 0, h: 0 });

  const spread = SPREADS[idx];
  const isBookmarked = bookmarks.includes(spread.id);

  // Eagerly decode all flipbook illustrations into memory so page flips are instant
  useEffect(() => {
    SPREAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.decoding = 'sync';
      img.src = src;
      if (img.decode) img.decode().catch(() => {});
    });
  }, []);

  useEffect(() => {
    setPageInput(String(idx + 1));
  }, [idx]);

  useEffect(() => {
    const el = spreadRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      setBaseSize({ w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [idx, expanded]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === 'Escape' && expanded) {
        setExpanded(false);
        return;
      }
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goTo(idx + 1);
      else if (e.key === 'ArrowLeft') goTo(idx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, idx]);

  const goTo = (next) => {
    const clamped = Math.max(0, Math.min(SPREADS.length - 1, next));
    if (clamped !== idx) playPageFlip();
    setIdx(clamped);
  };

  const handleZoomIn = () => {
    playTabClick();
    setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(1))));
  };

  const handleZoomOut = () => {
    playTabClick();
    setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))));
  };

  const handlePageJump = (e) => {
    e.preventDefault();
    const num = parseInt(pageInput, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= SPREADS.length) {
      goTo(num - 1);
    } else {
      setPageInput(String(idx + 1));
    }
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null || zoom > 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -48) goTo(idx + 1);
    else if (dx > 48) goTo(idx - 1);
    touchStartX.current = null;
  };

  const handleShare = () => {
    try {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const isZoomed = zoom > 1;
  const scaledWrapperStyle =
    isZoomed && baseSize.w > 0 && baseSize.h > 0
      ? {
          width: `${Math.round(baseSize.w * zoom)}px`,
          height: `${Math.round(baseSize.h * zoom)}px`,
          position: 'relative',
        }
      : { width: '100%' };
  const innerTransformStyle =
    isZoomed && baseSize.w > 0 && baseSize.h > 0
      ? {
          width: `${baseSize.w}px`,
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
        }
      : undefined;

  return (
    <section
      aria-label="15-page Grade 7 Science flipbook"
      className={
        expanded
          ? 'fixed inset-0 z-50 bg-white/98 p-3 sm:p-6 overflow-y-auto flex flex-col justify-center items-center'
          : 'mb-5'
      }
    >
      <div className={`relative mx-auto w-full ${expanded ? 'max-w-5xl' : 'max-w-[840px]'}`}>
        {/* Clean outer left/right arrows (desktop/laptop only) */}
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => goTo(idx - 1)}
          aria-label="Previous page"
          className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-mv-forest hover:bg-mv-mist disabled:opacity-20 transition absolute -left-12 top-1/2 -translate-y-1/2 z-10"
        >
          <ChevronLeft className="w-7 h-7 stroke-[2.2]" />
        </button>

        <button
          type="button"
          disabled={idx === SPREADS.length - 1}
          onClick={() => goTo(idx + 1)}
          aria-label="Next page"
          className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-mv-forest hover:bg-mv-mist disabled:opacity-20 transition absolute -right-12 top-1/2 -translate-y-1/2 z-10"
        >
          <ChevronRight className="w-7 h-7 stroke-[2.2]" />
        </button>

        {/* Responsive Scrollable Book Viewport supporting true proportional Zoom + touch swipe */}
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="bg-white border border-mv-border shadow-[0_4px_18px_rgba(14,36,51,0.08)] rounded-lg overflow-auto overscroll-contain"
          style={{
            maxHeight: expanded ? '78vh' : isZoomed ? '62vh' : undefined,
          }}
        >
          <div style={scaledWrapperStyle}>
          <div
            ref={spreadRef}
            className="transition-transform duration-150 ease-out"
            style={innerTransformStyle}
          >
          {spread.kind === 'cover' ? (
            <div
              className={`relative w-full overflow-hidden flex items-center justify-center ${
                expanded ? 'h-[430px]' : 'h-[285px] sm:h-[325px]'
              }`}
              style={{
                background:
                  'linear-gradient(108deg, #DCEBEF 0%, #EDF6F0 24%, #FDF7DF 52%, #E1F0F1 78%, #C3DCE4 100%)',
              }}
            >
              {/* Full uncropped seamless watercolor illustration, softly feathered at edges */}
              <img
                src={spread.image}
                alt={spread.title}
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-contain object-center select-none pointer-events-none"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                }}
              />

              {/* Subtle golden-cream center aura so typography pops right inside the orbital arch */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse 46% 58% at 50% 60%, rgba(255, 252, 240, 0.78) 0%, rgba(255, 252, 240, 0.35) 55%, rgba(255, 252, 240, 0) 100%)',
                }}
              />

              {/* Crisp editorial title block centered inside the arch */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-5 sm:pt-7 pb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/88 border border-[#9AD3B0] shadow-[0_2px_8px_rgba(16,85,45,0.08)] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#10552D]">
                  {spread.subtitle}
                </span>
                <h2
                  className="font-display font-extrabold text-xl sm:text-[29px] text-[#0D2B38] leading-[1.12] mt-2.5 max-w-[16ch] sm:max-w-[18ch] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]"
                >
                  {spread.title}
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#16A34A] via-[#EAB308] to-[#0284C7] mt-2.5 mb-2" />
                <p className="text-[11.5px] sm:text-[13px] font-medium text-[#2E4852] max-w-[34ch] sm:max-w-[40ch] leading-snug">
                  {spread.meaning}
                </p>
                <div className="hidden sm:flex items-center gap-2 mt-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-[#CBE6D4] text-[10.5px] font-bold text-[#10552D]">
                    15 Illustrated Pages
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-[#BAE6FD] text-[10.5px] font-bold text-[#0369A1]">
                    7 Interactive Labs
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className={`grid sm:grid-cols-2 ${expanded ? 'min-h-[400px]' : 'min-h-[270px] sm:h-[290px]'}`}>
              {/* LEFT: Focused Concept Image / Diagram */}
              <div
                className="relative min-h-[190px] sm:min-h-0 sm:h-full border-b sm:border-b-0 sm:border-r border-mv-borderSoft overflow-hidden bg-[#F8FAF9]"
              >
                {spread.image && (
                  <img
                    src={spread.image}
                    alt={spread.title}
                    decoding="sync"
                    fetchPriority="high"
                    className={`absolute inset-y-0 h-full w-[200%] max-w-none object-cover pointer-events-none select-none ${
                      spread.cropSide === 'right' ? 'right-0 object-right' : 'left-0 object-left'
                    }`}
                  />
                )}
                {spread.customVisual && <CustomDiagram kind={spread.customVisual} />}
                <span className="absolute top-2.5 left-2.5 bg-white/95 border border-mv-border px-3 py-1 rounded-full text-xs font-bold text-mv-forest shadow-sm">
                  {spread.tag}
                </span>
              </div>

              {/* RIGHT: Clear Grade 7 Meaning + 3 Takeaway Pills */}
              <div className="p-4 sm:p-5 flex flex-col justify-between bg-white">
                <div>
                  <h2 className="font-display font-extrabold text-lg sm:text-xl text-mv-forest leading-tight">
                    {spread.title}
                  </h2>
                  <div className="h-[2.5px] w-16 bg-mv-ruleGreen rounded-full mt-1.5 mb-2.5" />
                  <p className="text-sm text-mv-ink leading-relaxed">{spread.meaning}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {spread.keyPoints.map((kp) => (
                    <span
                      key={kp}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-mv-labBg border border-mv-labBorder text-mv-forest rounded-full px-2.5 py-1"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-mv-emerald shrink-0" />
                      {kp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
          </div>
          </div>
        </div>

        {/* Fully Functional Responsive Toolbar (all buttons work on mobile, tablet & laptop!) */}
        <div className={`flex justify-center relative z-20 px-1 ${isZoomed ? 'mt-2.5' : '-mt-3'}`}>
          <div className="inline-flex flex-wrap items-center justify-center gap-0.5 bg-white border border-slate-200 rounded-xl shadow-[0_4px_14px_rgba(14,36,51,0.14)] px-2 py-1.5 text-slate-700 max-w-full">
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 1.6}
              title="Zoom in"
              aria-label="Zoom in"
              className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-[#10552D] disabled:opacity-30"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              title="Zoom out"
              aria-label="Zoom out"
              className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-[#10552D] disabled:opacity-30"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => {
                  playTabClick();
                  setZoom(1);
                }}
                title="Reset zoom"
                className="px-1.5 py-0.5 rounded bg-[#EEF9F2] text-[10px] font-extrabold text-[#10552D]"
              >
                {Math.round(zoom * 100)}%
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                playTabClick();
                setBookmarks((p) =>
                  p.includes(spread.id) ? p.filter((x) => x !== spread.id) : [...p, spread.id]
                );
              }}
              aria-label="Bookmark page"
              title="Bookmark page"
              className={`p-1.5 rounded-lg hover:bg-slate-100 ${isBookmarked ? 'text-[#10552D]' : ''}`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <span className="w-px h-5 bg-slate-200 mx-0.5 hidden sm:inline-block" />

            <button
              type="button"
              disabled={idx === 0}
              onClick={() => goTo(0)}
              aria-label="First page"
              title="First page"
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-25"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => goTo(idx - 1)}
              aria-label="Previous page"
              title="Previous page"
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-25"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <form onSubmit={handlePageJump} className="inline-flex items-center gap-1 mx-0.5">
              <input
                type="text"
                inputMode="numeric"
                aria-label="Current page number"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value.replace(/[^0-9]/g, ''))}
                onBlur={handlePageJump}
                className="w-9 text-center px-1 py-0.5 rounded border border-slate-300 bg-white text-xs font-bold text-mv-ink tabular-nums focus:border-[#10552D]"
              />
              <span className="text-xs font-semibold text-slate-400">/</span>
              <span className="min-w-[26px] text-center px-1 py-0.5 rounded bg-slate-100 text-xs font-semibold text-slate-600 tabular-nums">
                {SPREADS.length}
              </span>
            </form>

            <button
              type="button"
              disabled={idx === SPREADS.length - 1}
              onClick={() => goTo(idx + 1)}
              aria-label="Next page"
              title="Next page"
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-25"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={idx === SPREADS.length - 1}
              onClick={() => goTo(SPREADS.length - 1)}
              aria-label="Last page"
              title="Last page"
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-25"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>

            <span className="w-px h-5 bg-slate-200 mx-0.5 hidden sm:inline-block" />

            <button
              type="button"
              onClick={() => {
                playTabClick();
                handleShare();
              }}
              title={copied ? 'Link copied!' : 'Copy link'}
              aria-label="Share link"
              className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-[#10552D]"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                playTabClick();
                setExpanded((e) => !e);
              }}
              title={expanded ? 'Exit fullscreen' : 'Fullscreen book'}
              aria-label={expanded ? 'Exit fullscreen' : 'Fullscreen book'}
              className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-[#10552D]"
            >
              {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
