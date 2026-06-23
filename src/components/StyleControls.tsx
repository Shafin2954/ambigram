import type { RenderStyle } from '../engine/renderSvg';

interface Props {
  style: RenderStyle;
  spacing: number;
  onStyleChange: (patch: Partial<RenderStyle>) => void;
  onSpacingChange: (v: number) => void;
}

export function StyleControls({ style, spacing, onStyleChange, onSpacingChange }: Props) {
  return (
    <div className="panel">
      <h2>Style</h2>

      <div className="field">
        <label>Stroke weight: {style.strokeWidth}</label>
        <div className="row">
          <input
            type="range"
            min={20}
            max={140}
            value={style.strokeWidth}
            onChange={(e) => onStyleChange({ strokeWidth: Number(e.target.value) })}
          />
        </div>
      </div>

      <div className="field">
        <label>Letter spacing: {spacing}</label>
        <div className="row">
          <input
            type="range"
            min={-40}
            max={300}
            value={spacing}
            onChange={(e) => onSpacingChange(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="field">
        <label>Ink colour</label>
        <div className="row">
          <input
            type="color"
            value={style.stroke}
            onChange={(e) => onStyleChange({ stroke: e.target.value })}
          />
          <span className="hint" style={{ margin: 0 }}>
            {style.stroke}
          </span>
        </div>
      </div>

      <div className="field">
        <label>Background</label>
        <div className="row">
          <input
            type="color"
            value={style.background}
            onChange={(e) => onStyleChange({ background: e.target.value })}
          />
          <span className="hint" style={{ margin: 0 }}>
            {style.background}
          </span>
        </div>
      </div>
    </div>
  );
}
