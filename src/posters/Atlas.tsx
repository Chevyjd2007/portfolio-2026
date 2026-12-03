import { useId } from 'react';
import { Frame, type PosterProps, INK, CREAM, RED, BLUE, YELLOW, PINK, D, B, M } from './common';

export default function Atlas({ viewBox }: PosterProps) {
  const id = useId().replace(/:/g, '');
  const sw = [
    { c: RED, h: '#FF4B2B' },
    { c: BLUE, h: '#3347FF' },
    { c: YELLOW, h: '#FFD43B' },
    { c: PINK, h: '#FFA9CC' },
    { c: CREAM, h: '#F4EEE2' },
  ];
  return (
    <Frame viewBox={viewBox} bg={INK} label="Atlas OS — a design system">
      <defs>
        <pattern id={`${id}p`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke={CREAM} strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="-200" y="-200" width="1000" height="1200" fill={`url(#${id}p)`} />

      <text x="36" y="56" fontFamily={M} fontSize="11" fontWeight="700" letterSpacing="2.2" fill={CREAM}>ATLAS — DESIGN SYSTEM</text>
      <text x="564" y="56" textAnchor="end" fontFamily={M} fontSize="11" letterSpacing="1.5" fill={CREAM} fillOpacity="0.7">v4.2.0</text>
      <line x1="36" x2="564" y1="72" y2="72" stroke={CREAM} strokeOpacity="0.3" />

      {sw.map((s, i) => (
        <g key={s.h} transform={`translate(${72 + i * 114} 122)`}>
          <circle r="27" fill={s.c} stroke={CREAM} strokeOpacity="0.5" strokeWidth="1.5" />
          <text y="52" textAnchor="middle" fontFamily={M} fontSize="9" letterSpacing="1" fill={CREAM} fillOpacity="0.75">{s.h}</text>
        </g>
      ))}

      {[
        { y: 223, t: 'CAP' },
        { y: 272, t: 'X-HT' },
        { y: 400, t: 'BASE' },
      ].map((g) => (
        <g key={g.t}>
          <line x1="30" x2="570" y1={g.y} y2={g.y} stroke={RED} strokeWidth="1.8" strokeDasharray="7 6" />
          <text x="564" y={g.y - 6} textAnchor="end" fontFamily={M} fontSize="9" fontWeight="700" letterSpacing="1.5" fill={RED}>{g.t}</text>
        </g>
      ))}
      <text x="54" y="400" fontFamily={D} fontStyle="italic" fontWeight="900" fontSize="236" letterSpacing="-8" fill={CREAM}>Aa</text>

      <rect x="28" y="440" width="544" height="332" rx="20" fill={CREAM} />
      <g>
        <rect x="52" y="466" width="140" height="46" rx="23" fill={INK} />
        <text x="122" y="494" textAnchor="middle" fontFamily={B} fontWeight="700" fontSize="14" fill={CREAM}>Primary</text>
        <rect x="206" y="467" width="140" height="44" rx="22" fill="none" stroke={INK} strokeWidth="2" />
        <text x="276" y="494" textAnchor="middle" fontFamily={B} fontWeight="700" fontSize="14" fill={INK}>Secondary</text>
        <rect x="360" y="466" width="164" height="46" rx="23" fill={RED} stroke={INK} strokeWidth="2" />
        <text x="420" y="494" textAnchor="middle" fontFamily={B} fontWeight="700" fontSize="14" fill={INK}>Continue</text>
        <path d="M468 489h18M480 483l6 6-6 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        <g stroke={RED} strokeWidth="1.6" fill="none">
          <path d="M52 530H192M52 524V536M192 524V536" />
        </g>
        <text x="122" y="552" textAnchor="middle" fontFamily={M} fontSize="9" fontWeight="700" letterSpacing="0.8" fill={RED}>140 × 46 · r23</text>

        <rect x="52" y="576" width="54" height="30" rx="15" fill={INK} />
        <circle cx="91" cy="591" r="11" fill={CREAM} />
        <rect x="118" y="577" width="52" height="28" rx="14" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="132" cy="591" r="10" fill={INK} />

        <rect x="200" y="574" width="250" height="36" rx="18" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="222" cy="591" r="6" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M227 596l6 6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <text x="244" y="596" fontFamily={B} fontSize="13" fill={INK}>spacing-4</text>
        <rect x="318" y="582" width="2" height="18" fill={BLUE} />

        <text x="52" y="650" fontFamily={M} fontSize="8.5" fontWeight="700" letterSpacing="1.5" fill={INK} fillOpacity="0.6">RADIUS</text>
        {[0, 6, 14, 18].map((r, i) => (
          <rect key={r} x={52 + i * 46} y="660" width="36" height="36" rx={r} fill="none" stroke={INK} strokeWidth="2" />
        ))}
        <text x="270" y="650" fontFamily={M} fontSize="8.5" fontWeight="700" letterSpacing="1.5" fill={INK} fillOpacity="0.6">SPACING</text>
        {[4, 8, 16, 32].map((w, i) => (
          <rect key={w} x={[270, 282, 300, 326][i]} y="672" width={w} height="14" fill={BLUE} />
        ))}
        <circle cx="520" cy="680" r="26" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
        <path d="M507 680l9 9 16-18" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="52" y="744" fontFamily={M} fontSize="9" letterSpacing="1.5" fill={INK} fillOpacity="0.55">COMPONENTS / 480+ · AAA CONTRAST</text>
      </g>
    </Frame>
  );
}
