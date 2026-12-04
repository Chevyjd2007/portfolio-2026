const INK = 'var(--fixed-ink)';
const CREAM = 'var(--fixed-cream)';

function star(n: number, ro: number, ri: number, c = 60) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n - Math.PI / 2;
    const r = i % 2 ? ri : ro;
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

const BURST = star(14, 58, 44);

export function Dress() {
  const DRESS = 'M40 58L60 80L80 58L86 98L110 150Q60 164 10 150L34 98Z';
  return (
    <svg viewBox="0 0 120 170" aria-hidden="true">
      <g data-anim="swing">
        <path d="M60 28V21A7 7 0 1 1 67 14" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 28L9 62Q7 65 11 65H109Q113 65 111 62Z" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d={DRESS} transform="translate(4 5)" fill={INK} />
        <path d={DRESS} fill="var(--red)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M34.5 94L85.5 94L87 103L33 103Z" fill="var(--yellow)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {[
          [26, 132],
          [48, 142],
          [72, 130],
          [94, 142],
          [60, 118],
          [38, 116],
          [84, 118],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={CREAM} />
        ))}
      </g>
    </svg>
  );
}

export function Needle() {
  const BODY = 'M6 76L136 55Q184 49 186 71Q186 93 136 87Z';
  const THREAD = 'M164 71C198 70 206 36 182 30C158 24 150 52 176 56C202 60 208 102 166 112C128 121 110 98 78 108C54 116 36 106 16 116';
  return (
    <svg viewBox="-6 6 214 124" aria-hidden="true">
      <g transform="rotate(-24 100 70)">
        <path d={BODY} transform="translate(4 5)" fill={INK} />
        <path d={BODY} fill="var(--yellow)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M40 72L128 62" fill="none" stroke="#fff6d0" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="164" cy="71" rx="10" ry="4.6" fill="var(--paper)" stroke={INK} strokeWidth="2.2" />
        <path d={THREAD} fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d={THREAD} fill="none" stroke="var(--red)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function Flower() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <g data-anim="spin-slow">
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={i} cx="60" cy="31" rx="14" ry="27" transform={`rotate(${i * 45} 60 60)`} fill="var(--yellow)" stroke={INK} strokeWidth="2.5" />
        ))}
        <circle cx="60" cy="60" r="16" fill="var(--red)" stroke={INK} strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function Scissors() {
  // Two crossing blades pivoting at (70,72); one red ring handle, one blue.
  const poly = (pts: number[][]) => pts.map((p) => p.join(',')).join(' ');
  const blade = (s: 1 | -1) => {
    const tip = [70 + s * 26, 6];
    const piv = [70, 72];
    const end = [70 - s * 17, 108];
    const nx = (a: number[], b: number[], w: number) => {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const l = Math.hypot(dx, dy);
      return [(-dy / l) * w, (dx / l) * w];
    };
    const n1 = nx(tip, piv, 7);
    const n2 = nx(piv, end, 5);
    return poly([
      tip,
      [piv[0] + n1[0], piv[1] + n1[1]],
      [end[0] + n2[0], end[1] + n2[1]],
      [end[0] - n2[0], end[1] - n2[1]],
      [piv[0] - n1[0], piv[1] - n1[1]],
    ]);
  };
  const half = (s: 1 | -1, ring: string, anim: string) => (
    <g data-anim={anim}>
      <polygon points={blade(s)} fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx={70 - s * 26} cy="122" r="17" fill={ring} stroke={INK} strokeWidth="2.6" />
      <circle cx={70 - s * 26} cy="122" r="7.5" fill="var(--paper)" stroke={INK} strokeWidth="2.2" />
    </g>
  );
  return (
    <svg viewBox="0 0 140 146" aria-hidden="true">
      <g transform="translate(5 5)" opacity="1" fill={INK}>
        <polygon points={blade(1)} />
        <polygon points={blade(-1)} />
        <circle cx="44" cy="122" r="17" />
        <circle cx="96" cy="122" r="17" />
      </g>
      {half(1, 'var(--red)', 'snip-a')}
      {half(-1, 'var(--blue)', 'snip-b')}
      <circle cx="70" cy="72" r="5.5" fill={INK} />
      <circle cx="70" cy="72" r="1.8" fill={CREAM} />
    </svg>
  );
}

export function HalfDisc() {
  return (
    <svg viewBox="0 0 150 84" aria-hidden="true">
      <path d="M12 78A62 62 0 0 1 136 78Z" fill={INK} />
      <path d="M8 74A62 62 0 0 1 132 74Z" fill="var(--blue)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {[46, 32, 18].map((r) => (
        <path key={r} d={`M${70 - r} 74A${r} ${r} 0 0 1 ${70 + r} 74`} fill="none" stroke={INK} strokeWidth="3" />
      ))}
    </svg>
  );
}

export function Pill() {
  return <span className="pill-sticker">Design + Product</span>;
}

export function Squiggle() {
  return (
    <svg viewBox="0 0 170 44" aria-hidden="true">
      <path d="M6 22q16-26 32 0t32 0 32 0 32 0 26 0" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Asterisk() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {[0, 60, 120].map((r) => (
        <line key={r} x1="50" y1="8" x2="50" y2="92" stroke={INK} strokeWidth="13" strokeLinecap="round" transform={`rotate(${r} 50 50)`} />
      ))}
    </svg>
  );
}
