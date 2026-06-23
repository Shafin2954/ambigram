# Ambigram Generator

A glyph-based **ambigram generator** that runs fully in the browser. Type a word
and get a design that reads the same when rotated 180° — or two words that swap
into each other (a "spinner"). Export as **SVG** (vector) or **PNG** (raster).

No backend, no AI, no GPU: generation is deterministic and instant.

## How it works

A rotational ambigram of `w₁…wₙ` must look identical after a 180° rotation. Rotating
the whole word reverses letter order *and* rotates each glyph, so the glyph at
position `i` must read `wᵢ` upright and, when rotated 180°, read the mirror-position
letter `wₙ₊₁₋ᵢ`. Each position is therefore tied to a **letter pair**.

A single SVG glyph designed for the unordered pair `{a,b}` reads as `a` upright and
`b` when rotated 180°. We store **one glyph per pair** and apply it with or without a
180° flip depending on which side a position needs. Glyphs are laid out in **uniform
monospace cells**, which makes the whole composition point-symmetric by construction
— so both symmetric and two-word spinner modes work through one code path.

See `src/glyphs/types.ts` and `src/engine/` for the implementation.

## Project layout

```
src/
  glyphs/      # glyph data model, registry, and the curated starter glyph set
  engine/      # pure, testable pipeline: pairing → coverage → layout → renderSvg → exportPng
  components/  # React UI (word input, live preview, style controls, export, coverage)
  authoring/   # in-app glyph editor for designing & exporting new pair glyphs
```

The `engine/` modules are framework-agnostic and unit-tested.

## Develop

```bash
npm install
npm run dev      # start the dev server
npm test         # run the engine unit tests
npm run build    # type-check + production build
npm run preview  # serve the production build
```

Try the words `swims`, `suns`, `sos`, `pod`, `sis` for fully-covered demos.

## Adding glyphs

The starter set covers a subset of letters. When a word needs a pair we don't have
yet, the app shows a dashed placeholder and lists the missing pair. Click it to open
the **glyph editor**, draw the pair on the shared grid (with a live 180° rotation
preview to confirm both readings), and copy the generated snippet into
`src/glyphs/data/starter.ts`.

## Scope

v1 supports rotational 180° (symmetric) and two-word spinner ambigrams. Mirror
symmetry, AI stylisation, and multi-letter ligatures are intentionally out of scope —
the engine is structured to allow adding them later.
