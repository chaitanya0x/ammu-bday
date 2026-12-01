import React, { useState } from 'react';
import { motion } from 'motion/react';

interface BirthdayCakeProps {
  onCelebrateWish?: () => void;
}

const CANDLE_POSITIONS = [
  { id: 1, x: 108, y: 66, height: 34, stripe: '#F472B6', delay: '0s' },
  { id: 2, x: 134, y: 62, height: 38, stripe: '#C084FC', delay: '0.2s' },
  { id: 3, x: 160, y: 58, height: 42, stripe: '#FB7185', delay: '0.4s' },
  { id: 4, x: 186, y: 62, height: 38, stripe: '#C084FC', delay: '0.15s' },
  { id: 5, x: 212, y: 66, height: 34, stripe: '#F472B6', delay: '0.35s' },
];

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onCelebrateWish }) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  const handleToggleCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      setWishMade(true);
      onCelebrateWish?.();
    } else {
      setCandlesLit(true);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        {/* Soft ambient candlelight glow */}
        <div
          className={`pointer-events-none absolute top-4 h-36 w-48 rounded-full blur-2xl transition-opacity duration-500 ${
            candlesLit ? 'opacity-80' : 'opacity-15'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(253, 224, 71, 0.45) 0%, rgba(251, 146, 60, 0.22) 48%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 320 270"
          className="h-60 w-72 drop-shadow-[0_18px_32px_rgba(168,72,118,0.16)] sm:h-64 sm:w-80"
          role="img"
          aria-label={
            candlesLit
              ? 'Animated two-tier pastel birthday cake with five lit flickering candles'
              : 'Animated two-tier pastel birthday cake with candles blown out after making a wish'
          }
        >
          <defs>
            <linearGradient id="cakePlate" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F8E7F1" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F3E5F8" />
            </linearGradient>
            <linearGradient id="bottomTier" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FBCFE8" />
              <stop offset="100%" stopColor="#F48FB1" />
            </linearGradient>
            <linearGradient id="topTier" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF5F9" />
              <stop offset="100%" stopColor="#FDE2EF" />
            </linearGradient>
            <linearGradient id="frostingDrip" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFEAF2" />
            </linearGradient>
            <radialGradient id="flameGlow" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="45%" stopColor="#FDE047" />
              <stop offset="85%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="rgba(249,115,22,0)" />
            </radialGradient>
          </defs>

          {/* Pedestal cake stand */}
          <ellipse cx="160" cy="244" rx="58" ry="10" fill="#E9D5EC" opacity="0.65" />
          <path d="M142 214 L178 214 L186 242 L134 242 Z" fill="url(#cakePlate)" stroke="#E5C9DE" strokeWidth="1.5" />
          <ellipse cx="160" cy="214" rx="116" ry="18" fill="url(#cakePlate)" stroke="#E5C9DE" strokeWidth="1.5" />

          {/* Bottom Tier */}
          <rect x="64" y="148" width="192" height="64" rx="14" fill="url(#bottomTier)" />
          {/* Delicate pearl piping along bottom edge */}
          {Array.from({ length: 13 }).map((_, idx) => (
            <circle
              key={`pearl-${idx}`}
              cx={76 + idx * 14}
              cy={209}
              r="4.5"
              fill="#FFF8FB"
            />
          ))}
          {/* Bottom tier frosting drips */}
          <path
            d="M64 152 Q76 172 88 156 Q102 178 116 156 Q132 174 146 156 Q160 180 174 156 Q190 174 204 156 Q218 178 232 156 Q244 170 256 154 L256 146 Q256 140 248 140 L72 140 Q64 140 64 146 Z"
            fill="url(#frostingDrip)"
          />

          {/* Top Tier */}
          <rect x="88" y="96" width="144" height="52" rx="12" fill="url(#topTier)" stroke="#F7CFE1" strokeWidth="1" />
          {/* Top tier berry-rose glaze drips */}
          <path
            d="M88 102 Q100 120 112 104 Q126 124 140 104 Q154 118 168 104 Q182 122 196 104 Q210 118 220 104 Q228 112 232 102 L232 94 Q232 88 224 88 L96 88 Q88 88 88 94 Z"
            fill="#F472B6"
            opacity="0.88"
          />

          {/* Sugar sprinkles & tiny hearts on top tier */}
          <circle cx="110" cy="128" r="2.5" fill="#F472B6" />
          <circle cx="132" cy="134" r="2.5" fill="#C084FC" />
          <circle cx="160" cy="129" r="3" fill="#FB7185" />
          <circle cx="188" cy="134" r="2.5" fill="#FBBF24" />
          <circle cx="208" cy="127" r="2.5" fill="#F472B6" />

          {/* Strawberries on cake rim */}
          <g transform="translate(96, 82)">
            <path d="M8 2 C14 2 16 10 8 15 C0 10 2 2 8 2 Z" fill="#E11D48" />
            <path d="M4 3 L8 0 L12 3 L8 5 Z" fill="#4ADE80" />
          </g>
          <g transform="translate(208, 82)">
            <path d="M8 2 C14 2 16 10 8 15 C0 10 2 2 8 2 Z" fill="#E11D48" />
            <path d="M4 3 L8 0 L12 3 L8 5 Z" fill="#4ADE80" />
          </g>

          {/* 5 Candles */}
          {CANDLE_POSITIONS.map((candle) => {
            const topY = candle.y - candle.height + 28;
            return (
              <g key={candle.id}>
                {/* Candle body */}
                <rect
                  x={candle.x - 4.5}
                  y={topY}
                  width="9"
                  height={candle.height}
                  rx="3.5"
                  fill="#FFFDF9"
                  stroke="#F5D0E4"
                  strokeWidth="1"
                />
                {/* Diagonal stripe */}
                <path
                  d={`M${candle.x - 4} ${topY + 8} L${candle.x + 4} ${topY + 14} M${candle.x - 4} ${topY + 18} L${candle.x + 4} ${topY + 24}`}
                  stroke={candle.stripe}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Wick */}
                <line
                  x1={candle.x}
                  y1={topY}
                  x2={candle.x}
                  y2={topY - 5}
                  stroke="#5B3345"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {candlesLit ? (
                  <g>
                    {/* Soft flame aura */}
                    <circle
                      cx={candle.x}
                      cy={topY - 12}
                      r="11"
                      fill="url(#flameGlow)"
                      opacity="0.55"
                    />
                    {/* Flickering outer flame */}
                    <g
                      className="animate-flame"
                      style={{
                        transformOrigin: `${candle.x}px ${topY - 5}px`,
                        animationDelay: candle.delay,
                      }}
                    >
                      <path
                        d={`M${candle.x} ${topY - 22} C${candle.x + 6} ${topY - 14} ${candle.x + 5.5} ${topY - 6} ${candle.x} ${topY - 5} C${candle.x - 5.5} ${topY - 6} ${candle.x - 6} ${topY - 14} ${candle.x} ${topY - 22} Z`}
                        fill="#FB923C"
                      />
                      <path
                        d={`M${candle.x} ${topY - 18} C${candle.x + 3.2} ${topY - 12} ${candle.x + 3} ${topY - 7} ${candle.x} ${topY - 6.5} C${candle.x - 3} ${topY - 7} ${candle.x - 3.2} ${topY - 12} ${candle.x} ${topY - 18} Z`}
                        fill="#FEF08A"
                      />
                    </g>
                  </g>
                ) : (
                  <g className="animate-smoke">
                    <path
                      d={`M${candle.x} ${topY - 6} Q${candle.x - 4} ${topY - 16} ${candle.x + 3} ${topY - 25} T${candle.x - 2} ${topY - 36}`}
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleToggleCandles}
        className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E7C2D5] bg-white/85 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#7C2D52] shadow-sm transition-colors hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-200"
      >
        {candlesLit ? 'Make a Wish & Blow Candles ✨' : 'Relight the Candles 🕯️'}
      </motion.button>

      {wishMade && !candlesLit && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2.5 text-center text-sm font-medium text-[#8B3B62]"
        >
          May every single wish you made come true, Ammuluu! 🎂💖
        </motion.p>
      )}
    </div>
  );
};
