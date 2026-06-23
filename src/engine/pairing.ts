// Turns the user's input into the ordered list of letter pairs that drive layout.
//
// For a rotational ambigram of W = w₁…wₙ, the glyph at position i must read wᵢ
// upright and, when the whole composition is rotated 180°, read the letter at the
// mirror position wₙ₊₁₋ᵢ. Spinner mode is the same, except the rotated reading
// comes from a second word B.

export type Mode = 'symmetric' | 'spinner';

export interface LetterPair {
  /** Letter shown upright at this position. */
  upright: string;
  /** Letter shown when the whole composition is rotated 180°. */
  rotated: string;
}

export interface PairingResult {
  pairs: LetterPair[];
  errors: string[];
  /** Normalised words actually used (lowercased, letters only). */
  normalized: { a: string; b: string };
}

/** Lowercase and keep a–z only. */
export function normalize(word: string): string {
  return word.toLowerCase().replace(/[^a-z]/g, '');
}

export function buildPairs(mode: Mode, wordA: string, wordB = ''): PairingResult {
  const a = normalize(wordA);
  const errors: string[] = [];

  if (a.length === 0) errors.push('Enter a word.');

  if (mode === 'symmetric') {
    const n = a.length;
    const pairs: LetterPair[] = a
      .split('')
      .map((ch, i) => ({ upright: ch, rotated: a[n - 1 - i] }));
    return { pairs, errors, normalized: { a, b: '' } };
  }

  // spinner
  const b = normalize(wordB);
  if (b.length === 0) errors.push('Enter a second word.');
  if (a.length !== b.length && a.length > 0 && b.length > 0) {
    errors.push('Both words must have the same number of letters.');
  }
  const n = a.length;
  const pairs: LetterPair[] = a
    .split('')
    .map((ch, i) => ({ upright: ch, rotated: b[n - 1 - i] ?? '' }));
  return { pairs, errors, normalized: { a, b } };
}
