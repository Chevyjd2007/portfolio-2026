import { Frame, Sticker, type PosterProps, INK, CREAM, RED, BLUE, YELLOW, PINK, D, B, M } from './common';

export default function Lumen({ viewBox }: PosterProps) {
  return (
    <Frame viewBox={viewBox} bg={BLUE} label="Lumen — a fintech banking app">
      {[120, 200, 280, 360, 440].map((r) => (
        <circle key={r} cx="300" cy="430" r={r} fill="none" stroke={CREAM} strokeOpacity="0.14" strokeWidth="2" />
      ))}
      <circle cx="490" cy="155" r="60" fill={INK} transform="translate(6 6)" />
      <circle cx="490" cy="155" r="60" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
      <text x="40" y="74" fontFamily={M} fontSize="12" fontWeight="700" letterSpacing="2.4" fill={CREAM}>LUMEN — BANK</text>

      <g transform="translate(300 425) rotate(-5)">
        <rect x="-136" y="-271" width="300" height="570" rx="46" fill={INK} />
        <rect x="-150" y="-285" width="300" height="570" rx="46" fill={INK} stroke={INK} strokeWidth="2.5" />
        <rect x="-140" y="-275" width="280" height="550" rx="37" fill={CREAM} />
        <rect x="-40" y="-266" width="80" height="22" rx="11" fill={INK} />

        <text x="-118" y="-212" fontFamily={M} fontSize="10" fontWeight="700" letterSpacing="2" fill="#6d665b">GOOD EVENING</text>
        <text x="-118" y="-184" fontFamily={D} fontWeight="800" fontSize="26" letterSpacing="-0.5" fill={INK}>Sam, you’re</text>
        <text x="-118" y="-156" fontFamily={D} fontStyle="italic" fontSize="26" fill={RED}>on track.</text>

        <rect x="-118" y="-128" width="236" height="96" rx="20" fill={RED} stroke={INK} strokeWidth="2.5" />
        <text x="-100" y="-102" fontFamily={M} fontSize="9" fontWeight="700" letterSpacing="1.6" fill={CREAM}>BALANCE</text>
        <text x="-100" y="-62" fontFamily={D} fontWeight="900" fontSize="36" letterSpacing="-1" fill={CREAM}>$12,480</text>
        <text x="-100" y="-44" fontFamily={M} fontSize="10" fill={CREAM}>+$1,240 this month</text>

        <g transform="translate(-72 44) rotate(-90)" fill="none" strokeWidth="16">
          <circle r="34" stroke={BLUE} strokeDasharray="107 214" />
          <circle r="34" stroke={RED} strokeDasharray="64 214" strokeDashoffset="-107" />
          <circle r="34" stroke={YELLOW} strokeDasharray="43 214" strokeDashoffset="-171" />
        </g>
        <circle cx="-72" cy="44" r="43" fill="none" stroke={INK} strokeWidth="2" />
        <circle cx="-72" cy="44" r="26" fill="none" stroke={INK} strokeWidth="2" />
        <text x="-14" y="22" fontFamily={M} fontSize="9" fontWeight="700" letterSpacing="1.4" fill="#6d665b">SPENDING</text>
        <text x="-14" y="52" fontFamily={D} fontWeight="900" fontSize="26" letterSpacing="-0.5" fill={INK}>$2,310</text>
        <text x="-14" y="72" fontFamily={M} fontSize="9" fill="#0f5c48">−12% vs May</text>

        {[
          { y: 122, c: YELLOW, n: 'Fresh Market', s: 'Groceries', a: '−$48.20' },
          { y: 170, c: PINK, n: 'Oru Coffee', s: 'Coffee', a: '−$6.50' },
        ].map((r) => (
          <g key={r.n}>
            <circle cx="-100" cy={r.y} r="15" fill={r.c} stroke={INK} strokeWidth="2" />
            <text x="-76" y={r.y - 3} fontFamily={B} fontWeight="700" fontSize="12" fill={INK}>{r.n}</text>
            <text x="-76" y={r.y + 11} fontFamily={M} fontSize="8.5" fill="#6d665b">{r.s}</text>
            <text x="116" y={r.y + 4} textAnchor="end" fontFamily={B} fontWeight="700" fontSize="12" fill={INK}>{r.a}</text>
            <line x1="-118" x2="118" y1={r.y + 26} y2={r.y + 26} stroke={INK} strokeOpacity="0.12" />
          </g>
        ))}

        <rect x="-122" y="212" width="244" height="44" rx="22" fill={INK} />
        {[-78, -26, 26, 78].map((x, i) => (
          <circle key={x} cx={x} cy="234" r={i === 0 ? 8 : 6} fill={i === 0 ? YELLOW : CREAM} fillOpacity={i === 0 ? 1 : 0.6} />
        ))}
      </g>

      <Sticker x={138} y={706} rot={8} w={188} h={46} fill={PINK}>
        <text textAnchor="middle" y="5" fontFamily={M} fontWeight="700" fontSize="15" fill={INK}>Goal reached!</text>
      </Sticker>
    </Frame>
  );
}
