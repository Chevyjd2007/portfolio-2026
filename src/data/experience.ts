export interface Role {
  company: string;
  role: string;
  type: string;
  location: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null for a current role */
  end: string | null;
  summary: string;
  highlights: string[];
  tags: string[];
  c: string;
  t: string;
}

// Dates, types and locations below are placeholders: edit them freely.
export const ROLES: Role[] = [
  {
    company: 'Carters',
    role: 'Associate Designer',
    type: 'Full-time',
    location: 'New York, NY',
    start: '2024-06',
    end: null,
    summary:
      'Concept and design for seasonal womenswear collections, from moodboards and initial sketches through fittings and final samples.',
    highlights: [
      'Took seasonal concepts from moodboard to approved sample',
      'Ran fittings and wrote tech packs for the factory',
      'Presented line edits to the design and merchandising teams',
    ],
    tags: ['Womenswear', 'Sketching', 'Fittings', 'Tech packs'],
    c: 'var(--red)',
    t: 'var(--fixed-ink)',
  },
  {
    company: 'TJMaxx',
    role: 'Design Intern',
    type: 'Internship',
    location: 'Boston, MA',
    start: '2023-06',
    end: '2023-08',
    summary:
      'Original prints and fabric stories developed to bring a collection together, with colorways and repeats prepared for production.',
    highlights: [
      'Created original prints and fabric stories for a collection',
      'Built colorways and repeat patterns ready for production',
      'Researched fabrics and trends alongside the design team',
    ],
    tags: ['Print design', 'Color', 'Fabric research', 'Repeat patterns'],
    c: 'var(--blue)',
    t: 'var(--fixed-cream)',
  },
  {
    company: 'Cinematique',
    role: 'Costume Designer',
    type: 'Freelance',
    location: 'Los Angeles, CA',
    start: '2022-09',
    end: '2023-01',
    summary:
      'Character-led costume concepts for a short film, including research, wardrobe sketches, sourcing and on-set adjustments.',
    highlights: [
      'Designed costumes for every principal character',
      'Sourced, altered and styled pieces on a tight budget',
      'Handled on-set adjustments and continuity',
    ],
    tags: ['Research', 'Character', 'Wardrobe', 'Production'],
    c: 'var(--yellow)',
    t: 'var(--fixed-ink)',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
};

export function monthsBetween(start: string, end: string | null) {
  const s = parse(start);
  const e = end ? parse(end) : { y: new Date().getFullYear(), m: new Date().getMonth() + 1 };
  return Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1);
}

export function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
  return parts.join(' ');
}

export function formatYears(start: string, end: string | null) {
  const s = parse(start).y;
  if (!end) return `${s} — Now`;
  const e = parse(end).y;
  return s === e ? `${s}` : `${s} — ${e}`;
}

export function formatRange(start: string, end: string | null) {
  const s = parse(start);
  const from = `${MONTHS[s.m - 1]} ${s.y}`;
  if (!end) return `${from} — Present`;
  const e = parse(end);
  return `${from} — ${MONTHS[e.m - 1]} ${e.y}`;
}
