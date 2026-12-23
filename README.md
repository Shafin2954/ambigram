# Ambigram Generator

**Live:** https://shafin2954.github.io/ambigram/

A glyph-based **ambigram generator** that runs fully in the browser. Type a word
and get a design that reads the same when rotated 180° — or two words that swap
into each other (a "spinner"). Export as **SVG** (vector) or **PNG** (raster).

No backend, no AI, no GPU: generation is deterministic and instant.

![The generator showing the word "swims"](docs/screenshot.png)

## Which words work

The app can only draw letter pairs that someone has designed. The starter set has 11:

- **Letters that turn into themselves:** `o` `s` `x` `z` `l` `i`
- **Letters that turn into each other:** `n`/`u`, `m`/`w`, `d`/`p`, `b`/`q`, `h`/`y`

Every letter must pair with the one in the mirrored position, so most words don't work yet.

- **One word:** `swims`, `suns`, `sos`, `pod`, `sis`, `mow`, `dollop`
- **Two words (spinner):** `mom` and `wow`

For any other pair, the app shows a dashed placeholder, and you can [add your own](#adding-glyphs).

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

Needs Node 22 or newer. Every push to `main` is tested, built and published to GitHub Pages.

## Adding glyphs

When a word needs a pair we don't have yet, the app shows a dashed placeholder and lists the missing pair. Click it to open
the **glyph editor**, draw the pair on the shared grid (with a live 180° rotation
preview to confirm both readings), and copy the generated snippet into
`src/glyphs/data/starter.ts`.

## Scope

v1 supports rotational 180° (symmetric) and two-word spinner ambigrams. Mirror
symmetry, AI stylisation, and multi-letter ligatures are intentionally out of scope —
the engine is structured to allow adding them later.

## Licence

[MIT](LICENSE)
