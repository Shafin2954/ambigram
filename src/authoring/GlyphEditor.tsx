import { useMemo, useState, useEffect } from 'react';
import { EM_HEIGHT, ROT_CENTER_Y } from '../glyphs/types';

interface Props {
  initialUpright?: string;
  initialRotated?: string;
}

const SAMPLE_D = 'M 90 780 L 90 400 C 90 280 370 280 370 400 L 370 780';

// Renders the working glyph in a box: once upright, once rotated 180° about the
// box centre — exactly the transform the engine applies — so the author can verify
// both readings live.
function GlyphBox({ d, advance, rotate, label }: { d: string; advance: number; rotate: boolean; label: string }) {
  const transform = rotate ? `rotate(180 ${advance / 2} ${ROT_CENTER_Y})` : undefined;
  return (
    <div>
      <div className="editor__preview-label">{label}</div>
      <div className="editor__preview">
        <svg viewBox={`0 0 ${advance} ${EM_HEIGHT}`} width="100%" height="160">
          {/* baseline + centre guides */}
          <line x1={0} y1={ROT_CENTER_Y} x2={advance} y2={ROT_CENTER_Y} stroke="#e2e8f0" strokeWidth={2} />
          <line x1={advance / 2} y1={0} x2={advance / 2} y2={EM_HEIGHT} stroke="#e2e8f0" strokeWidth={2} />
          <g
            transform={transform}
            fill="none"
            stroke="#111827"
            strokeWidth={70}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={d} />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function GlyphEditor({ initialUpright = 'n', initialRotated = 'u' }: Props) {
  const [a, setA] = useState(initialUpright);
  const [b, setB] = useState(initialRotated);
  const [d, setD] = useState(SAMPLE_D);
  const [advance, setAdvance] = useState(460);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setA(initialUpright);
    setB(initialRotated);
  }, [initialUpright, initialRotated]);

  // Stored canonically: pair sorted, drawn orientation reads the first letter.
  const snippet = useMemo(() => {
    const pair = [a, b].sort();
    return (
      `{\n` +
      `  pair: ['${pair[0]}', '${pair[1]}'],\n` +
      `  advance: ${advance},\n` +
      `  d: '${d.replace(/'/g, "\\'")}',\n` +
      `},`
    );
  }, [a, b, d, advance]);

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="panel">
      <h2>Glyph editor</h2>
      <p className="hint" style={{ marginTop: 0 }}>
        Draw a pair glyph on the shared 0–{advance} × 0–{EM_HEIGHT} grid. The right preview is the
        180° rotation about the centre — make sure it reads as the second letter. Then copy the
        snippet into <code>src/glyphs/data/starter.ts</code>.
      </p>

      <div className="row" style={{ gap: 14, marginBottom: 12 }}>
        <div className="field" style={{ margin: 0, width: 90 }}>
          <label>Reads (upright)</label>
          <input type="text" maxLength={1} value={a} onChange={(e) => setA(e.target.value.toLowerCase())} />
        </div>
        <div className="field" style={{ margin: 0, width: 90 }}>
          <label>Reads (rotated)</label>
          <input type="text" maxLength={1} value={b} onChange={(e) => setB(e.target.value.toLowerCase())} />
        </div>
        <div className="field" style={{ margin: 0, width: 110 }}>
          <label>Advance</label>
          <input
            type="text"
            value={String(advance)}
            onChange={(e) => setAdvance(Number(e.target.value) || 0)}
          />
        </div>
      </div>

      <div className="field">
        <label>SVG path data (stroked)</label>
        <textarea value={d} onChange={(e) => setD(e.target.value)} spellCheck={false} />
      </div>

      <div className="editor__grid">
        <GlyphBox d={d} advance={advance} rotate={false} label={`upright → "${a}"`} />
        <GlyphBox d={d} advance={advance} rotate label={`rotated 180° → "${b}"`} />
      </div>

      <div className="field">
        <label>Glyph snippet</label>
        <textarea value={snippet} readOnly spellCheck={false} />
      </div>
      <button className="btn" onClick={copySnippet}>
        {copied ? 'Copied!' : 'Copy snippet'}
      </button>
    </div>
  );
}
