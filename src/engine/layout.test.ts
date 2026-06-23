import { describe, it, expect } from 'vitest';
import { buildPairs } from './pairing';
import { layout } from './layout';
import { renderSvgString } from './renderSvg';
import { findMissing, isFullyCovered } from './coverage';

describe('layout', () => {
  it('uses uniform cells so the composition is point-symmetric', () => {
    const { pairs } = buildPairs('symmetric', 'swims');
    const lo = layout(pairs);
    expect(lo.placements).toHaveLength(5);
    // every cell is the same width and centre is the midpoint
    for (let i = 0; i < lo.placements.length; i++) {
      expect(lo.placements[i].cellX).toBe(i * lo.cellWidth);
    }
    expect(lo.centerX).toBe((5 * lo.cellWidth) / 2);
  });

  it('resolves covered words to real glyphs (no missing)', () => {
    const { pairs } = buildPairs('symmetric', 'swims');
    expect(findMissing(pairs)).toHaveLength(0);
    expect(isFullyCovered(pairs)).toBe(true);
    const lo = layout(pairs);
    expect(lo.placements.every((p) => p.glyph !== null)).toBe(true);
  });

  it('flips the glyph when the upright letter is the second of the pair', () => {
    // In "un", 'u' (pos 0) mirrors 'n' (pos 1), giving the {n,u} pair. 'u' is the
    // second letter of that pair, so the stored glyph must be flipped to read 'u'.
    const { pairs } = buildPairs('symmetric', 'un');
    const lo = layout(pairs);
    const uCell = lo.placements[0];
    expect(uCell.upright).toBe('u');
    expect(uCell.flip).toBe(true);
    // and 'n' (pos 1) reads the canonical orientation, no flip
    expect(lo.placements[1].flip).toBe(false);
  });

  it('reports missing pairs without throwing', () => {
    const { pairs } = buildPairs('symmetric', 'cat'); // c/t/a not covered
    const missing = findMissing(pairs);
    expect(missing.length).toBeGreaterThan(0);
    const lo = layout(pairs);
    expect(lo.placements.some((p) => p.missing)).toBe(true);
  });
});

describe('renderSvgString', () => {
  it('produces one cell group per position and a valid svg root', () => {
    const { pairs } = buildPairs('symmetric', 'sos');
    const svg = renderSvgString(layout(pairs));
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg.includes('</svg>')).toBe(true);
    // three translate groups for three cells
    const cellGroups = svg.match(/translate\(\d/g) ?? [];
    expect(cellGroups.length).toBeGreaterThanOrEqual(3);
  });

  it('emits placeholders for missing glyphs instead of failing', () => {
    const { pairs } = buildPairs('symmetric', 'cat');
    const svg = renderSvgString(layout(pairs));
    expect(svg).toContain('stroke-dasharray');
  });
});
