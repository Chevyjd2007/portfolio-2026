import { Fragment, useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import Reveal from '../components/Reveal';
import Chip, { type ChipKind } from '../components/chips';

type Tok = { w: string; cls?: string } | { chip: ChipKind };

const STATEMENT: Tok[] = [
  ...'Hi, I’m Victoria — a designer who believes the best work feels'.split(' ').map((w) => ({ w })),
  { chip: 'burst' },
  { w: 'inevitable.', cls: 'st--red' },
  ...'For nine years I’ve helped founders, studios and cultural institutions'.split(' ').map((w) => ({ w })),
  { chip: 'half' },
  { w: 'find' },
  { w: 'their' },
  { w: 'voice', cls: 'st--it' },
  { w: '—' },
  ...'then given it a shape: identities, interfaces and the occasional'.split(' ').map((w) => ({ w })),
  { chip: 'flower' },
  { w: 'weird', cls: 'st--blue' },
  { w: 'poster.' },
];

const FULL =
  'Hi, I’m Victoria — a designer who believes the best work feels inevitable. For nine years I’ve helped founders, studios and cultural institutions find their voice — then given it a shape: identities, interfaces and the occasional weird poster.';

const FACTS = [
  { n: 9, plus: true, label: 'Years in the studio' },
  { n: 63, plus: false, label: 'Projects shipped' },
  { n: 24, plus: false, label: 'Awards & features' },
  { n: 4, plus: false, label: 'Countries lived in' },
];

export default function Intro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const items = gsap.utils.toArray<HTMLElement>('.st__w, .st__chip', root.current);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.statement', start: 'top 82%', end: 'bottom 48%', scrub: true },
      });
      items.forEach((el, i) => {
        const chip = el.classList.contains('st__chip');
        tl.fromTo(
          el,
          chip ? { opacity: 0.13, scale: 0.4, rotate: -24 } : { opacity: 0.13 },
          chip ? { opacity: 1, scale: 1, rotate: 0, duration: 1.4 } : { opacity: 1, duration: 1.4 },
          i * 0.6,
        );
      });

      gsap.utils.toArray<HTMLElement>('.fact', root.current).forEach((fact) => {
        const out = fact.querySelector<HTMLElement>('.fact__n')!;
        const target = Number(fact.dataset.n);
        const obj = { v: 0 };
        out.textContent = '0';
        ScrollTrigger.create({
          trigger: fact,
          start: 'top 90%',
          once: true,
          onEnter: () =>
            gsap.to(obj, {
              v: target,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                out.textContent = String(Math.round(obj.v));
              },
            }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="intro" ref={root} className="intro" data-tone="paper">
      <Reveal as="p" className="label">(01) — Hello</Reveal>

      <p className="statement" aria-label={FULL}>
        {STATEMENT.map((t, i) => (
          <Fragment key={i}>
            {'chip' in t ? (
              <span className="st__chip" aria-hidden="true">
                <Chip kind={t.chip} />
              </span>
            ) : (
              <span className={`st__w ${t.cls ?? ''}`} aria-hidden="true">{t.w}</span>
            )}
            {i < STATEMENT.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </p>

      <ul className="facts">
        {FACTS.map((f) => (
          <li key={f.label} className="fact" data-n={f.n}>
            <span className="sr-only">{f.n}{f.plus ? '+' : ''} {f.label}</span>
            <span className="fact__num" aria-hidden="true">
              <span className="fact__n">{f.n}</span>
              {f.plus ? <em className="fact__plus">+</em> : null}
            </span>
            <span className="fact__label label" aria-hidden="true">{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
