import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import Roll from './Roll';
import { scrollToTarget } from '../lib/smooth';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/New_York',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const LINKS = [
  // { href: '#work', label: 'Work', id: 'work' },
  { href: '#experience', label: 'Experience', id: 'experience' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

type Theme = 'day' | 'night';

function initialTheme(): Theme {
  return document.documentElement.dataset.theme === 'night' ? 'night' : 'day';
}

export default function Nav() {
  const nav = useRef<HTMLElement>(null);
  const [time, setTime] = useState(() => fmt.format(new Date()));
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt.format(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    const el = nav.current!;
    const triggers: ScrollTrigger[] = [];

    document.querySelectorAll<HTMLElement>('[data-tone]').forEach((section) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 40px',
          end: 'bottom 40px',
          onToggle: (self) => {
            if (self.isActive) el.dataset.tone = section.dataset.tone;
          },
        }),
      );
    });

    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 120;
          el.classList.toggle('is-hidden', hide);
        },
      }),
    );

    return () => triggers.forEach((t) => t.kill());
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target);
  };

  return (
    <header ref={nav} className="nav" data-tone="paper">
      <a className="nav__logo" href="#hero" onClick={(e) => go(e, '#hero')} aria-label="Maya Laurent, back to top">
        <span aria-hidden="true">
          <b>Victoria</b> <i>Key</i>®
        </span>
      </a>
      <p className="nav__clock" aria-label={`Lisbon local time ${time}`}>
        <span className="nav__pulse" aria-hidden="true" />
        <span aria-hidden="true">New York · {time}</span>
      </p>
      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <a key={l.id} href={l.href} className={`nav__link rollable${l.id === 'contact' ? ' nav__link--keep' : ''}`} onClick={(e) => go(e, l.href)}>
            <Roll>{l.label}</Roll>
          </a>
        ))}
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === 'day' ? 'night' : 'day')}
          aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} theme`}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.5a6.5 6.5 0 0 0 0 13z" fill="currentColor" />
          </svg>
          <span>{theme === 'day' ? 'Day' : 'Night'}</span>
        </button>
      </nav>
    </header>
  );
}
