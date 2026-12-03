import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';

const GREETINGS = ['Hello', 'Bonjour', 'Olá', 'Hola', 'Ciao', 'Hallo'];

export function shouldPreload() {
  if (reducedMotion()) return false;
  if (new URLSearchParams(window.location.search).has('skip')) return false;
  try {
    return !sessionStorage.getItem('preloaded');
  } catch {
    return true;
  }
}

interface Props {
  onReveal: () => void;
  onDone: () => void;
}

export default function Preloader({ onReveal, onDone }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      html.classList.add('is-loading');
      window.scrollTo(0, 0);
      const state = { p: 0, idx: -1 };

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem('preloaded', '1');
          } catch {
            /* storage unavailable */
          }
          html.classList.remove('is-loading');
          onDone();
        },
      });

      tl.to(state, {
        p: 1,
        duration: 2.3,
        ease: 'power1.inOut',
        onUpdate: () => {
          counter.current!.textContent = String(Math.round(state.p * 100)).padStart(3, '0');
          const i = Math.min(GREETINGS.length - 1, Math.floor(state.p * GREETINGS.length));
          if (i !== state.idx) {
            state.idx = i;
            Array.from(words.current!.children).forEach((el, n) => el.classList.toggle('is-on', n === i));
          }
        },
      })
        .to(content.current, { opacity: 0, duration: 0.3 }, '+=0.12')
        .to(
          panel.current,
          {
            yPercent: -100,
            borderBottomLeftRadius: '50%',
            borderBottomRightRadius: '50%',
            duration: 1.1,
            ease: 'power4.inOut',
          },
          '-=0.1',
        )
        .call(onReveal, [], '-=0.6');

      return () => html.classList.remove('is-loading');
    },
    { scope: panel },
  );

  return (
    <div ref={panel} className="pre" role="status" aria-label="Loading portfolio">
      <div ref={content} className="pre__content" aria-hidden="true">
        <p className="pre__word">
          <i className="pre__dot" />
          <span ref={words} className="pre__words">
            {GREETINGS.map((g) => (
              <span key={g}>{g}</span>
            ))}
          </span>
        </p>
        <p className="pre__label label">Victoria Key — Portfolio ’26</p>
        <span ref={counter} className="pre__count">000</span>
      </div>
    </div>
  );
}
