import { useId } from 'react';
import { Frame, Sticker, type PosterProps, INK, CREAM, RED, YELLOW, PINK, GREEN, MINT, D, M, B } from './common';

const LEAF = 'M0 0C32-54 112-54 144 0C112 54 32 54 0 0Z';

function Leaf({ x, y, r, s, fill, stroke }: { x: number; y: number; r: number; s: number; fill: string; stroke: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={LEAF} fill={fill} stroke={stroke} strokeWidth={2.5 / s} strokeLinejoin="round" />
      <path d="M0 0H144" stroke={stroke} strokeWidth={2 / s} />
    </g>
  );
}

export default function Verde({ viewBox }: PosterProps) {
  const id = useId().replace(/:/g, '');
  return (
    <Frame viewBox={viewBox} bg={YELLOW} label="Verde — a climate campaign website">
      <defs>
        <clipPath id={`${id}c`}>
          <rect x="48" y="161.5" width="504" height="521" rx="14" />
        </clipPath>
      </defs>
      <rect x="60" y="124" width="504" height="572" rx="16" fill={INK} />
      <rect x="48" y="112" width="504" height="572" rx="16" fill={CREAM} stroke={INK} strokeWidth="3" />
      {[RED, YELLOW, '#2fbf71'].map((c, i) => (
        <circle key={c} cx={76 + i * 20} cy="136" r="6" fill={c} stroke={INK} strokeWidth="1.8" />
      ))}
      <rect x="150" y="124" width="340" height="24" rx="12" fill="#fff" stroke={INK} strokeWidth="2" />
      <text x="170" y="140" fontFamily={M} fontSize="11" fill={INK}>verde.earth/grow</text>
      <line x1="48" x2="552" y1="160" y2="160" stroke={INK} strokeWidth="3" />

      <g clipPath={`url(#${id}c)`}>
        <rect x="48" y="160" width="504" height="530" fill={GREEN} />
        <Leaf x={300} y={250} r={-28} s={1.5} fill="#137a5c" stroke={MINT} />
        <Leaf x={420} y={320} r={24} s={1.1} fill="none" stroke={MINT} />
        <Leaf x={500} y={200} r={110} s={1.2} fill="#0b4636" stroke="#2f9c78" />
        <Leaf x={40} y={640} r={-52} s={1.7} fill="#0b4636" stroke="#2f9c78" />
        <Leaf x={150} y={690} r={-20} s={1.3} fill="none" stroke={MINT} />
        <Leaf x={440} y={700} r={-120} s={1.4} fill="#137a5c" stroke={MINT} />
        <circle cx="474" cy="258" r="46" fill={PINK} stroke={INK} strokeWidth="2.5" />

        <text x="72" y="204" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="22" fill={CREAM}>verde</text>
        <g stroke={CREAM} strokeWidth="2.5" strokeLinecap="round">
          <path d="M504 196h28M504 206h28" />
        </g>

        <text x="70" y="418" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="148" letterSpacing="-5" fill={CREAM}>Grow</text>
        <text x="74" y="478" fontFamily={D} fontStyle="italic" fontSize="52" letterSpacing="-1" fill={CREAM}>what’s next.</text>

        <rect x="78" y="516" width="170" height="48" rx="24" fill={INK} transform="translate(4 4)" />
        <rect x="78" y="516" width="170" height="48" rx="24" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
        <text x="118" y="546" fontFamily={B} fontWeight="700" fontSize="15" fill={INK}>Donate</text>
        <path d="M184 540h24M200 533l8 7-8 7" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="272" y="524" width="196" height="32" rx="16" fill={PINK} stroke={INK} strokeWidth="2" />
        <text x="370" y="545" textAnchor="middle" fontFamily={M} fontWeight="700" fontSize="11" letterSpacing="1.2" fill={INK}>1.2M TREES PLANTED</text>

        <text x="72" y="640" fontFamily={M} fontSize="10" letterSpacing="2" fill={CREAM} fillOpacity="0.8">PLANT · PROTECT · REPEAT</text>
      </g>

      <Sticker x={420} y={726} rot={-7} w={200} h={46} fill={PINK}>
        <text textAnchor="middle" y="5" fontFamily={M} fontWeight="700" fontSize="14" fill={INK}>Site of the Day</text>
      </Sticker>
    </Frame>
  );
}
