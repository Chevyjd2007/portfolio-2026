import type { ReactNode } from 'react';

export interface PosterProps {
  viewBox?: string;
  title?: string;
}

export const INK = '#141210';
export const CREAM = '#f4eee2';
export const RED = '#ff4b2b';
export const BLUE = '#3347ff';
export const YELLOW = '#ffd43b';
export const PINK = '#ffa9cc';
export const GREEN = '#0f5c48';
export const ORANGE = '#ff7a2f';
export const SKY = '#cfe0ff';
export const MINT = '#bfe8d4';

export const D = 'var(--display)';
export const B = 'var(--body)';
export const M = 'var(--mono)';

export function Frame({ viewBox = '0 0 600 800', bg, label, children }: { viewBox?: string; bg: string; label: string; children: ReactNode }) {
  return (
    <svg className="poster-svg" viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect x="-200" y="-200" width="1000" height="1200" fill={bg} />
      {children}
    </svg>
  );
}

export function Sticker({ x, y, rot, w, h, fill, children }: { x: number; y: number; rot: number; w: number; h: number; fill: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w} height={h} rx={h / 2} fill={INK} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth="2.5" />
      {children}
    </g>
  );
}
