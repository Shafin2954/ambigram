import type { LetterPair } from './pairing';
import { hasGlyph } from '../glyphs/library';

export interface MissingPair {
  upright: string;
  rotated: string;
  /** Display label, e.g. "n ↔ z". */
  label: string;
}

/** Unique letter pairs in `pairs` that have no glyph yet. */
export function findMissing(pairs: LetterPair[]): MissingPair[] {
  const seen = new Set<string>();
  const missing: MissingPair[] = [];
  for (const p of pairs) {
    if (!p.upright || !p.rotated) continue;
    if (hasGlyph(p.upright, p.rotated)) continue;
    const key = [p.upright, p.rotated].sort().join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    missing.push({ upright: p.upright, rotated: p.rotated, label: `${p.upright} ↔ ${p.rotated}` });
  }
  return missing;
}

export function isFullyCovered(pairs: LetterPair[]): boolean {
  return pairs.length > 0 && findMissing(pairs).length === 0;
}
