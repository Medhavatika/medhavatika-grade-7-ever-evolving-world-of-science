import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Cpu, Dna, Leaf, Orbit, ChevronDown, X, Sparkles } from 'lucide-react';
import { FRONTIERS_CARDS } from '../data/futureData.js';
import { playTabClick } from '../utils/soundEffects.js';

const THEME = {
  ai: { Icon: Cpu, main: '#4F46E5', dark: '#312E81', light: '#EEF2FF', border: '#A5B4FC', example: 'Example: Camera apps spotting yellow leaf disease days before a farmer notices.' },
  robotics: { Icon: Bot, main: '#0284C7', dark: '#0C4A6E', light: '#E0F2FE', border: '#7DD3FC', example: 'Example: Solar-powered weeders and rescue robots entering unsafe flood zones.' },
  space: { Icon: Orbit, main: '#10552D', dark: '#0B3E20', light: '#DCFCE7', border: '#86EFAC', example: 'Example: Chandrayaan-3 using light, heat shields, and motion physics on the Moon.' },
  biotech: { Icon: Dna, main: '#D97706', dark: '#7C2D12', light: '#FEF3C7', border: '#FCD34D', example: 'Example: Growing drought-tolerant crops and compostable leaf-based food wraps.' },
  'green-tech': { Icon: Leaf, main: '#16A34A', dark: '#14532D', light: '#DCFCE7', border: '#4ADE80', example: 'Example: Faster-charging batteries and solar fuels replacing smoky diesel.' },
};

/**
 * Click-to-Reveal Frontiers Deck:
 * Default view shows only crisp, colourful topic tiles (zero text walls).
 * Clicking any tile smoothly reveals its concise explanation, example & Grade 7 link.
 */
export default function FrontiersDeck() {
  const [openId, setOpenId] = useState(null);
  const active = FRONTIERS_CARDS.find((c) => c.id === openId) || null;
  const activeTheme = active ? THEME[active.id] || THEME.ai : null;

  return (
    <div className="space-y-3 mt-4">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#10552D] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" /> Frontiers of Tomorrow
        </p>
        <span className="text-[11px] font-semibold text-mv-muted">
          Click a topic to read
        </span>
      </div>

      {/* Clean colourful topic cards — theory hidden until clicked */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {FRONTIERS_CARDS.map((card) => {
          const th = THEME[card.id] || THEME.ai;
          const Icon = th.Icon;
          const isOpen = openId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                playTabClick();
                setOpenId((prev) => (prev === card.id ? null : card.id));
              }}
              style={
                isOpen
                  ? { backgroundColor: th.main, borderColor: th.dark, color: '#FFFFFF' }
                  : { backgroundColor: '#FFFFFF', borderColor: th.border, color: '#0E2433' }
              }
              className="rounded-2xl border-2 p-3.5 text-center shadow-card transition-all duration-150 hover:-translate-y-0.5 flex flex-col items-center justify-between gap-2 min-h-[120px]"
            >
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: isOpen ? 'rgba(255,255,255,0.22)' : th.light,
                  color: isOpen ? '#FFFFFF' : th.main,
                }}
              >
                <Icon className="w-5 h-5" />
              </span>
              <span className="font-display font-extrabold text-xs leading-tight">
                {card.title}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 text-[10px] font-bold ${
                  isOpen ? 'text-white/90' : 'text-mv-muted'
                }`}
              >
                {isOpen ? 'Hide' : 'Explore'}
                <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Instant expandable spotlight card */}
        {active && activeTheme && (
          <div
            key={active.id}
            className="rounded-2xl border-2 bg-white shadow-card overflow-hidden"
            style={{ borderColor: activeTheme.border }}
          >
            <div
              className="px-4 py-3 text-white flex items-center justify-between gap-2"
              style={{ background: `linear-gradient(120deg, ${activeTheme.dark} 0%, ${activeTheme.main} 100%)` }}
            >
              <div className="flex items-center gap-2.5">
                <activeTheme.Icon className="w-5 h-5 shrink-0" />
                <h4 className="font-display font-extrabold text-sm sm:text-base">{active.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close topic details"
                className="p-1 rounded-lg bg-white/15 hover:bg-white/25"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 grid sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-8 space-y-1.5">
                <p className="text-xs sm:text-sm text-mv-ink leading-relaxed font-medium">
                  {active.summary}
                </p>
                <p className="text-xs text-mv-slate bg-[#F6FAF7] border border-[#DCE7E0] rounded-xl px-3 py-2">
                  {activeTheme.example}
                </p>
              </div>
              <div className="sm:col-span-4 flex flex-col items-start sm:items-end justify-center">
                <span
                  className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full border-2"
                  style={{
                    backgroundColor: activeTheme.light,
                    borderColor: activeTheme.border,
                    color: activeTheme.dark,
                  }}
                >
                  Grade 7 Link: {active.g7Link}
                </span>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
