type Dir = 'down' | 'right' | 'up' | 'ne' | 'se' | 'left';

const ROT: Record<Dir, number> = { right: 0, se: 45, down: 90, left: 180, up: -90, ne: -45 };

export default function Arrow({ dir = 'right', className = '' }: { dir?: Dir; className?: string }) {
  return (
    <svg
      className={`arrow ${className}`}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: `rotate(${ROT[dir]}deg)` }}
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
