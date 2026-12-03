export interface Project {
  n: string;
  slug: string;
  title: string;
  kind: string;
  year: string;
  line: string;
  bg: string;
  fg: string;
  client: string;
  role: string;
  timeline: string;
  team: string;
  results: { v: string; l: string }[];
  tags: string[];
  challenge: string;
  approach: string;
  outcome: string;
}

export const PROJECTS: Project[] = [
  {
    n: '01',
    slug: 'lumen',
    title: 'Lumen',
    kind: 'Product design',
    year: '2025',
    line: 'A calmer way to bank.',
    bg: '#3347ff',
    fg: '#f4eee2',
    client: 'Lumen Bank',
    role: 'Lead product designer',
    timeline: '9 months',
    team: 'Team of 14',
    results: [
      { v: '+38%', l: 'weekly active users' },
      { v: '4.8', l: 'App Store rating' },
      { v: '−52%', l: 'support tickets' },
    ],
    tags: ['iOS & Android', 'Research', 'Design system'],
    challenge:
      'Lumen’s app felt like a spreadsheet with a logo. People opened it to check a balance and left anxious, and support was drowning in “where did my money go?” tickets.',
    approach:
      'We interviewed forty customers, then rebuilt the home screen around one question: am I on track? Plain-language goals, a calm palette and a spending view you can read in two seconds, all built on a shared component library so fourteen people could ship in weeks, not quarters.',
    outcome:
      'Weekly active users rose 38%, support tickets fell by half and the app climbed to 4.8 stars. The “Goal reached!” moment became the screen people screenshot for their friends.',
  },
  {
    n: '02',
    slug: 'oru-coffee',
    title: 'Oru Coffee',
    kind: 'Brand & packaging',
    year: '2025',
    line: 'Slow coffee, loud identity.',
    bg: '#ff7a2f',
    fg: '#141210',
    client: 'Oru Coffee Collective',
    role: 'Brand & packaging lead',
    timeline: '12 weeks',
    team: 'With 2 illustrators',
    results: [
      { v: '12', l: 'retail partners won' },
      { v: '3x', l: 'social following' },
      { v: 'Gold', l: 'Dieline Awards' },
    ],
    tags: ['Identity', 'Packaging', 'Motion'],
    challenge:
      'Oru roasted excellent beans and sold them in a bag nobody could spot on a shelf. It needed to be seen from across a café and still feel like a small, slow, human operation.',
    approach:
      'We drew a loud lowercase wordmark, colour-coded every origin and designed the bag like a poster: crimped top, huge italic type, one line of tasting notes. Two illustrators and I then built a motion kit so the social feed felt like the packaging.',
    outcome:
      'Twelve retail partners signed on, the social following tripled and the bag took Gold at the Dieline Awards. Baristas now ask for it by colour.',
  },
  {
    n: '03',
    slug: 'atlas-os',
    title: 'Atlas OS',
    kind: 'Design system',
    year: '2024',
    line: 'One system. Forty teams.',
    bg: '#141210',
    fg: '#f4eee2',
    client: 'Atlas Group',
    role: 'Design systems lead',
    timeline: '14 months',
    team: 'Team of 9',
    results: [
      { v: '480+', l: 'components shipped' },
      { v: '−60%', l: 'design-to-dev time' },
      { v: 'AAA', l: 'contrast everywhere' },
    ],
    tags: ['Tokens', 'Figma', 'Accessibility'],
    challenge:
      'Forty product teams, nine button styles and no shared language between design and engineering. Every new feature started with a debate about padding.',
    approach:
      'We began with tokens (colour, type, space, radius), then built each component in Figma and in code at the same time, with accessibility designed in rather than audited later. A team of nine ran weekly office hours until using the system became the easy option.',
    outcome:
      'More than 480 components shipped, design-to-dev time dropped by 60% and every colour pair now clears AAA contrast. The padding debates mostly stopped.',
  },
  {
    n: '04',
    slug: 'verde',
    title: 'Verde',
    kind: 'Web & art direction',
    year: '2024',
    line: 'A climate story you can scroll.',
    bg: '#ffd43b',
    fg: '#141210',
    client: 'Verde Earth Trust',
    role: 'Art director',
    timeline: '10 weeks',
    team: 'With 3 developers',
    results: [
      { v: '1.2M', l: 'campaign visits' },
      { v: '+210%', l: 'donations' },
      { v: 'SOTD', l: 'Awwwards' },
    ],
    tags: ['Web', 'Illustration', 'Interaction'],
    challenge:
      'Verde Earth Trust had a hard story (forests, tipping points, numbers nobody can feel) and a donation page that read like a tax form.',
    approach:
      'We turned the campaign into one long scroll: a giant “Grow” headline, hand-cut leaves that follow the cursor and a donate button that never leaves the thumb’s reach. Three developers and I kept the whole thing fast enough to load on a patchy train connection.',
    outcome:
      'The campaign drew 1.2 million visits, donations rose 210% and the site was named Site of the Day at Awwwards.',
  },
  {
    n: '05',
    slug: 'pulse',
    title: 'Pulse',
    kind: 'Wearables',
    year: '2023',
    line: 'Biometrics, in plain language.',
    bg: '#ff4b2b',
    fg: '#141210',
    client: 'Pulse Health',
    role: 'Senior product designer',
    timeline: '8 months',
    team: 'Team of 11',
    results: [
      { v: '91%', l: '30-day retention' },
      { v: '#1', l: 'Health & Fitness' },
      { v: '2', l: 'patents filed' },
    ],
    tags: ['Wearables', 'Data viz', 'Mobile'],
    challenge:
      'The watch collected a thousand data points and explained none of them. People saw “HRV 41 ms” on their wrist and shrugged.',
    approach:
      'We translated every metric into plain words (“Calm”, “Resting rate: 58”) and designed three rings that each answer one question. Prototype after prototype on real wrists, in real gyms, cut the screen down to what you can read mid-stride.',
    outcome:
      '91% of people were still wearing it after thirty days, Pulse reached #1 in Health & Fitness and two patents were filed on the glance interface.',
  },
  {
    n: '06',
    slug: 'northwind',
    title: 'Northwind',
    kind: 'Rebrand',
    year: '2023',
    line: 'Ninety years young.',
    bg: '#cfe0ff',
    fg: '#141210',
    client: 'Northwind Outfitters',
    role: 'Brand designer',
    timeline: '6 months',
    team: 'With a type foundry',
    results: [
      { v: '+27%', l: 'online sales' },
      { v: '140', l: 'stores updated' },
      { v: '1', l: 'custom typeface' },
    ],
    tags: ['Rebrand', 'Typography', 'Photography'],
    challenge:
      'Northwind turned ninety with a logo that looked its age and stores that looked like four different companies.',
    approach:
      'We kept the heritage, the mountain and the compass, and redrew it with confidence. A custom typeface made with a foundry, a warmer palette and a set of photography rules gave 140 stores one voice.',
    outcome:
      'Online sales grew 27%, every store was updated within the six months and the new typeface now does the work of three.',
  },
];
