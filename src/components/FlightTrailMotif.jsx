import { motion } from 'framer-motion';

/**
 * Subtle decorative butterfly / paper-plane flight motif echoing
 * NCERT Class 7 Curiosity Chapter 1 ("Learning takes flight when curiosity leads the way").
 */
export default function FlightTrailMotif({ progress = 0, className = '' }) {
  const clamped = Math.max(0, Math.min(100, progress));
  return (
    <svg
      viewBox="0 0 360 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 46 C72 10, 128 58, 192 26 C246 0, 294 42, 344 18"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />
      <motion.path
        d="M12 46 C72 10, 128 58, 192 26 C246 0, 294 42, 344 18"
        stroke="#A8E6C3"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: Math.max(0.08, clamped / 100) }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Paper plane silhouette */}
      <g transform="translate(332 6) rotate(-18)">
        <path d="M0 10 L22 2 L14 20 L10 12 Z" fill="#A8E6C3" fillOpacity="0.92" />
        <path d="M10 12 L22 2 L13 15 Z" fill="#2E9B70" />
      </g>
    </svg>
  );
}
