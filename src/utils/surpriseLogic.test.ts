import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ERROR_MESSAGE,
  LOVE_LETTER_PARAGRAPHS,
  MAIN_HEADING_TEXT,
  SUBHEADING_TEXT,
  createConfettiBurst,
  createPetalParticle,
  createStarParticle,
  getGraphemeLength,
  getTypingSlice,
  validateSecretAnswer,
} from './surpriseLogic';

test('validateSecretAnswer accepts CHINNU, Chinnu, chinnu and ignores extra spaces', () => {
  for (const candidate of ['CHINNU', 'Chinnu', 'chinnu', '  Chinnu  ', '\tCHINNU ', '  chinnu\n']) {
    const result = validateSecretAnswer(candidate);
    assert.equal(result.isValid, true, `Expected "${candidate}" to be valid`);
    assert.equal(result.errorMessage, null);
    assert.equal(result.normalized, 'chinnu');
  }
});

test('validateSecretAnswer rejects wrong or empty answers with the cute error message', () => {
  for (const candidate of ['', '   ', 'baby', 'ammulu', 'chinnuu', 'chinn', 'chi nnu']) {
    const result = validateSecretAnswer(candidate);
    assert.equal(result.isValid, false, `Expected "${candidate}" to be invalid`);
    assert.equal(result.errorMessage, ERROR_MESSAGE);
  }
});

test('getTypingSlice handles emojis and codepoints cleanly without splitting surrogate pairs', () => {
  const len = getGraphemeLength(MAIN_HEADING_TEXT);
  assert.equal(getTypingSlice(MAIN_HEADING_TEXT, 0), '');
  assert.equal(getTypingSlice(MAIN_HEADING_TEXT, 7), 'ADVANCE');
  assert.equal(getTypingSlice(MAIN_HEADING_TEXT, len), MAIN_HEADING_TEXT);
  assert.equal(getTypingSlice(MAIN_HEADING_TEXT, len + 20), MAIN_HEADING_TEXT);
});

test('required headings and love letter paragraphs reflect Advance Happy Birthday', () => {
  assert.equal(MAIN_HEADING_TEXT, 'ADVANCE HAPPY BIRTHDAY, MY AMMULUU! ❤️🎂');
  assert.equal(SUBHEADING_TEXT, 'December 3rd — Counting down to the special day for my favourite person.');
  assert.equal(LOVE_LETTER_PARAGRAPHS[0], 'My Dearest Ammuluuu! ❤️');
  assert.ok(LOVE_LETTER_PARAGRAPHS[1].startsWith('Advance Happy Birthday'));
  assert.ok(
    LOVE_LETTER_PARAGRAPHS.some((p) => p.startsWith('I want to see you happy,')),
    'Letter must preserve the concluding sentence',
  );
});

test('particle generators produce valid bounded particles', () => {
  const petal = createPetalParticle(1440, 900, true, () => 0.5);
  assert.ok(petal.x >= 0 && petal.x <= 1440);
  assert.ok(petal.y < 0);
  assert.ok(petal.vy > 0);

  const confetti = createConfettiBurst(720, 450, 24, () => 0.5);
  assert.equal(confetti.length, 24);
  assert.ok(confetti.every((c) => c.opacity === 1 && c.width > 0));

  const star = createStarParticle(1440, 900, () => 0.5);
  assert.ok(star.y <= 900 * 0.72);
  assert.ok(star.radius > 0);
});
