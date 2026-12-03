import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { scrollToTarget } from '../lib/smooth';
import { PROJECTS } from '../data/projects';
import { POSTERS } from '../posters';
import Headline from '../components/Headline';
import Arrow from '../components/Arrow';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Work({ onOpen }: { onOpen: (index: number, trigger: HTMLElement) => void }) {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const still = reducedMotion();

  useGSAP(
    () => {
      if (still) return;
      const trackEl = track.current!;
      const dist = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);
      const panels = gsap.utils.toArray<HTMLElement>('.panel', trackEl);
      let current = -1;
      const sync = () => {
        gsap.set(line.current, { scaleX: tween.progress() });
        const mid = window.innerWidth / 2;
        let best = 0;
        let bestD = Infinity;
        panels.forEach((p, i) => {
          const r = p.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        if (best !== current) {
          current = best;
          count.current!.textContent = `${pad(best + 1)} / ${pad(panels.length)}`;
        }
      };
      const tween = gsap.to(trackEl, { x: () => -dist(), ease: 'none', onUpdate: sync });

      ScrollTrigger.create({
        trigger: pin.current,
        start: 'top top',
        end: () => '+=' + dist(),
        pin: true,
        scrub: 1,
        animation: tween,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      });

      panels.forEach((panel) => {
        gsap.fromTo(
          panel.querySelector('.panel__art'),
          { y: 12 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className={`work${still ? ' work--static' : ''}`} data-tone="paper" aria-label="Selected work">
      <div ref={pin} className="work__pin">
        <div ref={track} className="work__track">
          <div className="work__title">
            <p className="label">(02) — Selected work, 2023–25</p>
            <Headline as="h2" text="Selected *work*" className="work__h" />
            <p className="work__hint label">
              Keep scrolling <Arrow dir="right" />
            </p>
          </div>

          {PROJECTS.map((p, i) => {
            const { Poster } = POSTERS[i];
            return (
              <article key={p.slug} className={`panel panel--${i % 2 ? 'b' : 'a'}`}>
                <button
                  type="button"
                  className="panel__poster"
                  data-cursor="View"
                  aria-label={`Open the ${p.title} case study`}
                  onClick={(e) => onOpen(i, e.currentTarget)}
                >
                  <span className="panel__frame">
                    <span className="panel__art">
                      <Poster />
                    </span>
                  </span>
                </button>
                <div className="panel__cap" aria-hidden="true">
                  <span className="panel__num label">{p.n}</span>
                  <span className="panel__title">{p.title}</span>
                  <span className="panel__kind label">
                    {p.kind} — {p.year}
                  </span>
                </div>
              </article>
            );
          })}

          <a
            className="work__end"
            href="#archive"
            onClick={(e) => {
              const el = document.querySelector<HTMLElement>('#archive');
              if (el) {
                e.preventDefault();
                scrollToTarget(el);
              }
            }}
          >
            <span className="label">(+) 7 more</span>
            <span className="work__end-t">
              The <em>archive</em> <Arrow dir="down" />
            </span>
          </a>
        </div>

        <div className="work__bar label" aria-hidden="true">
          <span ref={count} className="work__count">01 / 06</span>
          <span className="work__prog">
            <span ref={line} className="work__prog-fill" />
          </span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
