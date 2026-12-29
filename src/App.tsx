import { useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import About from './components/About';
import Marquee from './components/Marquee';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './ui/Cursor';
import SplitLine from './ui/SplitLine';
import { reducedMotion, startScroll } from './lib/scroll';

export default function App() {
  useEffect(() => startScroll(), []);

  // Any element marked `data-reveal` fades up once as it enters the screen.
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.set('[data-reveal]', { y: 40, autoAlpha: 0 });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => {
        // After a jump down the page, skipped items appear at once instead of queueing ahead.
        const passed = els.filter((el) => el.getBoundingClientRect().bottom < 0);
        const visible = els.filter((el) => !passed.includes(el));
        if (passed.length) gsap.set(passed, { y: 0, autoAlpha: 1, clearProps: 'transform' });
        if (visible.length) gsap.to(visible, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' });
      },
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <Cursor />
      <SplitLine />
      <Navbar />
      <main>
        <HeroSection />
        <About />
        <Marquee />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
