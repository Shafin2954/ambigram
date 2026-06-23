// Shared coordinate system for every glyph.
//
// A glyph is drawn inside a box that is `advance` units wide and EM_HEIGHT units
// tall. The path data is meant to be *stroked* (open polylines / arcs), which makes
// it far easier to author point-symmetric letter pairs than filled outlines.
//
// The defining property of a pair glyph: it reads as `pair[0]` in its stored
// orientation, and a 180° rotation about the box centre (advance/2, EM_HEIGHT/2)
// reads as `pair[1]`. That single asset therefore serves both letters of the pair.

export const EM_HEIGHT = 1000;
export const ROT_CENTER_Y = EM_HEIGHT / 2; // 500

export interface Glyph {
  /** Unordered letter pair this glyph serves, e.g. ['m','w'] or ['o','o'] (self-pair). */
  pair: [string, string];
  /** SVG path `d` data (one or more subpaths) in a [0, advance] × [0, EM_HEIGHT] box. */
  d: string;
  /** Horizontal advance width of the glyph, in em units. */
  advance: number;
}

export interface GlyphLookup {
  glyph: Glyph;
  /** Whether the stored glyph must be rotated 180° to read the requested upright letter. */
  flip: boolean;
}

/** Canonical key for an unordered letter pair. */
export function pairKey(a: string, b: string): string {
  return [a, b].sort().join('|');
}
