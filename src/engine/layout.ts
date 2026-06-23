import type { LetterPair } from './pairing';
import { lookupGlyph } from '../glyphs/library';
import { type Glyph, EM_HEIGHT } from '../glyphs/types';

// Monospace cell layout.
//
// Every position gets a cell of identical width, so the whole composition is
// point-symmetric about its centre *by construction* — rotating it 180° maps cell
// i onto cell n-1-i exactly. This makes both symmetric and spinner modes correct
// with one code path: each glyph is placed to read its `upright` letter, and the
// rotated reading falls out of the glyph's own design. (Proportional widths would
// only stay symmetric in symmetric mode, so we keep cells uniform.)

export interface Placement {
  index: number;
  /** Left edge of this cell in em units. */
  cellX: number;
  glyph: Glyph | null;
  /** Rotate the glyph 180° within its cell so it reads the upright letter. */
  flip: boolean;
  /** Horizontal offset to centre the glyph within its cell. */
  glyphX: number;
  upright: string;
  rotated: string;
  missing: boolean;
}

export interface Layout {
  placements: Placement[];
  cellWidth: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

export interface LayoutOptions {
  /** Extra horizontal gap added to the widest glyph to form the cell width. */
  spacing?: number;
  /** Fallback advance for missing glyphs. */
  fallbackAdvance?: number;
}

export function layout(pairs: LetterPair[], options: LayoutOptions = {}): Layout {
  const spacing = options.spacing ?? 60;
  const fallbackAdvance = options.fallbackAdvance ?? 420;

  const resolved = pairs.map((p) => {
    const found = lookupGlyph(p.upright, p.rotated);
    return {
      pair: p,
      glyph: found?.glyph ?? null,
      flip: found?.flip ?? false,
      advance: found?.glyph.advance ?? fallbackAdvance,
    };
  });

  const maxAdvance = resolved.reduce((m, r) => Math.max(m, r.advance), fallbackAdvance);
  const cellWidth = maxAdvance + spacing;

  const placements: Placement[] = resolved.map((r, i) => ({
    index: i,
    cellX: i * cellWidth,
    glyph: r.glyph,
    flip: r.flip,
    glyphX: (cellWidth - r.advance) / 2,
    upright: r.pair.upright,
    rotated: r.pair.rotated,
    missing: r.glyph === null,
  }));

  const width = pairs.length * cellWidth;
  return {
    placements,
    cellWidth,
    width,
    height: EM_HEIGHT,
    centerX: width / 2,
    centerY: EM_HEIGHT / 2,
  };
}
