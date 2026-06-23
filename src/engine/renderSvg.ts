import type { Layout, Placement } from './layout';
import { ROT_CENTER_Y } from '../glyphs/types';

export interface RenderStyle {
  stroke: string;
  strokeWidth: number;
  /** 'none' for the default stroked look, or a colour for filled glyphs. */
  fill: string;
  background: string;
  /** Padding (em units) added around the composition. */
  padding: number;
}

export const DEFAULT_STYLE: RenderStyle = {
  stroke: '#111827',
  strokeWidth: 70,
  fill: 'none',
  background: '#ffffff',
  padding: 140,
};

/**
 * Single source of truth for the rendered output: produces a complete, standalone
 * SVG string. The live preview injects this same string, so what you see is exactly
 * what gets exported.
 */
export function renderSvgString(lo: Layout, style: RenderStyle = DEFAULT_STYLE): string {
  const pad = style.padding;
  const w = lo.width + pad * 2;
  const h = lo.height + pad * 2;
  const cells = lo.placements.map((p) => renderCell(p, lo.cellWidth)).join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${style.background}"/>` +
    `<g transform="translate(${pad} ${pad})" fill="${style.fill}" stroke="${style.stroke}" ` +
    `stroke-width="${style.strokeWidth}" stroke-linecap="round" stroke-linejoin="round">` +
    cells +
    `</g></svg>`
  );
}

function renderCell(p: Placement, cellWidth: number): string {
  if (!p.glyph) return renderPlaceholder(p, cellWidth);

  const path = `<path d="${p.glyph.d}"/>`;
  const centered = `<g transform="translate(${p.glyphX} 0)">${path}</g>`;
  const oriented = p.flip
    ? `<g transform="rotate(180 ${cellWidth / 2} ${ROT_CENTER_Y})">${centered}</g>`
    : centered;
  return `<g transform="translate(${p.cellX} 0)">${oriented}</g>`;
}

function renderPlaceholder(p: Placement, cellWidth: number): string {
  const label = p.rotated ? `${p.upright}/${p.rotated}` : p.upright;
  return (
    `<g transform="translate(${p.cellX} 0)">` +
    `<rect x="40" y="220" width="${cellWidth - 80}" height="560" rx="24" fill="none" ` +
    `stroke="#cbd5e1" stroke-width="8" stroke-dasharray="24 22"/>` +
    `<text x="${cellWidth / 2}" y="540" font-size="150" font-family="sans-serif" ` +
    `text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" stroke="none">${label}</text>` +
    `</g>`
  );
}
