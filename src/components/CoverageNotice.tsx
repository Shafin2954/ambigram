import type { MissingPair } from '../engine/coverage';

interface Props {
  errors: string[];
  missing: MissingPair[];
  fullyCovered: boolean;
  onAuthor: (pair: MissingPair) => void;
}

export function CoverageNotice({ errors, missing, fullyCovered, onAuthor }: Props) {
  if (errors.length > 0) {
    return (
      <div className="notice notice--warn">
        {errors.map((e) => (
          <div key={e}>{e}</div>
        ))}
      </div>
    );
  }

  if (missing.length > 0) {
    return (
      <div className="notice notice--warn">
        <strong>Missing glyphs for:</strong>{' '}
        {missing.map((m) => (
          <button
            key={m.label}
            className="pill"
            style={{ cursor: 'pointer' }}
            title="Design this pair in the glyph editor"
            onClick={() => onAuthor(m)}
          >
            {m.label}
          </button>
        ))}
        <div className="hint">
          These positions show a dashed placeholder. Click a pair to design it in the glyph
          editor.
        </div>
      </div>
    );
  }

  if (fullyCovered) {
    return (
      <div className="notice notice--ok">
        ✓ Fully covered — rotate the preview to verify it reads correctly upside down.
      </div>
    );
  }

  return null;
}
