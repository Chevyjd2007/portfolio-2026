import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { registerAmbient } from '../lib/perf';
import Reveal from '../components/Reveal';
import Button from '../components/Button';

// const QUOTES = [
//   {
//     text: 'Victoria doesn’t just make things beautiful — she makes them make sense. Our support tickets halved and people started sending screenshots of the app to their friends.',
//     name: 'Elena Park',
//     role: 'Chief Product Officer, Lumen',
//   },
//   {
//     text: 'The rare designer who can lead a boardroom, a research session and a code review in the same afternoon — and leave all three better off.',
//     name: 'Jonas Weber',
//     role: 'VP Engineering, Atlas Group',
//   },
//   {
//     text: 'Our rebrand became the thing customers mention first. Real craft, real generosity, and the best-looking coffee bag in the shop.',
//     name: 'Priya Nair',
//     role: 'Founder, Oru Coffee',
//   },
// ];

const QUOTES = [
  {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    name: 'Elena Park',
    role: 'Chief Product Officer, Lumen',
  },
  {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ',
    name: 'Jonas Weber',
    role: 'VP Engineering, Atlas Group',
  },
  {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ',
    name: 'Priya Nair',
    role: 'Founder, Oru Coffee',
  },
];

const BURST = Array.from({ length: 28 }, (_, i) => {
  const a = (i * Math.PI) / 14 - Math.PI / 2;
  const r = i % 2 ? 38 : 49;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

const pad = (n: number) => String(n).padStart(2, '0');

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const first = useRef(true);
  const still = reducedMotion();

  useEffect(() => {
    if (still || paused) return;
    const id = window.setTimeout(() => setIdx((i) => (i + 1) % QUOTES.length), 9000);
    return () => window.clearTimeout(id);
  }, [idx, paused, still]);

  useGSAP(
    () => {
      if (still) return;
      if (first.current) {
        first.current = false;
        return;
      }
      gsap.fromTo('.tm__q.is-on > *', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 });
    },
    { scope: root, dependencies: [idx] },
  );

  useGSAP(
    () => {
      if (still) return;
      const spin = registerAmbient(gsap.to('.tm__spin', { rotate: 360, duration: 40, ease: 'none', repeat: -1, transformOrigin: '50% 50%' }));
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (s) => spin.paused(!s.isActive),
      });
    },
    { scope: root },
  );

  return (
    <section
      id="testimonials"
      ref={root}
      className="tm"
      data-tone="blue"
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <svg className="tm__spin" viewBox="0 0 100 100" aria-hidden="true">
        <polygon points={BURST} fill="var(--yellow)" stroke="var(--fixed-ink)" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>

      <h2 className="sr-only">Kind words</h2>
      <div className="tm__top">
        <Reveal as="p" className="label">(04) — Kind words</Reveal>
        <p className="label tm__count" aria-hidden="true">{pad(idx + 1)} / {pad(QUOTES.length)}</p>
      </div>

      <div className="tm__stage">
        <span className="tm__mark" aria-hidden="true">“</span>
        {QUOTES.map((q, i) => (
          <figure key={q.name} className={`tm__q${i === idx ? ' is-on' : ''}`} aria-hidden={i === idx ? undefined : true}>
            <blockquote className="tm__text">{q.text}</blockquote>
            <figcaption className="tm__who">
              <b>{q.name}</b>
              <span className="label">{q.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="tm__foot">
        <Button label="Next quote" arrow="right" data-cursor="Next" onClick={() => setIdx((i) => (i + 1) % QUOTES.length)} />
      </div>
    </section>
  );
}
