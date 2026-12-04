import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { registerAmbient } from '../lib/perf';
import Headline from '../components/Headline';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import Roll from '../components/Roll';
import Arrow from '../components/Arrow';
import { Flower, Asterisk } from '../components/stickers';

const EMAIL = 'keyva0@gmail.com';
const SOCIAL = [
  ['Instagram', 'https://instagram.com/withwhat.eyes'],
  // ['Dribbble', 'https://dribbble.com/'],
  // ['Behance', 'https://behance.net/'],
  ['LinkedIn', 'https://linkedin.com/in/victoria-key-59992a137/'],
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const t = document.createElement('textarea');
      t.value = EMAIL;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1700);
  };

  useGSAP(
    () => {
      const zoneEl = zone.current!;
      const mag = zoneEl.firstElementChild as HTMLElement;
      const mx = gsap.quickTo(mag, 'x', { duration: 0.6, ease: 'power3' });
      const my = gsap.quickTo(mag, 'y', { duration: 0.6, ease: 'power3' });
      const move = (e: PointerEvent) => {
        if (reducedMotion() || e.pointerType !== 'mouse') return;
        const b = zoneEl.getBoundingClientRect();
        mx((e.clientX - (b.left + b.width / 2)) * 0.4);
        my((e.clientY - (b.top + b.height / 2)) * 0.4);
      };
      const leave = () => {
        mx(0);
        my(0);
      };
      zoneEl.addEventListener('pointermove', move);
      zoneEl.addEventListener('pointerleave', leave);

      let spin: gsap.core.Tween | null = null;
      if (!reducedMotion()) {
        spin = registerAmbient(gsap.to('.contact__flower [data-anim="spin-slow"]', { rotate: 360, duration: 14, ease: 'none', repeat: -1, svgOrigin: '60 60' }));
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (s) => spin?.paused(!s.isActive),
        });
      }
      return () => {
        zoneEl.removeEventListener('pointermove', move);
        zoneEl.removeEventListener('pointerleave', leave);
      };
    },
    { scope: root },
  );

  return (
    <section id="contact" ref={root} className="contact" data-tone="red">
      <Reveal as="p" className="label">(06) — Contact</Reveal>
      <Headline as="h2" text={'Let’s make something\n*good.*'} className="contact__h" />

      <Reveal className="contact__mail">
        <a className="contact__email" href={`mailto:${EMAIL}`} data-cursor="Write">{EMAIL}</a>
        <Button label={copied ? 'Copied!' : 'Copy email'} onClick={copy} />
        <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
      </Reveal>

      <Reveal as="div" className="contact__social">
        {SOCIAL.map(([name, href]) => (
          <a key={name} className="social rollable" href={href} target="_blank" rel="noopener noreferrer">
            <Roll>{name}</Roll>
            <Arrow dir="ne" />
          </a>
        ))}
      </Reveal>

      <div className="contact__flower" aria-hidden="true"><Flower /></div>
      <div className="contact__ast" aria-hidden="true"><Asterisk /></div>

      <div ref={zone} className="contact__say">
        <a className="say" href={`mailto:${EMAIL}`} data-cursor="Write">
          <span>Say hi</span>
          <Arrow dir="ne" />
        </a>
      </div>
    </section>
  );
}
