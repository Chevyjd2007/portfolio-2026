import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { isLite } from '../lib/perf';

const LINKS = 'a, button, [role="button"], input, textarea, summary, label';

export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const html = document.documentElement;
    const lag = reducedMotion() ? 0 : 0.2;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    gsap.set(disc.current, { scale: 0 });
    const xTo = gsap.quickTo(el, 'x', { duration: lag, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: lag, ease: 'power3' });
    let active = false;

    const setState = (state: 'dot' | 'link' | 'label', label = '') => {
      if (text.current) text.current.textContent = label;
      el.dataset.state = state;
      const scale = state === 'label' ? 1 : state === 'link' ? 46 / 96 : 0;
      gsap.to(disc.current, { scale, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(dot.current, { scale: state === 'dot' ? 1 : 0, duration: 0.25, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(text.current, { opacity: state === 'label' ? 1 : 0, duration: 0.2, overwrite: 'auto' });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isLite()) return;
      if (!active) {
        active = true;
        html.classList.add('has-cursor');
        gsap.set(el, { x: e.clientX, y: e.clientY });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      gsap.to(el, { opacity: 1, duration: 0.2, overwrite: 'auto' });
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isLite() || !(e.target instanceof Element)) return;
      const tagged = e.target.closest<HTMLElement>('[data-cursor]');
      if (tagged) setState('label', tagged.dataset.cursor);
      else if (e.target.closest(LINKS)) setState('link');
      else setState('dot');
    };

    const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.2, overwrite: 'auto' });
    const onEnter = () => active && gsap.to(el, { opacity: 1, duration: 0.2, overwrite: 'auto' });

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    html.addEventListener('mouseleave', onLeave);
    html.addEventListener('mouseenter', onEnter);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      html.removeEventListener('mouseleave', onLeave);
      html.removeEventListener('mouseenter', onEnter);
      html.classList.remove('has-cursor');
    };
  }, []);

  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <div ref={disc} className="cursor__disc" />
      <div ref={dot} className="cursor__dot" />
      <span ref={text} className="cursor__text" />
    </div>
  );
}
