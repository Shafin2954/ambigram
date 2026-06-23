interface Props {
  svg: string;
  rotated: boolean;
  onToggleRotate: () => void;
}

export function Preview({ svg, rotated, onToggleRotate }: Props) {
  return (
    <div className="preview">
      <div
        className={`preview__stage${rotated ? ' rotated' : ''}`}
        // Same SVG string that gets exported — preview is always faithful.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div className="preview__controls">
        <button className="btn btn--ghost" onClick={onToggleRotate}>
          {rotated ? '↺ View upright' : '⟳ Rotate 180° to verify'}
        </button>
      </div>
    </div>
  );
}
