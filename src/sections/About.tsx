import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, Draggable } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { registerAmbient } from '../lib/perf';
import Headline from '../components/Headline';
import Reveal from '../components/Reveal';
import { TILES } from '../components/tiles';

const EXPERIENCE = [
  ['2023 — now', 'Independent designer & art director', 'Lisbon'],
  ['2020 — 2023', 'Senior product designer', 'Spotlight Labs'],
  ['2017 — 2020', 'Brand designer', 'Studio Fjord'],
  ['2015 — 2017', 'Junior designer', 'Pixel & Pine'],
];

const RECOGNITION = [
  ['2025', 'Awwwards — Site of the Day', 'Verde'],
  ['2025', 'Dieline Awards — Gold', 'Oru Coffee'],
  ['2024', 'Type Directors Club — Certificate', 'Folio Grotesk'],
  ['2024', 'Red Dot — Brands & Communication', 'Northwind'],
  ['2023', 'Webby Awards — Honoree', 'Pulse'],
];

const POLAROIDS = [
  { cls: 'a', tile: 2, cap: 'Lisbon, Aug ’25' },
  { cls: 'b', tile: 4, cap: 'Studio, mid-crunch' },
  { cls: 'c', tile: 5, cap: 'Espresso no. 4' },
];

const BURST = Array.from({ length: 28 }, (_, i) => {
  const a = (i * Math.PI) / 14 - Math.PI / 2;
  const r = i % 2 ? 40 : 49;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

function CV({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="cv">
      <p className="label cv__t">{title}</p>
      <ul>
        {rows.map(([when, what, where]) => (
          <li key={when + what} className="cv__row">
            <span className="label">{when}</span>
            <span className="cv__what">{what}</span>
            <span className="cv__where">{where}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const root = useRef<HTMLElement>(null);
  const reduced = reducedMotion();

  useGSAP(
    () => {
      const collage = root.current!.querySelector<HTMLElement>('.collage')!;
      const items = gsap.utils.toArray<HTMLElement>('.collage__item', collage);

      if (!reduced) {
        gsap.from(items, {
          y: 90,
          opacity: 0,
          scale: 0.85,
          rotate: () => gsap.utils.random(-14, 14),
          duration: 1,
          ease: 'back.out(1.5)',
          stagger: 0.12,
          scrollTrigger: { trigger: collage, start: 'top 80%', once: true },
        });
        const spin = registerAmbient(gsap.to('.collage__spin', { rotate: 360, duration: 26, ease: 'none', repeat: -1, transformOrigin: '50% 50%' }));
        ScrollTrigger.create({
          trigger: collage,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (s) => spin.paused(!s.isActive),
        });
      }

      const noNative = (e: Event) => e.preventDefault();
      items.forEach((i) => {
        i.addEventListener('mousedown', noNative);
        i.addEventListener('dragstart', noNative);
      });
      let z = 10;
      Draggable.create(items, {
        type: 'x,y',
        bounds: collage,
        inertia: !reduced,
        zIndexBoost: false,
        onPress() {
          (this.target as HTMLElement).style.zIndex = String(++z);
          gsap.to(this.target, { scale: 1.04, duration: 0.25, ease: 'power3.out' });
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.6)' });
        },
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="about" data-tone="paper">
      <Reveal as="p" className="label">(03) — About</Reveal>

      <div className="about__grid">
        <div className="collage" aria-hidden="true">
          {POLAROIDS.map((p) => {
            const T = TILES[p.tile];
            return (
              <div key={p.cls} className={`collage__item polaroid polaroid--${p.cls}`} data-cursor="Drag">
                <span className="polaroid__tape" />
                <span className="polaroid__photo">
                  <T />
                </span>
                <span className="polaroid__cap">{p.cap}</span>
              </div>
            );
          })}
          <div className="collage__item sticky" data-cursor="Drag">
            <p>
              <em>Psst —</em> you can drag everything here.
            </p>
          </div>
          <div className="collage__item burst" data-cursor="Drag">
            <svg className="collage__spin" viewBox="0 0 100 100">
              <polygon points={BURST} fill="var(--green)" stroke="var(--fixed-ink)" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <span className="burst__t">
              <b>9 YRS</b>
              <i>&amp; counting</i>
            </span>
          </div>
        </div>

        <div className="about__text">
          <Headline as="h2" text="Craft, curiosity & a *weakness* for details" className="about__h" />
          <Reveal as="p" className="about__p">
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.          </Reveal>
          <Reveal as="p" className="about__p">
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.          </Reveal>
        </div>
      </div>

      {/* <Reveal className="cvs">
        <CV title="Experience" rows={EXPERIENCE} />
        <CV title="Recognition" rows={RECOGNITION} />
      </Reveal> */}
    </section>
  );
}
