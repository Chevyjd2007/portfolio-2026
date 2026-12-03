import { useLayoutEffect, useRef } from 'react';
import { useLisbonTime } from '../lib/clock';
import { scrollToTarget } from '../lib/smooth';
import Button from '../components/Button';

export default function Footer() {
  const time = useLisbonTime();
  const wrap = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const fit = () => {
      const w = wrap.current!;
      const m = mark.current!;
      m.style.fontSize = '100px';
      const natural = m.scrollWidth;
      m.style.fontSize = (100 * w.clientWidth) / natural + 'px';
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap.current!);
    document.fonts.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return (
    <footer id="footer" className="footer" data-tone="ink">
      <div className="footer__row label">
        <p>© 2026 Josias Chevalier. Made by hand, mostly.</p>
        <p className="footer__time" aria-label={`Lisbon local time ${time}`}>
          <span aria-hidden="true">New York, ET — {time} <i className="footer__dot" /></span>
        </p>
        <Button label="Back to top" arrow="up" onClick={() => scrollToTarget(0)} />
      </div>
      <div ref={wrap} className="footer__mark" aria-hidden="true">
        <p ref={mark}>
          <b>Victoria</b> <i>Key</i>®
        </p>
      </div>
    </footer>
  );
}
