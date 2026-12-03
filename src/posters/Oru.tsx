import { useId } from 'react';
import { Frame, type PosterProps, INK, CREAM, RED, YELLOW, PINK, ORANGE, D, M } from './common';

const BODY = 'M-105 -155L105 -155L120 160Q121 175 106 175L-106 175Q-121 175 -120 160Z';

function Crimp({ line }: { line: string }) {
  return (
    <g stroke={line} strokeWidth="2" strokeLinecap="round">
      {Array.from({ length: 22 }, (_, i) => (
        <line key={i} x1={-98 + i * 9.4} x2={-98 + i * 9.4} y1="-151" y2="-129" />
      ))}
      <line x1="-108" x2="108" y1="-125" y2="-125" strokeWidth="2.5" />
    </g>
  );
}

export default function Oru({ viewBox }: PosterProps) {
  const id = useId().replace(/:/g, '');
  return (
    <Frame viewBox={viewBox} bg={ORANGE} label="Oru Coffee — packaging and identity">
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="1" y1="0" y2="0.2">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.28" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.72" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.26" />
        </linearGradient>
      </defs>
      {[130, 200, 270, 340].map((r) => (
        <circle key={r} cx="300" cy="420" r={r} fill="none" stroke={INK} strokeWidth="2.5" />
      ))}
      <circle cx="300" cy="420" r="205" fill={PINK} stroke={INK} strokeWidth="2.5" />
      <text x="40" y="74" fontFamily={M} fontSize="12" fontWeight="700" letterSpacing="2.4" fill={INK}>ORU — SLOW COFFEE</text>

      <g transform="translate(212 440) rotate(-11)">
        <path d={BODY} transform="translate(10 10)" fill={INK} />
        <path d={BODY} fill="#1c1a18" stroke={INK} strokeWidth="2.5" />
        <Crimp line="#4a4540" />
        <text y="-14" textAnchor="middle" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="64" fill={CREAM}>oru</text>
        <text y="22" textAnchor="middle" fontFamily={M} fontSize="9" fontWeight="700" letterSpacing="2" fill={ORANGE}>DARK ROAST</text>
        <path d={BODY} fill={`url(#${id}g)`} />
      </g>

      <g transform="translate(352 452) rotate(5)">
        <path d={BODY} transform="translate(12 12)" fill={INK} />
        <path d={BODY} fill={CREAM} stroke={INK} strokeWidth="2.5" />
        <Crimp line={INK} />
        <text y="-98" textAnchor="middle" fontFamily={M} fontSize="9" fontWeight="700" letterSpacing="1.8" fill={INK}>SLOW COFFEE COLLECTIVE</text>
        <text y="22" textAnchor="middle" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="128" letterSpacing="-4" fill={RED}>oru</text>
        <text y="62" textAnchor="middle" fontFamily={M} fontSize="10" fontWeight="700" letterSpacing="2" fill={INK}>ETHIOPIA · GUJI</text>
        <text y="84" textAnchor="middle" fontFamily={D} fontStyle="italic" fontSize="15" fill={INK}>Jasmine / Peach / Honey</text>
        <text x="-92" y="152" fontFamily={M} fontSize="9" fill={INK}>250 g · whole bean</text>
        <circle cx="70" cy="134" r="30" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
        <circle cx="70" cy="134" r="25" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="70" y="139" textAnchor="middle" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="14" fill={INK}>No. 07</text>
        <path d={BODY} fill={`url(#${id}g)`} />
      </g>

      <g transform="translate(118 664) rotate(-12)">
        <circle cx="5" cy="5" r="66" fill={INK} />
        <circle r="66" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
        <text y="-12" textAnchor="middle" fontFamily={M} fontSize="11" fontWeight="700" letterSpacing="2" fill={INK}>FAIRLY</text>
        <text y="3" textAnchor="middle" fontFamily={M} fontSize="11" fontWeight="700" letterSpacing="2" fill={INK}>TRADED</text>
        <text y="30" textAnchor="middle" fontFamily={D} fontStyle="italic" fontSize="28" fill={RED}>always</text>
      </g>
    </Frame>
  );
}
