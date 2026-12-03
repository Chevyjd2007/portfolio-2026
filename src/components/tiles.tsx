import { useId } from 'react';

const INK = '#141210';
const CREAM = '#f4eee2';
const RED = '#ff4b2b';
const BLUE = '#3347ff';
const YELLOW = '#ffd43b';
const PINK = '#ffa9cc';
const ORANGE = '#ff7a2f';
const MINT = '#bfe8d4';
const D = 'var(--display)';

const props = {
  viewBox: '0 0 400 300',
  preserveAspectRatio: 'xMidYMid slice' as const,
  'aria-hidden': true as const,
  className: 'tile-svg',
};

function Specimen() {
  return (
    <svg {...props}>
      <rect width="400" height="300" fill={YELLOW} />
      <line x1="0" x2="400" y1="226" y2="226" stroke={RED} strokeWidth="2.5" strokeDasharray="8 6" />
      <text x="200" y="226" textAnchor="middle" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="260" letterSpacing="-10" fill={INK}>Fg</text>
    </svg>
  );
}

function Rings() {
  return (
    <svg {...props}>
      <rect width="400" height="300" fill={PINK} />
      {[150, 122, 94, 66, 38].map((r, i) => (
        <circle key={r} cx="200" cy="150" r={r} fill={i % 2 ? PINK : INK} />
      ))}
      <circle cx="200" cy="150" r="14" fill={RED} />
    </svg>
  );
}

function StripesDisc() {
  return (
    <svg {...props}>
      <rect width="400" height="300" fill={BLUE} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={i * 40} y="0" width="20" height="300" fill={CREAM} />
      ))}
      <circle cx="200" cy="150" r="82" fill={YELLOW} stroke={INK} strokeWidth="5" />
    </svg>
  );
}

function CheckerDisc() {
  const id = useId().replace(/:/g, '');
  return (
    <svg {...props}>
      <defs>
        <pattern id={id} width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill={CREAM} />
          <rect width="30" height="30" fill={INK} />
          <rect x="30" y="30" width="30" height="30" fill={INK} />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx="200" cy="150" r="80" fill={RED} stroke={INK} strokeWidth="5" />
    </svg>
  );
}

function DotsDisc() {
  const id = useId().replace(/:/g, '');
  return (
    <svg {...props}>
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="5.5" fill={INK} />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={ORANGE} />
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx="250" cy="150" r="84" fill={CREAM} stroke={INK} strokeWidth="5" />
    </svg>
  );
}

function Waves() {
  return (
    <svg {...props}>
      <rect width="400" height="300" fill={MINT} />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M-20 ${24 + i * 40}q25-28 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0`} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function Sunset() {
  return (
    <svg {...props}>
      <rect width="400" height="300" fill={PINK} />
      <circle cx="200" cy="150" r="104" fill={RED} stroke={INK} strokeWidth="5" />
      {[
        [150, 6],
        [172, 9],
        [196, 13],
        [224, 18],
        [256, 26],
      ].map(([y, h]) => (
        <rect key={y} x="0" y={y} width="400" height={h} fill={PINK} />
      ))}
    </svg>
  );
}

export const TILES = [Specimen, Rings, StripesDisc, CheckerDisc, DotsDisc, Waves, Sunset];
