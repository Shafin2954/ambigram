import { useMemo, useState } from 'react';
import { buildPairs, type Mode } from './engine/pairing';
import { layout } from './engine/layout';
import { renderSvgString, DEFAULT_STYLE, type RenderStyle } from './engine/renderSvg';
import { findMissing, isFullyCovered, type MissingPair } from './engine/coverage';
import { coveredLetters } from './glyphs/library';
import { WordInput } from './components/WordInput';
import { Preview } from './components/Preview';
import { StyleControls } from './components/StyleControls';
import { ExportBar } from './components/ExportBar';
import { CoverageNotice } from './components/CoverageNotice';
import { GlyphEditor } from './authoring/GlyphEditor';

export function App() {
  const [mode, setMode] = useState<Mode>('symmetric');
  const [wordA, setWordA] = useState('swims');
  const [wordB, setWordB] = useState('');
  const [style, setStyle] = useState<RenderStyle>(DEFAULT_STYLE);
  const [spacing, setSpacing] = useState(60);
  const [rotated, setRotated] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [authorPair, setAuthorPair] = useState<{ upright: string; rotated: string }>({
    upright: 'n',
    rotated: 'u',
  });

  const { pairs, errors } = useMemo(
    () => buildPairs(mode, wordA, wordB),
    [mode, wordA, wordB],
  );
  const missing = useMemo(() => findMissing(pairs), [pairs]);
  const fullyCovered = isFullyCovered(pairs);

  const svg = useMemo(
    () => renderSvgString(layout(pairs, { spacing }), style),
    [pairs, spacing, style],
  );

  const hasContent = pairs.length > 0 && errors.length === 0;
  const filename = mode === 'spinner' ? `${wordA}-${wordB}-ambigram` : `${wordA}-ambigram`;

  function openAuthor(pair: MissingPair) {
    setAuthorPair({ upright: pair.upright, rotated: pair.rotated });
    setShowEditor(true);
  }

  const letters = [...coveredLetters()].sort().join(' ');

  return (
    <div className="app">
      <header className="app__header">
        <h1>Ambigram Generator</h1>
        <p>Glyph-based rotational (180°) and two-word spinner ambigrams — export as SVG or PNG.</p>
      </header>

      <div className="layout">
        <div>
          <WordInput
            mode={mode}
            wordA={wordA}
            wordB={wordB}
            onModeChange={setMode}
            onWordAChange={setWordA}
            onWordBChange={setWordB}
          />
          <StyleControls
            style={style}
            spacing={spacing}
            onStyleChange={(patch) => setStyle((s) => ({ ...s, ...patch }))}
            onSpacingChange={setSpacing}
          />
          <ExportBar svg={svg} filename={filename} disabled={!hasContent} />
        </div>

        <div>
          <Preview svg={svg} rotated={rotated} onToggleRotate={() => setRotated((r) => !r)} />
          <CoverageNotice
            errors={errors}
            missing={missing}
            fullyCovered={fullyCovered}
            onAuthor={openAuthor}
          />
          <div className="covered-letters">
            Glyph coverage: {letters}
            {'  '}·{'  '}
            <button className="toggle-link" onClick={() => setShowEditor((v) => !v)}>
              {showEditor ? 'Hide glyph editor' : 'Add a glyph'}
            </button>
          </div>
          {showEditor && (
            <div style={{ marginTop: 16 }}>
              <GlyphEditor
                initialUpright={authorPair.upright}
                initialRotated={authorPair.rotated}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
