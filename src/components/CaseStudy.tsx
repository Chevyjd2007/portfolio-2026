import { useRef, useState, useEffect } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { lenis } from '../lib/smooth';
import { ScrollerContext } from '../lib/scroller';
import { PROJECTS } from '../data/projects';
import { POSTERS } from '../posters';
import Headline from './Headline';
import Reveal from './Reveal';
import Arrow from './Arrow';

const pad = (n: number) => String(n).padStart(2, '0');

function Body({ index, scroller, delay, onNext, onClose }: { index: number; scroller: HTMLElement; delay: number; onNext: () => void; onClose: () => void }) {
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const { Poster, crops } = POSTERS[index];
  const root = useRef<HTMLDivElement>(null);
  void scroller;

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.cs__poster', { y: 120, rotate: 5, opacity: 0, duration: 1.2, ease: 'power4.out', delay: delay + 0.2 });
      gsap.from('.cs__kind, .cs__line, .cs__tags > *', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, delay: delay + 0.35 });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <header className="cs__hero">
        <div className="cs__heroText">
          <p className="cs__kind label">{p.kind} — {p.year}</p>
          <Headline as="h1" text={p.title} className="cs__title" />
          <p className="cs__line">{p.line}</p>
          <ul className="cs__tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="cs__poster">
          <Poster />
        </div>
      </header>

      <Reveal className="cs__meta">
        {[
          ['Client', p.client],
          ['Role', p.role],
          ['Timeline', p.timeline],
          ['Team', p.team],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="label">{k}</p>
            <p className="cs__metaV">{v}</p>
          </div>
        ))}
      </Reveal>

      <div className="cs__story">
        {[
          ['(01) The challenge', p.challenge],
          ['(02) The approach', p.approach],
          ['(03) The outcome', p.outcome],
        ].map(([k, v]) => (
          <Reveal key={k}>
            <p className="label">{k}</p>
            <p className="cs__p">{v}</p>
          </Reveal>
        ))}
      </div>

      <ul className="cs__results">
        {p.results.map((r) => (
          <Reveal as="li" key={r.l}>
            <span className="cs__big">{r.v}</span>
            <span className="label">{r.l}</span>
          </Reveal>
        ))}
      </ul>

      <div className="cs__crops">
        <Reveal className="cs__crop cs__crop--a">
          <Poster viewBox={crops[0]} />
        </Reveal>
        <Reveal className="cs__crop cs__crop--b">
          <Poster viewBox={crops[1]} />
        </Reveal>
      </div>

      <button type="button" className="cs__next" style={{ background: next.bg, color: next.fg }} onClick={onNext}>
        <span className="label">Next project — {next.n} / {pad(PROJECTS.length)}</span>
        <span className="cs__nextT">
          {next.title} <Arrow dir="right" />
        </span>
      </button>
      <button type="button" className="sr-only" onClick={onClose}>
        Close case study
      </button>
    </div>
  );
}

export default function CaseStudy({ start, onClose }: { start: number; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [idx, setIdx] = useState(start);
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const busy = useRef(false);
  const closing = useRef(false);
  const first = useRef(true);
  const p = PROJECTS[idx];

  useGSAP(
    () => {
      const html = document.documentElement;
      lenis?.stop();
      html.classList.add('is-locked');
      closeBtn.current?.focus({ preventScroll: true });
      if (!reducedMotion()) {
        gsap.fromTo(
          root.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power4.inOut', clearProps: 'clipPath' },
        );
      }
      return () => {
        lenis?.start();
        html.classList.remove('is-locked');
      };
    },
    { scope: root },
  );

  const close = () => {
    if (closing.current || busy.current) return;
    closing.current = true;
    if (reducedMotion()) {
      onClose();
      return;
    }
    gsap.to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'power4.inOut', onComplete: onClose });
  };

  const switchTo = (n: number) => {
    if (busy.current || closing.current) return;
    if (reducedMotion()) {
      setIdx(n);
      scroller!.scrollTop = 0;
      return;
    }
    busy.current = true;
    first.current = false;
    curtain.current!.style.background = PROJECTS[n].bg;
    gsap
      .timeline({ onComplete: () => {
          busy.current = false;
        },
      })
      .fromTo(curtain.current, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.inOut' })
      .call(() => {
        setIdx(n);
        scroller!.scrollTop = 0;
      })
      .to(curtain.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'power4.inOut' }, '+=0.2');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'Tab') {
        const items = Array.from(root.current!.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]')).filter((el) => !el.closest('[inert]'));
        if (!items.length) return;
        const firstEl = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === firstEl || !root.current!.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  return (
    <div
      ref={root}
      className="cs"
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} case study`}
      data-lenis-prevent
      style={{ ['--cs-bg' as string]: p.bg, ['--cs-fg' as string]: p.fg }}
    >
      <div ref={setScroller} className="cs__scroll" data-lenis-prevent>
        <div className="cs__bar">
          <button type="button" className="cs__pill" onClick={close}>
            <Arrow dir="left" /> Back to work
          </button>
          <span className="cs__count label">{pad(idx + 1)} / {pad(PROJECTS.length)}</span>
          <button ref={closeBtn} type="button" className="cs__x" onClick={close} aria-label="Close case study">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        {scroller ? (
          <ScrollerContext.Provider value={scroller}>
            <Body
              key={p.slug}
              index={idx}
              scroller={scroller}
              delay={first.current ? 0.55 : 0.9}
              onNext={() => switchTo((idx + 1) % PROJECTS.length)}
              onClose={close}
            />
          </ScrollerContext.Provider>
        ) : null}
      </div>
      <div ref={curtain} className="cs__curtain" aria-hidden="true" />
    </div>
  );
}
