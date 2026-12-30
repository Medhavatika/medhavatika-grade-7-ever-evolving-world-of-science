import { AnimatePresence, motion } from 'framer-motion';
import { Award, Compass, FlaskConical, Lightbulb, Network, Wind, X } from 'lucide-react';
import { toastSlide } from '../animations/motionPresets.js';

const ICON_MAP = { Wind, Network, Compass, FlaskConical, Lightbulb, Award };

export default function BadgeToast({ badge, onDismiss }) {
  const Icon = badge ? ICON_MAP[badge.icon] || Award : Award;
  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          role="status"
          aria-live="polite"
          variants={toastSlide}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-mv-tealDeep text-white rounded-2xl border border-mv-mint/40 shadow-2xl p-4 flex items-start gap-3 no-print"
        >
          <div className="w-11 h-11 rounded-xl bg-mv-mint/20 border border-mv-mint/40 flex items-center justify-center shrink-0 text-mv-mint">
            <Icon className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mv-mint">
              Badge Unlocked
            </p>
            <p className="font-display font-bold text-base leading-tight mt-0.5">
              {badge.name}
            </p>
            <p className="text-xs text-white/80 mt-1 leading-snug">{badge.description}</p>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close badge notification"
            className="text-white/60 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
