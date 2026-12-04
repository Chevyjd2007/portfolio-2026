export interface Role {
  company: string;
  role: string;
  team?: string;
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
    company: "Carter's",
    team: 'Child of Mine',
    role: 'Associate Designer',
    type: 'Full-time',
    location: 'Atlanta, GA',
    start: '2024-04',
    end: null,
    summary:
      "Independently concept and design programs for Carter's Child of Mine across sleepwear, toddler, baby and event categories.",
    highlights: [
      'Develop high-level color stories, collection and event moodboards, and concepts for new Walmart floorpad silos, fabrics and rack configurations',
      'Own presentations from sketch reviews through final samples, and manage and facilitate design calendar milestones',
      'Implement new organizational systems and rework existing processes',
      'Train the design team on Miro; serve as Miro administrator and a Raspberry AI pilot team member',
      'Collaborate with PDC, print, graphic and production arts, merchandising, and color teams',
    ],
    tags: ['Sleepwear', 'Toddler', 'Baby', 'Color stories', 'Miro', 'Raspberry AI'],
    c: 'var(--red)',
    t: 'var(--fixed-cream)',
  },
  {
    company: "Carter's",
    team: 'Baby Sleepwear',
    role: 'Associate Designer',
    type: 'Full-time',
    location: 'Atlanta, GA',
    start: '2022-05',
    end: '2024-04',
    summary:
      "Independently designed boys' and event sleepwear, creating more than 100 designs per season while supporting girls' and baby categories as needed.",
    highlights: [
      'Created trend and moodboards for new sleepwear collections',
      'Maintained linesheets and product details in Adobe Illustrator',
      'Owned presentations from sketch reviews through final samples and met design calendar deadlines',
      'Trained interns and new hires and facilitated Miro adoption across design',
      'Collaborated with PDC, print, graphic and production arts, merchandising, and color teams',
      'Represented the team at college recruitment events and interviewed prospective interns and hires',
    ],
    tags: ['Sleepwear', "Boys' apparel", 'Events', 'Trend research', 'Adobe Illustrator', 'Miro'],
    c: 'var(--blue)',
    t: 'var(--fixed-cream)',
  },
  {
    company: "Carter's",
    team: 'Sleep',
    role: 'Assistant Designer',
    type: 'Full-time',
    location: 'Atlanta, GA',
    start: '2021-08',
    end: '2022-04',
    summary:
      "Designed one-piece sleepwear before expanding to boys' sleepwear and event styles, supporting product development from concept through samples.",
    highlights: [
      "Expanded from one-piece sleepwear to designing all boys' sleepwear and event styles",
      'Managed linesheets, assigned component numbers, and created the silo library',
      'Created technical sketches and design-card callouts; prepared and requested design and prototype samples',
      'Presented new designs and research to senior leaders',
    ],
    tags: ['Sleepwear', "Boys' apparel", 'Events', 'Technical sketching', 'Line sheets', 'Sampling'],
    c: 'var(--yellow)',
    t: 'var(--fixed-cream)',
  },
  {
    company: "Carter's",
    team: 'Baby',
    role: 'Design Intern',
    type: 'Internship',
    location: 'Atlanta, GA',
    start: '2020-01',
    end: '2020-03',
    summary:
      'Supported babywear design development by refining Illustrator sketches and preparing style and technical-pack assets.',
    highlights: [
      'Edited sketches in Illustrator, updating prints, colors, style lines and silhouettes',
      'Made small print edits and assigned style numbers to new additions',
      'Created tech-pack callout sheets and uploaded images',
    ],
    tags: ['Babywear', 'Adobe Illustrator', 'Print edits', 'Tech packs', 'Style numbers'],
    c: 'var(--pink)',
    t: 'var(--fixed-ink)',
  },
  {
    company: 'White House Black Market',
    team: 'Woven Tops',
    role: 'Design Intern',
    type: 'Internship',
    location: 'Fort Myers, FL',
    start: '2018-08',
    end: '2018-12',
    summary:
      'Contributed to seasonal woven-top design and development through design assets, embellishment layouts and vendor coordination.',
    highlights: [
      'Created tech packs, board pages, CAD dolls, callout pages and design cards for upcoming seasons',
      'Designed styles and embellishment layouts, selecting colors and components',
      'Communicated with vendors and internal cross-functional teams',
      'Created and maintained organizational charts',
    ],
    tags: ['Woven tops', 'Tech packs', 'CAD dolls', 'Embellishment', 'Vendor communication'],
    c: 'var(--green)',
    t: 'var(--fixed-cream)',
  },
  {
    company: 'White House Black Market',
    team: 'Total Tops',
    role: 'Design Intern',
    type: 'Internship',
    location: 'Fort Myers, FL',
    start: '2018-01',
    end: '2018-05',
    summary:
      'Supported total-tops seasonal design and development with technical documentation, design boards and vendor communication.',
    highlights: [
      'Created tech packs, board pages, CAD dolls, callout pages and design cards for upcoming seasons',
      'Designed styles and embellishment layouts, selecting colors and components',
      'Communicated with vendors and internal cross-functional teams',
      'Created and maintained organizational charts',
    ],
    tags: ['Total tops', 'Tech packs', 'CAD dolls', 'Embellishment', 'Vendor communication'],
    c: 'var(--red)',
    t: 'var(--fixed-cream)',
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
