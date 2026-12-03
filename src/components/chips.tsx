const INK = 'var(--fixed-ink)';

function star(n: number, ro: number, ri: number, c = 50) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n - Math.PI / 2;
    const r = i % 2 ? ri : ro;
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

export type ChipKind = 'burst' | 'half' | 'flower';

export default function Chip({ kind }: { kind: ChipKind }) {
  return (
    <svg className="chip__svg" viewBox="0 0 100 100" aria-hidden="true">
      {kind === 'burst' && (
        <polygon points={star(12, 47, 33)} fill="var(--yellow)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      )}
      {kind === 'half' && (
        <>
          <path d="M4 72A46 46 0 0 1 96 72Z" fill="var(--blue)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          {[32, 20].map((r) => (
            <path key={r} d={`M${50 - r} 72A${r} ${r} 0 0 1 ${50 + r} 72`} fill="none" stroke="var(--fixed-cream)" strokeWidth="4" />
          ))}
        </>
      )}
      {kind === 'flower' && (
        <>
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse key={i} cx="50" cy="27" rx="15" ry="22" transform={`rotate(${i * 60} 50 50)`} fill="var(--pink)" stroke={INK} strokeWidth="4" />
          ))}
          <circle cx="50" cy="50" r="12" fill="var(--yellow)" stroke={INK} strokeWidth="4" />
        </>
      )}
    </svg>
  );
}
