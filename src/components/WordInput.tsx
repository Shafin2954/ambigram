import type { Mode } from '../engine/pairing';

interface Props {
  mode: Mode;
  wordA: string;
  wordB: string;
  onModeChange: (m: Mode) => void;
  onWordAChange: (v: string) => void;
  onWordBChange: (v: string) => void;
}

export function WordInput({
  mode,
  wordA,
  wordB,
  onModeChange,
  onWordAChange,
  onWordBChange,
}: Props) {
  return (
    <div className="panel">
      <h2>Word</h2>
      <div className="segmented">
        <button
          className={mode === 'symmetric' ? 'active' : ''}
          onClick={() => onModeChange('symmetric')}
        >
          Symmetric
        </button>
        <button
          className={mode === 'spinner' ? 'active' : ''}
          onClick={() => onModeChange('spinner')}
        >
          Spinner
        </button>
      </div>

      <div className="field">
        <label htmlFor="wordA">{mode === 'spinner' ? 'Word A (upright)' : 'Word'}</label>
        <input
          id="wordA"
          type="text"
          value={wordA}
          autoComplete="off"
          spellCheck={false}
          placeholder={mode === 'spinner' ? 'true' : 'swims'}
          onChange={(e) => onWordAChange(e.target.value)}
        />
      </div>

      {mode === 'spinner' && (
        <div className="field">
          <label htmlFor="wordB">Word B (rotated 180°)</label>
          <input
            id="wordB"
            type="text"
            value={wordB}
            autoComplete="off"
            spellCheck={false}
            placeholder="false"
            onChange={(e) => onWordBChange(e.target.value)}
          />
        </div>
      )}

      <p className="hint">
        {mode === 'symmetric'
          ? 'Reads the same word when turned upside down.'
          : 'Reads Word A normally and Word B when rotated 180°. Both must be the same length.'}
      </p>
    </div>
  );
}
