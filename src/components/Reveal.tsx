import { createElement, useContext, useRef, type ReactNode } from 'react';
import { ScrollerContext } from '../lib/scroller';
import { gsap, useGSAP } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';

interface Props {
  children: ReactNode;
  as?: 'div' | 'p' | 'span' | 'li';
  className?: string;
  delay?: number;
  y?: number;
}

export default function Reveal({ children, as = 'div', className = '', delay = 0, y = 32 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const scroller = useContext(ScrollerContext);

  useGSAP(
    () => {
      if (reducedMotion() || !ref.current) return;
      gsap.from(ref.current, {
        y,
        opacity: 0,
        duration: 0.9,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, scroller, start: 'top 90%', once: true },
      });
    },
    { scope: ref },
  );

  return createElement(as, { ref, className }, children);
}
