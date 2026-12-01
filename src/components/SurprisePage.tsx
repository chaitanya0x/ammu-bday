import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BirthdayCake } from './BirthdayCake';
import { LoveLetterEnvelope } from './LoveLetterEnvelope';
import {
  MAIN_HEADING_TEXT,
  SUBHEADING_TEXT,
  getGraphemeLength,
  getTypingSlice,
} from '../utils/surpriseLogic';

interface SurprisePageProps {
  onTriggerBurst: () => void;
}

export const SurprisePage: React.FC<SurprisePageProps> = ({ onTriggerBurst }) => {
  const totalChars = getGraphemeLength(MAIN_HEADING_TEXT);
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedCount(totalChars);
      return;
    }

    setTypedCount(0);
    const interval = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= totalChars) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 48);

    return () => window.clearInterval(interval);
  }, [totalChars]);

  const displayedHeading = getTypingSlice(MAIN_HEADING_TEXT, typedCount);
  const isTypingDone = typedCount >= totalChars;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="relative z-20 min-h-screen w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12"
    >
      <div className="relative mx-auto flex max-w-5xl flex-col items-center">
        {/* Hero Typing Birthday Message */}
        <header className="max-w-3xl text-center">
          <h1
            className="font-display min-h-[2.8rem] text-3xl leading-[1.15] font-bold tracking-tight text-[#3A1D2E] sm:text-5xl lg:text-[3.25rem]"
            style={{ textWrap: 'balance' }}
            aria-label={MAIN_HEADING_TEXT}
          >
            <span>{displayedHeading}</span>
            {!isTypingDone && (
              <span
                className="ml-1 inline-block h-[0.88em] w-[2.5px] translate-y-1 animate-pulse bg-[#C83E6B]"
                aria-hidden="true"
              />
            )}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.65 }}
            className="mx-auto mt-3 max-w-xl text-base font-medium text-[#6C3B54] sm:text-lg"
          >
            {SUBHEADING_TEXT}
          </motion.p>
        </header>

        {/* Main Celebration Stage: Cake + Special Envelope */}
        <section
          aria-label="Birthday celebration and love letter"
          className="mt-8 grid w-full grid-cols-1 items-start gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left: Animated Birthday Cake */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center rounded-[28px] border border-white/85 bg-white/75 p-6 shadow-[0_24px_60px_-16px_rgba(168,72,118,0.16)] backdrop-blur-xl sm:p-8 lg:col-span-5"
          >
            <BirthdayCake onCelebrateWish={onTriggerBurst} />
          </motion.div>

          {/* Right: Animated Envelope & Special Love Letter */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:col-span-7"
          >
            <LoveLetterEnvelope onOpenLetter={onTriggerBurst} />
          </motion.div>
        </section>

        {/* Quiet celebratory footer action */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-8 flex flex-col items-center gap-3 text-center"
        >
          <button
            type="button"
            onClick={onTriggerBurst}
            className="cursor-pointer rounded-full border border-[#EBC7DA] bg-white/80 px-5 py-2 text-xs font-semibold whitespace-nowrap text-[#88335B] shadow-sm transition-colors hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-200"
          >
            Shower More Confetti 🎉
          </button>
        </motion.footer>
      </div>
    </motion.main>
  );
};
