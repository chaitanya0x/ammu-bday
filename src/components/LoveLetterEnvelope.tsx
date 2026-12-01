import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LOVE_LETTER_PARAGRAPHS, LOVE_LETTER_SIGNATURE } from '../utils/surpriseLogic';

interface LoveLetterEnvelopeProps {
  onOpenLetter?: () => void;
}

type EnvelopePhase = 'closed' | 'opening' | 'open';

export const LoveLetterEnvelope: React.FC<LoveLetterEnvelopeProps> = ({ onOpenLetter }) => {
  const [phase, setPhase] = useState<EnvelopePhase>('closed');

  useEffect(() => {
    if (phase !== 'opening') return;
    const timer = window.setTimeout(() => {
      setPhase('open');
    }, 780);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    onOpenLetter?.();
  };

  return (
    <div className="flex w-full flex-col items-center">
      <AnimatePresence mode="wait">
        {phase !== 'open' ? (
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Interactive Animated Envelope */}
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Open Your Special Letter"
              whileHover={phase === 'closed' ? { y: -6, rotate: -1 } : undefined}
              whileTap={phase === 'closed' ? { scale: 0.98 } : undefined}
              className="group relative cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
            >
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl opacity-65 blur-xl transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background:
                    'radial-gradient(circle, rgba(244, 114, 182, 0.32), rgba(192, 132, 252, 0.2), transparent 72%)',
                }}
                aria-hidden="true"
              />

              <div className="relative h-52 w-72 sm:h-56 sm:w-80">
                <svg
                  viewBox="0 0 300 220"
                  className="h-full w-full overflow-visible drop-shadow-[0_20px_35px_rgba(164,66,118,0.2)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="envBody" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF7FA" />
                      <stop offset="100%" stopColor="#FCE7F1" />
                    </linearGradient>
                    <linearGradient id="envFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FBCFE8" />
                      <stop offset="100%" stopColor="#F9A8D4" />
                    </linearGradient>
                    <linearGradient id="waxSeal" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F43F5E" />
                      <stop offset="100%" stopColor="#BE123C" />
                    </linearGradient>
                  </defs>

                  {/* Envelope Back */}
                  <rect x="16" y="38" width="268" height="164" rx="16" fill="#F8D8E8" />

                  {/* Inner Letter Paper Sliding Up When Opening */}
                  <motion.g
                    animate={
                      phase === 'opening'
                        ? { y: -46, opacity: 1 }
                        : { y: 0, opacity: 0.95 }
                    }
                    transition={{ delay: 0.22, duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <rect
                      x="32"
                      y="44"
                      width="236"
                      height="136"
                      rx="10"
                      fill="#FFFDF9"
                      stroke="#F1D4E3"
                      strokeWidth="1.2"
                    />
                    <line x1="56" y1="68" x2="180" y2="68" stroke="#E9B8CF" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="56" y1="84" x2="236" y2="84" stroke="#F4DCE7" strokeWidth="2" strokeLinecap="round" />
                    <line x1="56" y1="98" x2="218" y2="98" stroke="#F4DCE7" strokeWidth="2" strokeLinecap="round" />
                  </motion.g>

                  {/* Left & Right Folded Flaps */}
                  <path d="M16 46 L150 132 L16 196 Z" fill="#FDECF4" />
                  <path d="M284 46 L150 132 L284 196 Z" fill="#FDECF4" />

                  {/* Bottom Pocket Flap */}
                  <path
                    d="M16 194 Q16 202 26 202 L274 202 Q284 202 284 194 L150 114 Z"
                    fill="url(#envBody)"
                    stroke="#F3C6DC"
                    strokeWidth="1.2"
                  />

                  {/* Animated Top Flap */}
                  <motion.path
                    d="M16 46 Q16 38 26 38 L274 38 Q284 38 284 46 L150 132 Z"
                    fill="url(#envFlap)"
                    stroke="#F4A8CD"
                    strokeWidth="1.2"
                    style={{ transformOrigin: '150px 38px' }}
                    animate={
                      phase === 'opening'
                        ? { scaleY: -0.88, opacity: 0.92 }
                        : { scaleY: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Wax Heart Seal */}
                  <motion.g
                    animate={
                      phase === 'opening'
                        ? { scale: 1.25, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.25 }}
                    style={{ transformOrigin: '150px 128px' }}
                  >
                    <circle cx="150" cy="128" r="22" fill="url(#waxSeal)" />
                    <circle
                      cx="150"
                      cy="128"
                      r="17"
                      fill="none"
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M150 137.5l-1.3-1.2C144 132 141 129.2 141 125.8c0-2.8 2.2-5 5-5 1.6 0 3.1.7 4 1.9.9-1.2 2.4-1.9 4-1.9 2.8 0 5 2.2 5 5 0 3.4-3 6.2-7.7 10.5l-1.3 1.2z"
                      fill="#FFF1F5"
                    />
                  </motion.g>
                </svg>
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={phase === 'opening'}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 inline-flex min-h-[50px] cursor-pointer items-center justify-center rounded-2xl px-7 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-8px_rgba(196,52,102,0.52)] transition-all duration-200 hover:shadow-[0_18px_34px_-8px_rgba(196,52,102,0.62)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 disabled:opacity-80"
              style={{
                background: 'linear-gradient(135deg, #D93B72 0%, #B8326A 55%, #9B398E 100%)',
              }}
            >
              Open Your Special Letter 💌
            </motion.button>
          </motion.div>
        ) : (
          <motion.article
            key="opened-letter"
            data-testid="love-letter-card"
            initial={{ opacity: 0, y: 36, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Birthday Love Letter for Ammuluu"
            className="relative w-full max-w-2xl rounded-[26px] border border-[#F1D4E3] bg-[#FFFDF9]/95 p-6 text-left shadow-[0_28px_70px_-18px_rgba(148,54,102,0.22)] sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#F3DCE7] pb-3.5">
              <span className="font-display text-xl font-semibold italic text-[#B8326A] sm:text-2xl">
                A Letter From My Heart
              </span>
              <button
                type="button"
                onClick={() => setPhase('closed')}
                className="cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#7C4B63] transition-colors hover:bg-[#FDF2F7] hover:text-[#3A1D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              >
                Fold Envelope
              </button>
            </div>

            <div className="space-y-3 text-[14.5px] leading-[1.68] text-[#432436] sm:text-[15.5px]">
              {LOVE_LETTER_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                  className={
                    idx === 0
                      ? 'font-display text-2xl font-semibold text-[#9E2656] sm:text-[1.75rem]'
                      : ''
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.52, duration: 0.45 }}
              className="font-display mt-6 whitespace-pre-line border-t border-[#F3DCE7] pt-4 text-right text-2xl font-semibold italic text-[#9E2656]"
            >
              {LOVE_LETTER_SIGNATURE}
            </motion.p>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
};
