import { Frame, type PosterProps, INK, CREAM, RED, ORANGE, SKY, D, M } from './common';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function cap(px: number, py: number, dl: number, dr: number, d: number) {
  const lx = px - dl * d;
  const rx = px + dr * d;
  const y = py + d;
  return [
    [px, py],
    [rx, y],
    [lerp(rx, lx, 0.28), y - d * 0.35],
    [lerp(rx, lx, 0.5), y + d * 0.08],
    [lerp(rx, lx, 0.72), y - d * 0.3],
    [lx, y],
  ]
    .map((p) => p.join(','))
    .join(' ');
}

const BACK = 'M-20 560L110 380L190 470L300 340L420 480L500 400L620 530V820H-20Z';
const MID = 'M-20 650L140 440L240 560L350 420L470 580L600 470L620 480V820H-20Z';
const FRONT = 'M-20 716L100 668L190 704L290 655L400 712L500 676L620 720V820H-20Z';

export default function Northwind({ viewBox }: PosterProps) {
  const bird = (x: number, y: number, s: number) => (
    <path key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`} d="M0 0q9-10 18 0q9-10 18 0" fill="none" stroke={INK} strokeWidth={2.5 / s} strokeLinecap="round" />
  );
  return (
    <Frame viewBox={viewBox} bg={SKY} label="Northwind — an outdoor brand rebrand">
      <text x="40" y="66" fontFamily={M} fontSize="12" fontWeight="700" letterSpacing="2.4" fill={INK}>NORTHWIND OUTFITTERS</text>
      <text x="40" y="86" fontFamily={M} fontSize="12" letterSpacing="2.4" fill={INK}>EST. 1934</text>

      <g transform="translate(518 90)">
        <circle r="34" fill="none" stroke={INK} strokeWidth="2" />
        <circle r="26" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 3" />
        <path d="M0 -32L7 0L0 32L-7 0Z" fill={INK} />
        <path d="M-32 0L0 -7L32 0L0 7Z" fill={INK} />
        <path d="M0 -32L7 0L-7 0Z" fill={RED} />
        <circle r="3.5" fill={CREAM} stroke={INK} strokeWidth="1.5" />
      </g>

      <circle cx="404" cy="268" r="92" fill={ORANGE} stroke={INK} strokeWidth="2.5" />
      {bird(110, 190, 1)}
      {bird(170, 150, 0.7)}
      {bird(84, 138, 0.55)}

      <path d={BACK} fill="#a8bdff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points={cap(110, 380, 0.61, 0.89, 52)} fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points={cap(300, 340, 0.85, 0.86, 58)} fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points={cap(500, 400, 1, 0.83, 44)} fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      <path d={MID} fill="#5c73ff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points={cap(140, 440, 0.7, 0.83, 56)} fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points={cap(350, 420, 0.79, 0.75, 58)} fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      <path d={FRONT} fill={INK} />
      <text x="300" y="768" textAnchor="middle" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="104" letterSpacing="-3" fill={CREAM}>northwind</text>
    </Frame>
  );
}
