import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import MyArrowSvg from '../SVG/MyArrowSvg';
import { reducedMotion, scrollToId } from '../lib/scroll';

const INTRO =
  'Hi, I’m Sandip Suthar, a full stack developer. I build web applications with React, Node.js, NestJS and MongoDB, from the database query to the screen you click.';

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.timeline({
      scrollTrigger: { trigger: root.current, start: 'top top', end: '+=150%', pin: true, scrub: 1 },
    })
      .to('.hero-hint', { autoAlpha: 0, duration: 0.4 }, 0)
      .to('.hero-head', { scale: 0.8, y: -220, autoAlpha: 0, duration: 2 }, 0)
      .fromTo('.hero-word', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.6 }, 1.4)
      .to({}, { duration: 1 });
  }, { scope: root });

  return (
    <section id="home" ref={root} className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 motion-reduce:gap-12 motion-reduce:py-28">
      <h1 className="sr-only">Sandip Suthar, MERN developer</h1>

      <div className="hero-head hero-type flex flex-col items-center font-drip">
        <div className="group relative">
          <button
            type="button"
            aria-label="See my work"
            data-cursor="See My Work"
            onClick={() => scrollToId('projects')}
            className="peer block transition-[filter,background-color] duration-300 lg:hover:bg-tape/50 lg:hover:blur-[8px]"
          >
            MERN
          </button>
          <div className="corners pointer-events-none absolute -left-40 -top-8 hidden w-[22rem] bg-page/70 p-3 font-hand text-base font-normal italic leading-6 opacity-0 transition-all duration-300 peer-hover:translate-x-6 peer-hover:opacity-100 lg:block">
            MongoDB, Express.js, React and Node.js: one language, JavaScript, all the way from the database to the browser.
            <MyArrowSvg size={110} className="absolute -right-32 -top-6" />
          </div>
        </div>

        <div aria-hidden className="flex items-center">
          <span>DEVEL</span>
          <span className="corners mx-[.12em] block h-[.92em] w-[1.8em]">
            <video
              src="/video/headerVideo.mp4"
              autoPlay={!reducedMotion()}
              muted
              loop
              playsInline
              className="size-full rounded-[.22em] object-cover object-left-top transition-[border-radius] duration-300 hover:rounded-none"
            />
          </span>
          <span>PE</span>
          <span className="group relative ml-[.08em] block">
            <i className="absolute left-0 top-[.17em] h-[.06em] w-0 bg-fg transition-all duration-300 group-hover:-left-[.12em] group-hover:w-[.5em]" />
            <i className="absolute left-0 top-[.32em] h-[.06em] w-0 bg-fg transition-all duration-300 group-hover:-left-[.18em] group-hover:w-[.5em]" />
            <img src="/image/rupee.webp" alt="" className="h-[1.12em] w-[.92em] max-w-none" />
          </span>
        </div>

        <p className="mt-8 text-center font-hand text-lg font-normal leading-8 text-soft sm:text-xl">
          Sandip Suthar, full stack developer in Ahmedabad
        </p>
      </div>

      <p className="pointer-events-none absolute inset-x-0 mx-auto max-w-5xl px-6 text-center font-hand text-[clamp(1.4rem,3.4vw,2.6rem)] font-light leading-[1.5] motion-reduce:static">
        {INTRO.split(' ').map((word, i) => (
          <span key={i}><span className="hero-word inline-block motion-safe:opacity-0">{word}</span>{' '}</span>
        ))}
      </p>

      <button
        type="button"
        onClick={() => scrollToId('about')}
        className="hero-hint absolute bottom-8 flex flex-col items-center gap-2 text-base"
      >
        Scroll
        <span className="h-8 w-0.5 animate-bounce bg-fg" />
      </button>
    </section>
  );
}
