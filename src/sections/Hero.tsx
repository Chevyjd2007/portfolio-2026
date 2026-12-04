import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, Draggable, InertiaPlugin } from '../lib/gsap';
import { reducedMotion } from '../lib/motion';
import { registerAmbient } from '../lib/perf';
import Button from '../components/Button';
import { Dress, Needle, Scissors, HalfDisc, Pill, Squiggle, Asterisk } from '../components/stickers';

function Name() {
  return (
    <span className="name" aria-hidden="true">
      {['Victoria', 'Key'].map((word, li) => (
        <span key={word} className={`name__line name__line--${li + 1}`}>
          {[...word].map((c, i) => (
            <span key={i} className="name__ch">{c}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

const STICKERS = [
  { id: 'dress', depth: 26, anim: '', node: <Dress /> },
  { id: 'needle', depth: 38, anim: 'sway', node: <Needle /> },
  { id: 'scissors', depth: 18, anim: '', node: <Scissors /> },
  { id: 'half', depth: 32, anim: '', node: <HalfDisc /> },
  { id: 'pill', depth: 44, anim: '', node: <Pill /> },
  { id: 'squiggle', depth: 14, anim: '', node: <Squiggle /> },
  { id: 'asterisk', depth: 22, anim: '', node: <Asterisk /> },
];

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const reduced = reducedMotion();

  // Hidden start states, applied before first paint.
  useGSAP(
    () => {
      if (reduced) return;
      gsap.set('.hero__name .name__ch', { yPercent: 125, rotate: 9, transformOrigin: '0% 100%' });
      gsap.set('.hero__meta > *, .hero__bottom > *', { opacity: 0, y: 24 });
      gsap.set('.stk__inner', { scale: 0, opacity: 0 });
      gsap.set('.lens', { opacity: 0 });
    },
    { scope: root },
  );

  // Intro, once the curtain starts to lift and the display fonts are ready.
  const { contextSafe } = useGSAP(
    () => {
      if (reduced || !ready) return;
      let cancelled = false;
      const play = contextSafe(() => {
        if (cancelled) return;
        const tl = gsap.timeline({ delay: 0.1 });
        tl.to(
          '.hero__name .name__ch',
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.065,
            onComplete: () => {
              gsap.set('.hero__name .name__ch', { clearProps: 'transform,willChange' });
            },
          },
          0,
        )
          .to('.hero__meta > *', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, 0.3)
          .to('.stk__inner', { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.8)', stagger: 0.09 }, 0.6)
          .to('.lens', { opacity: 1, duration: 0.9, ease: 'power2.out' }, 1)
          .to('.hero__bottom > *', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }, 0.9);
      });

      // Safari can paint letters that were promoted to layers before the web font arrived as empty,
      // so wait for the display faces instead of starting on the first frame.
      const fonts = Promise.all([
        document.fonts.load('900 1em "Playfair Display"'),
        document.fonts.load('italic 400 1em "Playfair Display"'),
        document.fonts.load('400 1em "Space Mono"'),
        document.fonts.load('400 1em "Space Grotesk"'),
      ]).then(() => document.fonts.ready);
      const timeout = new Promise((r) => window.setTimeout(r, 2500));
      Promise.race([fonts, timeout]).then(play, play);
      return () => {
        cancelled = true;
      };
    },
    { scope: root, dependencies: [ready] },
  );

  // Colour lenses, sticker parallax, magnet, ambient spins, drag.
  useGSAP(
    () => {
      const hero = root.current!;
      const st = stage.current!;
      const lensEls = gsap.utils.toArray<HTMLElement>('.lens', hero);
      const lenses = lensEls.map((el, i) => ({
        el,
        copy: el.querySelector<HTMLElement>('.lens__copy')!,
        r: 0,
        x: 0,
        y: 0,
        k: i === 0 ? 0.09 : 0.075,
        phase: i * 2.3,
        off: { x: 0, y: 0 },
        setX: null as unknown as (v: number) => void,
        setY: null as unknown as (v: number) => void,
        setCX: null as unknown as (v: number) => void,
        setCY: null as unknown as (v: number) => void,
      }));
      lenses.forEach((l) => {
        l.setX = gsap.quickSetter(l.el, 'x', 'px') as (v: number) => void;
        l.setY = gsap.quickSetter(l.el, 'y', 'px') as (v: number) => void;
        l.setCX = gsap.quickSetter(l.copy, 'x', 'px') as (v: number) => void;
        l.setCY = gsap.quickSetter(l.copy, 'y', 'px') as (v: number) => void;
      });

      let W = 0;
      let H = 0;
      const measure = () => {
        const b = st.getBoundingClientRect();
        W = b.width;
        H = b.height;
        st.style.setProperty('--stage-w', W + 'px');
        lenses.forEach((l) => (l.r = l.el.offsetWidth / 2));
      };
      measure();
      lenses.forEach((l, i) => {
        l.x = W * (i === 0 ? 0.3 : 0.72);
        l.y = H * 0.5;
      });
      const place = () =>
        lenses.forEach((l) => {
          l.setX(l.x - l.r);
          l.setY(l.y - l.r);
          l.setCX(-(l.x - l.r));
          l.setCY(-(l.y - l.r));
        });
      place();
      const ro = new ResizeObserver(() => {
        measure();
        place();
      });
      ro.observe(st);

      const pointer = { x: W / 2, y: H / 2 };
      let lastMove = -1e9;
      let nx = 0;
      let ny = 0;

      const wraps = gsap.utils.toArray<HTMLElement>('.stk', hero);
      const PULL_R = 260;
      const par = wraps.map((w) => ({
        w,
        drag: w.querySelector<HTMLElement>('.stk__drag')!,
        depth: Number(w.dataset.depth) * 1.6,
        dragging: false,
        x: gsap.quickTo(w, 'x', { duration: 0.5, ease: 'power3' }),
        y: gsap.quickTo(w, 'y', { duration: 0.5, ease: 'power3' }),
      }));

      const onLeaveWindow = () =>
        par.forEach((p) => {
          if (p.dragging) return;
          p.x(0);
          p.y(0);
        });
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const b = st.getBoundingClientRect();
        pointer.x = e.clientX - b.left;
        pointer.y = e.clientY - b.top;
        lastMove = performance.now();
        if (reduced) return;
        nx = (e.clientX / window.innerWidth - 0.5) * 2;
        ny = (e.clientY / window.innerHeight - 0.5) * 2;
        const host = par[0].w.offsetParent!.getBoundingClientRect();
        par.forEach((p) => {
          if (p.dragging) return;
          const cx = host.left + p.w.offsetLeft + p.w.offsetWidth / 2 + Number(gsap.getProperty(p.drag, 'x'));
          const cy = host.top + p.w.offsetTop + p.w.offsetHeight / 2 + Number(gsap.getProperty(p.drag, 'y'));
          const vx = e.clientX - cx;
          const vy = e.clientY - cy;
          const d = Math.hypot(vx, vy);
          const k = d < PULL_R ? (1 - d / PULL_R) * 0.22 : 0;
          const lim = gsap.utils.clamp(-30, 30);
          p.x(-nx * p.depth + lim(vx * k));
          p.y(-ny * p.depth + lim(vy * k));
        });
      };
      window.addEventListener('pointermove', onMove);
      document.documentElement.addEventListener('mouseleave', onLeaveWindow);

      let visible = true;
      const amb: gsap.core.Tween[] = [];
      const vis = ScrollTrigger.create({
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (s) => {
          visible = s.isActive;
          amb.forEach((t) => t.paused(!s.isActive));
        },
      });

      const tick = (time: number, delta: number) => {
        if (!visible) return;
        const idle = performance.now() - lastMove > 2500;
        lenses.forEach((l) => {
          const tx = idle ? W * (0.5 + 0.4 * Math.sin(time * 0.37 + l.phase)) : pointer.x + l.off.x * l.r;
          const ty = idle ? H * (0.5 + 0.42 * Math.sin(time * 0.53 + l.phase * 1.4)) : pointer.y + l.off.y * l.r;
          const f = 1 - Math.pow(1 - l.k, delta / 16.67);
          l.x += (Math.min(Math.max(tx, 0), W) - l.x) * f;
          l.y += (Math.min(Math.max(ty, 0), H) - l.y) * f;
        });
        place();
      };
      if (!reduced) gsap.ticker.add(tick);

      // Magnetic CTA
      const zoneEl = zone.current!;
      const mag = zoneEl.firstElementChild as HTMLElement;
      const mx = gsap.quickTo(mag, 'x', { duration: 0.6, ease: 'power3' });
      const my = gsap.quickTo(mag, 'y', { duration: 0.6, ease: 'power3' });
      const onMag = (e: PointerEvent) => {
        if (reduced || e.pointerType !== 'mouse') return;
        const b = zoneEl.getBoundingClientRect();
        mx((e.clientX - (b.left + b.width / 2)) * 0.35);
        my((e.clientY - (b.top + b.height / 2)) * 0.35);
      };
      const offMag = () => {
        mx(0);
        my(0);
      };
      zoneEl.addEventListener('pointermove', onMag);
      zoneEl.addEventListener('pointerleave', offMag);

      // Ambient sticker motion
      if (!reduced) {
        amb.push(
          registerAmbient(gsap.fromTo('[data-anim="swing"]', { rotate: -6 }, { rotate: 6, duration: 2.1, ease: 'sine.inOut', yoyo: true, repeat: -1, svgOrigin: '60 24' })),
          registerAmbient(gsap.fromTo('[data-anim="snip-a"]', { rotate: 5 }, { rotate: -4, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 1.6, svgOrigin: '70 72' })),
          registerAmbient(gsap.fromTo('[data-anim="snip-b"]', { rotate: -5 }, { rotate: 4, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 1.6, svgOrigin: '70 72' })),
          registerAmbient(gsap.fromTo('[data-anim="sway"]', { rotate: -5, y: -3 }, { rotate: 5, y: 3, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '0% 70%' })),
          registerAmbient(gsap.to('[data-anim="spin"]', { rotate: 360, duration: 16, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })),
          registerAmbient(gsap.to('[data-anim="spin-slow"]', { rotate: 360, duration: 26, ease: 'none', repeat: -1, svgOrigin: '60 60' })),
        );
      }

      // Drag + throw
      const dragEls = gsap.utils.toArray<HTMLElement>('.stk__drag', hero);
      const noNative = (e: Event) => e.preventDefault();
      dragEls.forEach((d) => {
        d.addEventListener('mousedown', noNative);
        d.addEventListener('dragstart', noNative);
      });
      hero.addEventListener('selectstart', noNative);
      let z = 20;
      Draggable.create(dragEls, {
        type: 'x,y',
        bounds: hero,
        inertia: !reduced,
        zIndexBoost: false,
        onPress() {
          const press = par.find((p) => p.drag === this.target);
          if (press) press.dragging = true;
          (this.target as HTMLElement).closest<HTMLElement>('.stk')!.style.zIndex = String(++z);
          (this.target as HTMLElement).classList.add('is-dragging');
          gsap.to(this.target, { scale: 1.07, duration: 0.25, ease: 'power3.out' });
        },
        onDrag() {
          const vx = InertiaPlugin.getVelocity(this.target, 'x') as number;
          gsap.to(this.target, { rotation: gsap.utils.clamp(-14, 14, vx / 90), duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
        },
        onRelease() {
          const press = par.find((p) => p.drag === this.target);
          if (press) press.dragging = false;
          (this.target as HTMLElement).classList.remove('is-dragging');
          gsap.to(this.target, { scale: 1, rotation: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
        },
      });

      return () => {
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
        zoneEl.removeEventListener('pointermove', onMag);
        zoneEl.removeEventListener('pointerleave', offMag);
        dragEls.forEach((d) => {
          d.removeEventListener('mousedown', noNative);
          d.removeEventListener('dragstart', noNative);
        });
        hero.removeEventListener('selectstart', noNative);
        gsap.ticker.remove(tick);
        ro.disconnect();
        vis.kill();
      };
    },
    { scope: root },
  );

  return (
    <section id="hero" ref={root} className="hero" data-tone="paper">
      <div className="hero__dots" aria-hidden="true" />

      <div className="hero__meta label">
        <span>(Portfolio — 2026)</span>
        <span>Design · Product · Fashion</span>
        {/* <span className="hero__booking">
          <i className="hero__dot" aria-hidden="true" /> Booking Jan 2027
        </span> */}
      </div>

      <div ref={stage} className="hero__stage">
        <h1 className="hero__name" aria-label="Maya Laurent">
          <Name />
        </h1>
        {/* <div className="lens lens--primary" aria-hidden="true">
          <div className="lens__copy"><Name /></div>
        </div>
        <div className="lens lens--secondary" aria-hidden="true">
          <div className="lens__copy"><Name /></div>
        </div> */}
      </div>

      <div className="hero__stickers" aria-hidden="true">
        {STICKERS.map((s) => (
          <div key={s.id} className={`stk stk--${s.id}`} data-depth={s.depth}>
            <div className="stk__drag" data-cursor="Drag">
              <div className="stk__inner" data-anim={s.anim || undefined}>{s.node}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero__bottom">
        <p className="hero__lead">
          Experience <em>designer</em> creating thoughtful, expressive pieces from first sketch to final stitch.
        </p>
        <div ref={zone} className="magnet">
          <div>
            <Button
              href={`${import.meta.env.BASE_URL}VKey_resume%2010.26.pdf`}
              download="VKey_resume 10.26.pdf"
              label="See My Resume"
              arrow="down"
              variant="solid"
            />
          </div>
        </div>
        <span className="hero__cue label" aria-hidden="true">
          <span className="hero__cue-line" /> Scroll
        </span>
      </div>
    </section>
  );
}
