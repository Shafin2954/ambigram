import { describe, it, expect } from 'vitest';
import { buildPairs } from './pairing';

describe('buildPairs (symmetric)', () => {
  it('pairs each position with its mirror', () => {
    const { pairs, errors } = buildPairs('symmetric', 'suns');
    expect(errors).toHaveLength(0);
    expect(pairs.map((p) => p.upright).join('')).toBe('suns');
    expect(pairs.map((p) => p.rotated).join('')).toBe('snus');
    // position i upright === mirror position rotated (the symmetric invariant)
    const n = pairs.length;
    for (let i = 0; i < n; i++) {
      expect(pairs[i].upright).toBe(pairs[n - 1 - i].rotated);
    }
  });

  it('normalises case and strips non-letters', () => {
    const { pairs, normalized } = buildPairs('symmetric', 'S U-N s!');
    expect(normalized.a).toBe('suns');
    expect(pairs).toHaveLength(4);
  });

  it('flags empty input', () => {
    expect(buildPairs('symmetric', '').errors).toContain('Enter a word.');
  });
});

describe('buildPairs (spinner)', () => {
  it('pairs word A upright with reversed word B rotated', () => {
    const { pairs, errors } = buildPairs('spinner', 'ab', 'cd');
    expect(errors).toHaveLength(0);
    expect(pairs.map((p) => p.upright).join('')).toBe('ab');
    // rotated reading is B reversed per position: B[n-1-i]
    expect(pairs[0].rotated).toBe('d');
    expect(pairs[1].rotated).toBe('c');
  });

  it('requires equal-length words', () => {
    const { errors } = buildPairs('spinner', 'true', 'no');
    expect(errors).toContain('Both words must have the same number of letters.');
  });
});
