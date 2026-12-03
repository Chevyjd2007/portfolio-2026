import { Frame, Sticker, type PosterProps, INK, CREAM, RED, YELLOW, D, M } from './common';

const wedges = Array.from({ length: 20 }, (_, i) => {
  const a0 = (i * 18 * Math.PI) / 180;
  const a1 = ((i * 18 + 9) * Math.PI) / 180;
  const R = 760;
  return `300,400 ${(300 + R * Math.cos(a0)).toFixed(1)},${(400 + R * Math.sin(a0)).toFixed(1)} ${(300 + R * Math.cos(a1)).toFixed(1)},${(400 + R * Math.sin(a1)).toFixed(1)}`;
});

const ring = (r: number, pct: number, color: string) => {
  const c = 2 * Math.PI * r;
  return (
    <g key={r} fill="none" strokeWidth="13" strokeLinecap="round" transform="translate(300 352) rotate(-90)">
      <circle r={r} stroke={CREAM} strokeOpacity="0.16" />
      <circle r={r} stroke={color} strokeDasharray={`${(c * pct).toFixed(1)} ${c.toFixed(1)}`} />
    </g>
  );
};

export default function Pulse({ viewBox }: PosterProps) {
  return (
    <Frame viewBox={viewBox} bg={RED} label="Pulse — a wearable health device">
      {wedges.map((p, i) => (
        <polygon key={i} points={p} fill="#fff" fillOpacity="0.2" />
      ))}
      <text x="300" y="560" textAnchor="middle" fontFamily={D} fontWeight="900" fontSize="500" letterSpacing="-20" fill={CREAM} fillOpacity="0.16">72</text>
      <text x="40" y="74" fontFamily={M} fontSize="12" fontWeight="700" letterSpacing="2.4" fill={INK}>PULSE — BIOMETRICS</text>

      <rect x="222" y="-40" width="156" height="880" fill={INK} />
      <path d="M240 -40V840M360 -40V840" stroke={CREAM} strokeOpacity="0.28" strokeWidth="2" strokeDasharray="8 7" />
      {[640, 676, 712, 748].map((y) => (
        <circle key={y} cx="300" cy={y} r="7" fill={RED} stroke={CREAM} strokeOpacity="0.4" strokeWidth="1.5" />
      ))}

      <rect x="164" y="244" width="290" height="340" rx="78" fill={INK} />
      <rect x="440" y="372" width="26" height="60" rx="9" fill={INK} stroke={CREAM} strokeWidth="3" />
      <rect x="152" y="232" width="290" height="340" rx="78" fill={CREAM} stroke={INK} strokeWidth="3" />
      <rect x="170" y="250" width="254" height="304" rx="62" fill={INK} />

      {ring(66, 0.78, RED)}
      {ring(50, 0.62, YELLOW)}
      {ring(34, 0.5, '#8c9bff')}
      <text x="300" y="473" textAnchor="middle" fontFamily={D} fontWeight="900" fontSize="44" letterSpacing="-1" fill={CREAM}>72</text>
      <text x="300" y="494" textAnchor="middle" fontFamily={M} fontWeight="700" fontSize="11" letterSpacing="2" fill={CREAM}>BPM · CALM</text>
      <path d="M200 524h42l8-14 10 28 12-38 10 30 8-6h36l8-10 8 10h56" fill="none" stroke={RED} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />

      <Sticker x={406} y={150} rot={8} w={206} h={46} fill={CREAM}>
        <text textAnchor="middle" y="5" fontFamily={M} fontWeight="700" fontSize="14" fill={INK}>Resting rate: 58</text>
      </Sticker>
    </Frame>
  );
}
