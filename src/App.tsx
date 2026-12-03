import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { initSmoothScroll, scrollToTarget } from './lib/smooth';
import Grain from './components/Grain';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Preloader, { shouldPreload } from './components/Preloader';
import Hero from './sections/Hero';
import Ribbons from './sections/Ribbons';
import Intro from './sections/Intro';
import Work from './sections/Work';
import Archive from './sections/Archive';
import Experience from './sections/Experience';
import About from './sections/About';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import CaseStudy from './components/CaseStudy';

export default function App() {
  const [showPreloader, setShowPreloader] = useState(shouldPreload);
  const [ready, setReady] = useState(!showPreloader);
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const openCase = (i: number, trigger: HTMLElement) => {
    opener.current = trigger;
    setOpen(i);
  };
  const closeCase = () => {
    setOpen(null);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    const bg = [document.querySelector('main'), document.querySelector('.nav')];
    bg.forEach((el) => el?.toggleAttribute('inert', open !== null));
  }, [open]);

  useEffect(() => {
    const cleanup = initSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    return cleanup;
  }, []);

  return (
    <>
      {showPreloader ? <Preloader onReveal={() => setReady(true)} onDone={() => setShowPreloader(false)} /> : null}
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.focus({ preventScroll: true }); if (m) scrollToTarget(m); }}>
        Skip to content
      </a>
      <Grain />
      <Cursor />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero ready={ready} />
        {/* <Ribbons /> */}
        <Intro />
        <Experience />
        {/* <Work onOpen={openCase} /> */}
        {/* <Archive /> */}
        <About />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
      {open !== null ? <CaseStudy start={open} onClose={closeCase} /> : null}
    </>
  );
}
