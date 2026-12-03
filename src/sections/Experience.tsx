import { useId, useState } from 'react';
import Headline from '../components/Headline';
import Reveal from '../components/Reveal';
import Arrow from '../components/Arrow';
import { ROLES, formatDuration, formatRange, formatYears, monthsBetween } from '../data/experience';

const total = ROLES.reduce((sum, r) => sum + monthsBetween(r.start, r.end), 0);
const companies = new Set(ROLES.map((r) => r.company)).size;

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="experience" className="services" data-tone="paper">
      <Reveal as="p" className="label">(02) — Experience</Reveal>
      <Headline as="h2" text="Where *I have* worked" className="display lower__h" />
      <Reveal as="p" className="xp__sum label">
        {ROLES.length} roles · {companies} companies · {formatDuration(total)} in total
      </Reveal>

      <ul className="svcs">
        {ROLES.map((r, i) => {
          const isOpen = open === i;
          const label = `${r.role}, ${r.company}`;
          return (
            <li
              key={label}
              className={`svc${isOpen ? ' is-open' : ''}`}
              style={{ ['--c' as string]: r.c, ['--t' as string]: r.t }}
            >
              <h3 className="svc__h">
                <button
                  type="button"
                  className="svc__head"
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="svc__years label">{formatYears(r.start, r.end)}</span>
                  <span className="svc__main">
                    <span className="svc__title">{r.role}</span>
                    <span className="svc__co">
                      {r.company} <i>· {r.type}</i>
                    </span>
                  </span>
                  <span className="svc__dur label">{formatDuration(monthsBetween(r.start, r.end))}</span>
                  <span className="svc__btn" aria-hidden="true">
                    <span className="svc__arrow">
                      <Arrow dir="ne" />
                    </span>
                  </span>
                </button>
              </h3>
              <div id={`${uid}-${i}`} role="region" aria-label={label} className="svc__body">
                <div className="svc__inner">
                  <dl className="svc__meta">
                    <div>
                      <dt className="label">Company</dt>
                      <dd>{r.company}</dd>
                    </div>
                    <div>
                      <dt className="label">When</dt>
                      <dd>{formatRange(r.start, r.end)}</dd>
                    </div>
                    <div>
                      <dt className="label">Length</dt>
                      <dd>{formatDuration(monthsBetween(r.start, r.end))}</dd>
                    </div>
                    <div>
                      <dt className="label">Where</dt>
                      <dd>{r.location}</dd>
                    </div>
                  </dl>
                  <p className="svc__text">{r.summary}</p>
                  <ul className="svc__hl">
                    {r.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <ul className="svc__tags">
                    {r.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
