import React from 'react';
import { motion } from 'motion/react';

export const HeartTransitionOverlay: React.FC = () => {
  return (
    <motion.div
      data-testid="heart-transition"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at center, rgba(255, 245, 248, 0.72) 0%, rgba(252, 226, 241, 0.6) 48%, rgba(239, 228, 255, 0.55) 100%)',
      }}
      aria-live="polite"
    >
      {/* Expanding radiant rings */}
      <motion.div
        initial={{ scale: 0.35, opacity: 0.85 }}
        animate={{ scale: 2.8, opacity: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="absolute h-48 w-48 rounded-full border-2 border-pink-300/70"
        aria-hidden="true"
      />
      <motion.div
        initial={{ scale: 0.35, opacity: 0.7 }}
        animate={{ scale: 3.4, opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.35, ease: [0.16, 1, 0.3, 1], repeat: Infinity }}
        className="absolute h-48 w-48 rounded-full border border-purple-300/60"
        aria-hidden="true"
      />

      {/* Blooming central heart */}
      <motion.div
        initial={{ scale: 0.25, opacity: 0 }}
        animate={{ scale: [0.25, 1.18, 1, 1.08, 1], opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex items-center justify-center"
      >
        <div
          className="absolute h-44 w-44 rounded-full blur-2xl"
          style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.42), transparent 72%)' }}
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 120 120"
          className="animate-heartbeat relative h-28 w-28 sm:h-32 sm:w-32"
          style={{ filter: 'drop-shadow(0 14px 28px rgba(219, 39, 119, 0.35))' }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="transitionHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#BE185D" />
            </linearGradient>
          </defs>
          <path
            d="M60 103.5l-6.8-6.2C26.5 73.1 10 58.1 10 39.8 10 24.8 21.8 13 36.8 13c8.5 0 16.6 4 23.2 10.3C66.6 17 74.7 13 83.2 13 98.2 13 110 24.8 110 39.8c0 18.3-16.5 33.3-43.2 57.5L60 103.5z"
            fill="url(#transitionHeartGrad)"
          />
          <path
            d="M32 32c3-5 9-8 15-7"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="font-display mt-6 text-2xl font-semibold text-[#5E2240] sm:text-3xl"
      >
        Just for you, Ammuluuu...
      </motion.p>
    </motion.div>
  );
};
