export interface ValidationResult {
  isValid: boolean;
  normalized: string;
  errorMessage: string | null;
}

export const ERROR_MESSAGE = 'Awww, Ammuluu! Try againnn! 🥺💕';

export const MAIN_HEADING_TEXT = 'ADVANCE HAPPY BIRTHDAY, MY AMMULUU! ❤️🎂';
export const SUBHEADING_TEXT = 'December 3rd — Counting down to the special day for my favourite person.';

export const LOVE_LETTER_PARAGRAPHS: readonly string[] = [
  'My Dearest Ammuluuu! ❤️',
  'Advance Happy Birthday to the most beautiful and precious person in my life.',
  'I honestly feel so lucky to have you. You are someone who makes my ordinary days feel special without even trying.',
  'I absolutely adore your beautiful face, your cutest eyes, and especially your sweetest voice. Every little word you speak makes me fall for you even more.',
  'I love your smile, your childish moments, your cute talks, your expressions, and every little thing that makes you my Ammuluu.',
  "Sometimes I wish I could pause time whenever I'm talking to you because those little moments mean everything to me.",
  'I want to see you happy, smiling brightly, and feeling deeply loved on your birthday and every single day after.',
  'Wishing you an Advance Happy December 3rd, my sweetheart. Thank you for being the brightest part of my world.',
];

export const LOVE_LETTER_SIGNATURE = 'Forever yours,\nChinnu ❤️';

const EXPECTED_SECRET_CODES = [99, 104, 105, 110, 110, 117];

export function validateSecretAnswer(rawInput: string): ValidationResult {
  const normalized = rawInput.trim().toLowerCase();
  const isLengthMatch = normalized.length === EXPECTED_SECRET_CODES.length;
  const isCharMatch =
    isLengthMatch &&
    EXPECTED_SECRET_CODES.every((code, index) => normalized.charCodeAt(index) === code);

  if (isCharMatch) {
    return {
      isValid: true,
      normalized,
      errorMessage: null,
    };
  }

  return {
    isValid: false,
    normalized,
    errorMessage: ERROR_MESSAGE,
  };
}

export function getTypingSlice(fullText: string, charCount: number): string {
  if (charCount <= 0) return '';
  const chars = Array.from(fullText);
  if (charCount >= chars.length) return fullText;
  return chars.slice(0, charCount).join('');
}

export function getGraphemeLength(text: string): number {
  return Array.from(text).length;
}

export interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  swayOffset: number;
  swaySpeed: number;
  opacity: number;
  color: string;
}

export interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  vr: number;
  opacity: number;
  color: string;
  shape: 'ribbon' | 'heart' | 'dot';
}

export interface StarParticle {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  color: string;
}

const PETAL_COLORS = ['#F9A8D4', '#FBCFE8', '#F472B6', '#F5D0FE', '#FDA4AF'] as const;
const CONFETTI_COLORS = ['#E11D48', '#EC4899', '#F472B6', '#C084FC', '#FBBF24', '#FB7185'] as const;
const STAR_COLORS = ['#FDE68A', '#FBCFE8', '#DDD6FE', '#FEF3C7'] as const;

export function createPetalParticle(
  width: number,
  height: number,
  spawnAtTop = false,
  rand: () => number = Math.random,
): PetalParticle {
  return {
    x: rand() * width,
    y: spawnAtTop ? -20 - rand() * 80 : rand() * height,
    vx: (rand() - 0.5) * 0.6,
    vy: 0.9 + rand() * 1.3,
    size: 8 + rand() * 9,
    rotation: rand() * Math.PI * 2,
    vr: (rand() - 0.5) * 0.035,
    swayOffset: rand() * Math.PI * 2,
    swaySpeed: 0.015 + rand() * 0.02,
    opacity: 0.55 + rand() * 0.35,
    color: PETAL_COLORS[Math.floor(rand() * PETAL_COLORS.length)],
  };
}

export function createConfettiBurst(
  originX: number,
  originY: number,
  count: number,
  rand: () => number = Math.random,
): ConfettiParticle[] {
  const shapes: ConfettiParticle['shape'][] = ['ribbon', 'heart', 'dot'];
  const particles: ConfettiParticle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (rand() - 0.5) * Math.PI * 1.45;
    const speed = 4.5 + rand() * 9.5;
    particles.push({
      x: originX + (rand() - 0.5) * 80,
      y: originY + (rand() - 0.5) * 30,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      width: 6 + rand() * 6,
      height: 4 + rand() * 5,
      rotation: rand() * Math.PI * 2,
      vr: (rand() - 0.5) * 0.22,
      opacity: 1,
      color: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
      shape: shapes[Math.floor(rand() * shapes.length)],
    });
  }
  return particles;
}

export function createStarParticle(
  width: number,
  height: number,
  rand: () => number = Math.random,
): StarParticle {
  return {
    x: rand() * width,
    y: rand() * height * 0.72,
    radius: 1.4 + rand() * 2.4,
    phase: rand() * Math.PI * 2,
    speed: 0.025 + rand() * 0.035,
    color: STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)],
  };
}
