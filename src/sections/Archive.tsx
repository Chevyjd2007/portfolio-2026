import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import Headline from '../components/Headline';
import Reveal from '../components/Reveal';
import { TILES } from '../components/tiles';

const ITEMS = [
  { year: '2025', title: 'Folio Grotesk', kind: 'Typeface' },
  { year: '2024', title: 'Moth Festival', kind: 'Poster series' },
  { year: '2024', title: 'Kite', kind: 'Motion identity' },
  { year: '2023', title: 'Hollow Records', kind: 'Packaging' },
  { year: '2023', title: 'Sora Studio', kind: 'Website' },
  { year: '2022', title: 'Field Notes', kind: 'Editorial & zine' },
  { year: '2022', title: 'Marlow & Co.', kind: 'Brand identity' },
];

export default function Archive() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const tile = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = tile.current!;
      const ul = list.current!;
      const GAP = 40;
      const side = (cx: number) => (cx + GAP + el.offsetWidth > window.innerWidth - 16 ? cx - GAP - el.offsetWidth : cx + GAP);
      gsap.set(el, { xPercent: 0, yPercent: -50, opacity: 0, scale: 0.8 });
      const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3' });
      const rTo = gsap.quickTo(el, 'rotation', { duration: 0.5, ease: 'power3' });
      let settle: number;

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        xTo(side(e.clientX));
        yTo(e.clientY);
        rTo(gsap.utils.clamp(-14, 14, e.movementX * 0.9));
        window.clearTimeout(settle);
        settle = window.setTimeout(() => rTo(0), 90);
      };
      const onEnter = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        gsap.set(el, { x: side(e.clientX), y: e.clientY });
        gsap.to(el, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
      };
      const onLeave = () => gsap.to(el, { opacity: 0, scale: 0.8, duration: 0.3, ease: 'power3.in', overwrite: 'auto' });

      ul.addEventListener('pointermove', onMove);
      ul.addEventListener('pointerenter', onEnter);
      ul.addEventListener('pointerleave', onLeave);
      return () => {
        window.clearTimeout(settle);
        ul.removeEventListener('pointermove', onMove);
        ul.removeEventListener('pointerenter', onEnter);
        ul.removeEventListener('pointerleave', onLeave);
      };
    },
    { scope: root },
  );

  return (
    <section id="archive" ref={root} className="archive" data-tone="paper">
      <Reveal as="p" className="label">(+) — The archive</Reveal>
      <Headline as="h2" text="Smaller things, *same* care" className="display lower__h" />

      <ul ref={list} className="archive__list">
        {ITEMS.map((it, i) => (
          <li key={it.title} className="arow" onPointerEnter={() => setActive(i)}>
            <span className="arow__year label">{it.year}</span>
            <span className="arow__title">{it.title}</span>
            <span className="arow__kind label">{it.kind}</span>
          </li>
        ))}
      </ul>

      <div ref={tile} className="atile" aria-hidden="true">
        {TILES.map((T, i) => (
          <div key={i} className={`atile__item${i === active ? ' is-on' : ''}`}>
            <T />
          </div>
        ))}
      </div>
    </section>
  );
}
