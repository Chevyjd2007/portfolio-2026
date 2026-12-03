import { createElement, useContext, useMemo, useRef } from 'react';
import { ScrollerContext } from '../lib/scroller';
import { gsap, useGSAP } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
}

interface Word {
  value: string;
  accent: boolean;
  br?: boolean;
}

function parse(text: string): Word[] {
  return text.split('\n').flatMap((line, li, all) => {
    const words = line
      .split(/(\*[^*]+\*)/)
      .filter(Boolean)
      .flatMap((seg) => {
        const accent = seg.startsWith('*') && seg.endsWith('*');
        const clean = accent ? seg.slice(1, -1) : seg;
        return clean
          .split(/\s+/)
          .filter(Boolean)
          .map((value) => ({ value, accent }) as Word);
      });
    if (li < all.length - 1 && words.length) words[words.length - 1].br = true;
    return words;
  });
}

export const plain = (text: string) => text.replace(/\*/g, '').replace(/\n/g, ' ');

export default function Headline({ text, as = 'h2', className = '' }: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = useMemo(() => parse(text), [text]);
  const scroller = useContext(ScrollerContext);

  useGSAP(
    () => {
      if (reducedMotion() || !ref.current) return;
      const pieces = ref.current.querySelectorAll('.hl__i');
      gsap.from(pieces, {
        yPercent: 115,
        rotate: 5,
        transformOrigin: 'left bottom',
        duration: 1,
        ease: 'power4.out',
        stagger: 0.055,
        scrollTrigger: { trigger: ref.current, scroller, start: 'top 88%', once: true },
      });
    },
    { scope: ref, dependencies: [text] },
  );

  return createElement(
    as,
    { ref, className: `hl ${className}`, 'aria-label': plain(text) },
    words.map((w, i) => (
      <span key={i} aria-hidden="true">
        <span className="hl__w">
          <span className="hl__i">{w.accent ? <em className="hl__em">{w.value}</em> : w.value}</span>
        </span>
        {w.br ? <br /> : i < words.length - 1 ? ' ' : null}
      </span>
    )),
  );
}
