import { useState } from 'react';
import { svgToPngBlob, downloadFile } from '../engine/exportPng';

interface Props {
  svg: string;
  filename: string;
  disabled: boolean;
}

export function ExportBar({ svg, filename, disabled }: Props) {
  const [busy, setBusy] = useState(false);

  function exportSvg() {
    downloadFile(svg, `${filename}.svg`, 'image/svg+xml');
  }

  async function exportPng() {
    setBusy(true);
    try {
      const blob = await svgToPngBlob(svg, 2);
      downloadFile(blob, `${filename}.png`, 'image/png');
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert('PNG export failed: ' + (err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <h2>Export</h2>
      <div className="btn-row">
        <button className="btn" onClick={exportSvg} disabled={disabled}>
          ⬇ SVG
        </button>
        <button className="btn" onClick={exportPng} disabled={disabled || busy}>
          {busy ? 'Rendering…' : '⬇ PNG'}
        </button>
      </div>
      <p className="hint">SVG is vector (crisp at any size). PNG is exported at 2× resolution.</p>
    </div>
  );
}
