import { type Glyph, type GlyphLookup, pairKey } from './types';
import { STARTER_GLYPHS } from './data/starter';

// Registry of every known pair glyph, keyed by its unordered pair.
const registry = new Map<string, Glyph>();
for (const g of STARTER_GLYPHS) {
  registry.set(pairKey(g.pair[0], g.pair[1]), g);
}

/** Whether a glyph exists that can render `upright` with `rotated` as its 180° counterpart. */
export function hasGlyph(upright: string, rotated: string): boolean {
  return registry.has(pairKey(upright, rotated));
}

/**
 * Find the glyph for a position that must read `upright` and whose 180° rotation
 * must read `rotated`. Returns the stored glyph plus whether it needs to be
 * flipped 180° so that it reads `upright` (the stored orientation reads the
 * alphabetically-first letter of the pair).
 */
export function lookupGlyph(upright: string, rotated: string): GlyphLookup | null {
  const glyph = registry.get(pairKey(upright, rotated));
  if (!glyph) return null;
  return { glyph, flip: glyph.pair[0] !== upright };
}

export function allGlyphs(): Glyph[] {
  return [...registry.values()];
}

/** The set of letters that appear in at least one glyph pair. */
export function coveredLetters(): Set<string> {
  const letters = new Set<string>();
  for (const g of registry.values()) {
    letters.add(g.pair[0]);
    letters.add(g.pair[1]);
  }
  return letters;
}
