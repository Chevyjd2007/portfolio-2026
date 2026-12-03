import type { gsap } from './gsap';

type Anim = gsap.core.Animation;

const params = new URLSearchParams(window.location.search);
let lite = params.has('lite');
const ambient: Anim[] = [];

export const isLite = () => lite;

/** Register a decorative, endlessly looping tween so the watchdog can switch it off. */
export function registerAmbient<T extends Anim>(anim: T): T {
  if (lite) anim.kill();
  else ambient.push(anim);
  return anim;
}

function enable() {
  lite = true;
  document.documentElement.classList.add('lite');
  document.documentElement.classList.remove('has-cursor');
  ambient.splice(0).forEach((a) => a.kill());
  window.dispatchEvent(new Event('lite'));
}

/** ?lite forces light mode, ?full disables the watchdog, otherwise the first ~100 frames decide. */
export function initPerf() {
  if (lite) {
    document.documentElement.classList.add('lite');
    return;
  }
  if (params.has('full')) return;

  let last = 0;
  let skipped = 0;
  let n = 0;
  let sum = 0;
  const loop = (t: number) => {
    if (document.hidden) {
      last = 0;
    } else if (last) {
      if (skipped < 8) skipped++;
      else {
        sum += t - last;
        n++;
      }
    }
    last = t;
    if (n >= 100) {
      if (sum / n > 42) enable();
      return;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
