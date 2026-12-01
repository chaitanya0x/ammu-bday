import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AmbientSky } from './AmbientSky';
import { validateSecretAnswer } from '../utils/surpriseLogic';

interface SecretQuestionPageProps {
  onUnlock: () => void;
}

export const SecretQuestionPage: React.FC<SecretQuestionPageProps> = ({ onUnlock }) => {
  const [answer, setAnswer] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateSecretAnswer(answer);
    if (result.isValid) {
      setErrorMessage(null);
      onUnlock();
    } else {
      setErrorMessage(result.errorMessage);
      setShakeTrigger((prev) => prev + 1);
      inputRef.current?.focus();
    }
  };

  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10 sm:px-6"
      style={{
        background:
          'linear-gradient(135deg, #FFF1F7 0%, #FCE3F2 38%, #F3E8FF 72%, #E8DEFF 100%)',
      }}
    >
      <AmbientSky />

      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94, y: -12 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        aria-labelledby="welcome-heading"
        className="relative z-10 w-full max-w-lg"
      >
        {/* Soft aura behind glass card */}
        <div
          className="pointer-events-none absolute -inset-4 rounded-[36px] opacity-75 blur-2xl"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgba(244, 114, 182, 0.25), rgba(192, 132, 252, 0.22), transparent 75%)',
          }}
          aria-hidden="true"
        />

        <motion.div
          key={shakeTrigger}
          animate={
            shakeTrigger > 0
              ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="relative rounded-[28px] border border-white/85 bg-white/70 p-7 text-center shadow-[0_24px_65px_-16px_rgba(162,72,126,0.24)] backdrop-blur-2xl sm:p-10"
        >
          {/* Cute Teddy Bear Illustration Keepsake */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mb-6 flex justify-center"
          >
            <div className="relative h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-[#FFF0F6] to-[#EDE2FF] p-1 shadow-[0_12px_32px_rgba(219,88,148,0.2)] ring-4 ring-white/90 sm:h-36 sm:w-36">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/cute_teddy_heart_1796136416891.jpg"
                  alt="Cute teddy bear hugging a soft pink heart"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-purple-100">
                  <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
                    <circle cx="34" cy="36" r="14" fill="#E6B89C" />
                    <circle cx="86" cy="36" r="14" fill="#E6B89C" />
                    <circle cx="34" cy="36" r="8" fill="#F9C5D1" />
                    <circle cx="86" cy="36" r="8" fill="#F9C5D1" />
                    <circle cx="60" cy="60" r="32" fill="#F0C7AC" />
                    <ellipse cx="60" cy="68" rx="14" ry="11" fill="#FFF3EB" />
                    <circle cx="48" cy="54" r="3.5" fill="#3A1D2E" />
                    <circle cx="72" cy="54" r="3.5" fill="#3A1D2E" />
                    <ellipse cx="60" cy="64" rx="4.5" ry="3.2" fill="#5B3345" />
                    <path d="M60 95l-12-10c-5-4-6-11-2-15 3-3 9-2 14 3 5-5 11-6 14-3 4 4 3 11-2 15L60 95z" fill="#F472B6" />
                  </svg>
                </div>
              )}
            </div>
          </motion.div>

          {/* Greeting Copy */}
          <div className="space-y-3">
            <h1
              id="welcome-heading"
              className="font-display text-3xl leading-tight font-semibold tracking-tight text-[#3A1D2E] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Heyyyy Ammuluuu! 🥺💗
            </h1>
            <p className="text-base font-medium text-[#7D3A5B] sm:text-lg">
              Welcome to your little surprise!
            </p>
            <p
              className="mx-auto max-w-sm text-sm leading-relaxed text-[#654458] sm:text-[15px]"
              style={{ textWrap: 'balance' }}
            >
              But waittt... Before I let you in, you have to answer one tiny question! 🤭
            </p>
          </div>

          <div
            className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#E5A4C4] to-transparent"
            aria-hidden="true"
          />

          {/* Question Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
            <div>
              <label
                htmlFor="secret-nickname"
                className="mb-2.5 block text-center text-base font-semibold text-[#3A1D2E] sm:text-[17px]"
              >
                What is the nickname you gave your boyfriend? ❤️
              </label>
              <input
                ref={inputRef}
                id="secret-nickname"
                name="secret-nickname"
                type="text"
                autoComplete="off"
                autoCapitalize="words"
                spellCheck={false}
                value={answer}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Enter your answer, Ammuluu..."
                aria-invalid={errorMessage ? 'true' : 'false'}
                aria-describedby={errorMessage ? 'secret-answer-error' : undefined}
                className={`w-full rounded-2xl border bg-white/85 px-4 py-3.5 text-center text-base text-[#3A1D2E] placeholder-[#A58295] shadow-inner transition-all duration-200 focus:outline-none focus-visible:ring-4 ${
                  errorMessage
                    ? 'border-[#E11D48] focus:border-[#E11D48] focus-visible:ring-rose-200'
                    : 'border-[#EBC8DC] focus:border-[#C83E6B] focus-visible:ring-pink-200/80'
                }`}
              />
            </div>

            <AnimatePresence mode="wait">
              {errorMessage && (
                <motion.p
                  id="secret-answer-error"
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-center text-sm font-medium text-[#BE123C]"
                >
                  {errorMessage}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="mt-2 flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-2xl px-6 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_30px_-8px_rgba(196,52,102,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-8px_rgba(196,52,102,0.62)] focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 active:translate-y-0"
              style={{
                background: 'linear-gradient(135deg, #D93B72 0%, #B8326A 55%, #9B398E 100%)',
              }}
            >
              Unlock My Surprise 💌
            </button>
          </form>
        </motion.div>
      </motion.section>
    </main>
  );
};
