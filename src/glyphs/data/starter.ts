import type { Glyph } from '../types';

// Curated starter glyph set.
//
// Each glyph is drawn (stroked) in a [0, advance] × [0, 1000] box. The vertical
// letter band sits roughly between y=220 (top) and y=780 (bottom), centred on
// y=500 so that a 180° rotation about the box centre maps the glyph onto its
// counterpart letter.
//
// `pair[0]` is the alphabetically-first letter and is what the stored orientation
// reads. The unambiguous self-symmetric / classic pairs (o, s, x, z, l, i, n↔u,
// m↔w) are the most legible; d↔p, b↔q and h↔y are best-effort schematic forms
// that the in-app authoring tool is meant to refine.

export const STARTER_GLYPHS: Glyph[] = [
  // ---- self-symmetric (read the same letter both ways) ----
  {
    pair: ['o', 'o'],
    advance: 460,
    d: 'M 60 500 A 170 280 0 1 0 400 500 A 170 280 0 1 0 60 500 Z',
  },
  {
    // 'S' has natural 180° rotational symmetry; built by point-reflecting the top
    // half about the centre (230,500).
    pair: ['s', 's'],
    advance: 460,
    d:
      'M 360 330 C 360 240 100 230 100 400 C 100 480 230 480 230 500 ' +
      'C 230 520 360 520 360 600 C 360 770 100 760 100 670',
  },
  {
    pair: ['x', 'x'],
    advance: 460,
    d: 'M 90 250 L 370 750 M 370 250 L 90 750',
  },
  {
    pair: ['z', 'z'],
    advance: 460,
    d: 'M 100 280 L 360 280 L 100 720 L 360 720',
  },
  {
    pair: ['l', 'l'],
    advance: 200,
    d: 'M 100 200 L 100 800',
  },
  {
    // stem with a dot at each end so it reads 'i' upright and rotated.
    pair: ['i', 'i'],
    advance: 200,
    d: 'M 100 270 L 100 270 M 100 380 L 100 620 M 100 730 L 100 730',
  },

  // ---- classic rotational pairs ----
  {
    // 'n' (arch over two legs) rotates to 'u'.
    pair: ['n', 'u'],
    advance: 460,
    d: 'M 90 780 L 90 400 C 90 280 370 280 370 400 L 370 780',
  },
  {
    // 'm' (two arches, three legs) rotates to 'w'.
    pair: ['m', 'w'],
    advance: 660,
    d:
      'M 90 780 L 90 420 C 90 300 330 300 330 420 L 330 780 ' +
      'M 330 420 C 330 300 570 300 570 420 L 570 780',
  },

  // ---- best-effort schematic pairs ----
  {
    // 'd' (right stem + lower-left bowl) rotates toward 'p'.
    pair: ['d', 'p'],
    advance: 460,
    d: 'M 370 200 L 370 800 M 370 640 A 150 150 0 1 0 70 640 A 150 150 0 1 0 370 640',
  },
  {
    // 'b' (left stem + lower-right bowl) rotates toward 'q'.
    pair: ['b', 'q'],
    advance: 460,
    d: 'M 90 200 L 90 800 M 90 640 A 150 150 0 1 0 390 640 A 150 150 0 1 0 90 640',
  },
  {
    // 'h' (tall stem + arch to a short leg) rotates toward 'y'.
    pair: ['h', 'y'],
    advance: 460,
    d: 'M 90 200 L 90 800 M 90 470 C 90 360 370 360 370 470 L 370 800',
  },
];
