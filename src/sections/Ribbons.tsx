import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';

const RED = ['Brand identity', 'Product design', 'Art direction', 'Motion', 'Type', 'Systems'];
const INK = ['Available for projects', 'Say hello', 'Lisbon / Remote', 'Open Jan 2027'];

function Star() {
  return (
    <svg className="rb__star" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 1.5l2.9 7.1 7.6.6-5.8 5 1.8 7.5L12 17.7 5.5 21.7l1.8-7.5-5.8-5 7.6-.6z" />
    </svg>
  );
}

function Group({ items }: { items: string[] }) {
  return (
    <ul className="rb__group">
      {[...items, ...items].map((t, i) => (
        <li key={i}>
          <span>{t}</span>
          <Star />
        </li>
      ))}
    </ul>
  );
}

function Band({ items, tone, dir, duration }: { items: string[]; tone: 'red' | 'ink'; dir: 1 | -1; duration: number }) {
  return (
    <div className={`rb rb--${tone}`}>
      <p className="sr-only">{items.join(', ')}</p>
      <div className="rb__track" data-dir={dir} data-duration={duration} aria-hidden="true">
        <Group items={items} />
        <Group items={items} />
      </div>
    </div>
  );
}

export default function Ribbons() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const tweens = gsap.utils.toArray<HTMLElement>('.rb__track', root.current).map((track) => {
        const dir = Number(track.dataset.dir);
        return gsap.fromTo(
          track,
          { xPercent: dir === 1 ? 0 : -50 },
          { xPercent: dir === 1 ? -50 : 0, duration: Number(track.dataset.duration), ease: 'none', repeat: -1 },
        );
      });
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (s) => tweens.forEach((t) => t.paused(!s.isActive)),
      });
    },
    { scope: root },
  );

  return (
    <section id="ribbons" ref={root} className="ribbons" data-tone="paper" aria-label="Disciplines and availability">
      <Band items={RED} tone="red" dir={1} duration={38} />
      <Band items={INK} tone="ink" dir={-1} duration={32} />
    </section>
  );
}
