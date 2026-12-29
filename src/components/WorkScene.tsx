import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { WorkArt } from '../data';
import { reducedMotion } from '../lib/scroll';

type Timeline = gsap.core.Timeline;

interface Scene {
  bg: string;
  draw: ReactNode;
  /** Adds the looping motion. Without it the drawing is a complete still image. */
  animate: (tl: Timeline) => void;
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const box = { transformOrigin: '50% 50%' };

const scenes: Record<WorkArt, Scene> = {
  // Many small queries collapse into one.
  merge: {
    bg: '#39ff5a',
    draw: (
      <>
        {range(30).map((i) => (
          <rect key={i} className="q" x={34 + (i % 5) * 28} y={50 + Math.floor(i / 5) * 28} width="19" height="19" rx="5" />
        ))}
        <path d="M190 130h42m-14-14l14 14-14 14" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <g className="one">
          <path d="M262 78v104c0 14 24 24 52 24s52-10 52-24V78z" />
          <ellipse cx="314" cy="78" rx="52" ry="22" fill="#fde047" stroke="#000" strokeWidth="6" />
          <path d="M262 114c0 14 24 24 52 24s52-10 52-24M262 148c0 14 24 24 52 24s52-10 52-24" fill="none" stroke="#39ff5a" strokeWidth="5" />
        </g>
      </>
    ),
    animate: (tl) => tl
      .to('.q', { x: (i) => 280 - (i % 5) * 28, y: (i) => 70 - Math.floor(i / 5) * 28, scale: 0.2, opacity: 0, duration: 0.9, stagger: 0.035, ease: 'power2.in' }, 0.6)
      .to('.one', { scale: 1.1, duration: 0.18, yoyo: true, repeat: 5, ...box }, 1.4)
      .to('.q', { x: 0, y: 0, scale: 1, duration: 0 }, 3.4)
      .to('.q', { opacity: 1, duration: 0.4, stagger: 0.01 }, 3.5),
  },

  // Import control panel: jobs run one after another.
  panel: {
    bg: '#ff6b35',
    draw: (
      <>
        <rect x="46" y="34" width="308" height="192" rx="16" />
        {[70, 88, 106].map((x) => <circle key={x} cx={x} cy="56" r="5" fill="#fff" />)}
        {range(3).map((i) => (
          <g key={i} transform={`translate(70 ${86 + i * 44})`}>
            <circle cx="12" cy="14" r="12" fill="#2b2b30" />
            <circle className="done" cx="12" cy="14" r="12" fill="#39ff5a" />
            <path className="done" d="M6 14l4 5 8-10" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="40" y="5" width="220" height="18" rx="9" fill="#2b2b30" />
            <rect className="bar" x="40" y="5" width="220" height="18" rx="9" fill="#fde047" />
          </g>
        ))}
      </>
    ),
    animate: (tl) => {
      tl.set('.done', { opacity: 0 }, 0).set('.bar', { attr: { width: 18 } }, 0);
      gsap.utils.toArray<Element>('.bar').forEach((bar, i) => {
        const at = 0.3 + i * 1.1;
        tl.to(bar, { attr: { width: 220 }, duration: 1, ease: 'power1.inOut' }, at)
          .to(gsap.utils.toArray<Element>('.done').slice(i * 2, i * 2 + 2), { opacity: 1, duration: 0.2 }, at + 1);
      });
      tl.to({}, { duration: 1.4 });
    },
  },

  // Messages wait in the database, then go out once each.
  queue: {
    bg: '#ff5fd2',
    draw: (
      <>
        <path d="M30 170h340" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 14" />
        {range(4).map((i) => (
          <g key={i} className="mail">
            <g transform={`translate(${36 + i * 90} 116)`}>
              <rect width="58" height="40" rx="7" fill="#fff" stroke="#000" strokeWidth="5" />
              <path d="M5 7l24 18L53 7" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        ))}
        <g className="gate">
          <path d="M154 70v104c0 13 20 22 46 22s46-9 46-22V70z" />
          <ellipse cx="200" cy="70" rx="46" ry="19" fill="#fde047" stroke="#000" strokeWidth="6" />
          <path d="M178 132l15 17 30-34" fill="none" stroke="#39ff5a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>
    ),
    animate: (tl) => tl
      .fromTo('.mail', { x: 0 }, { x: 90, duration: 1.1, ease: 'power2.inOut' }, 0.2)
      .fromTo('.mail:nth-of-type(4)', { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0.4)
      .fromTo('.mail:nth-of-type(1)', { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0)
      .to('.gate', { scaleX: 1.08, scaleY: 0.95, duration: 0.2, yoyo: true, repeat: 1, ...box }, 0.7),
  },

  // Requests reach the server; a bad one bounces off; the health check keeps beating.
  server: {
    bg: '#fde047',
    draw: (
      <>
        <path d="M40 92h200" stroke="#000" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
        <circle className="ok" cx="60" cy="92" r="10" />
        <circle className="ok" cx="96" cy="92" r="10" />
        <circle className="bad" cx="60" cy="128" r="10" fill="#e11d48" />
        <path className="shield" d="M168 58l34 12v32c0 24-15 38-34 46-19-8-34-22-34-46V70z" fill="#fff" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
        <path d="M153 102l11 12 20-24" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        {range(3).map((i) => (
          <g key={i} transform={`translate(248 ${42 + i * 42})`}>
            <rect width="116" height="34" rx="8" />
            <circle className="led" cx="18" cy="17" r="6" fill="#39ff5a" />
            <path d="M56 17h44" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        <path className="beat" d="M36 206h84l14-26 20 46 16-34 10 14h184" pathLength="1" strokeDasharray="1" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    animate: (tl) => tl
      .fromTo('.beat', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: 'none' }, 0)
      .to('.ok', { x: 180, duration: 1.2, stagger: 0.3, ease: 'power1.inOut' }, 0.1)
      .to('.bad', { x: 62, y: -14, duration: 0.7, ease: 'power2.in' }, 0.3)
      .to('.shield', { x: 5, duration: 0.07, yoyo: true, repeat: 3 }, 1)
      .to('.bad', { x: -10, y: 50, opacity: 0, duration: 0.6, ease: 'power2.out' }, 1)
      .to('.led', { opacity: 0.25, duration: 0.15, stagger: 0.12, yoyo: true, repeat: 3 }, 1.2)
      .to('.ok', { opacity: 0, duration: 0.2 }, 2)
      .to({}, { duration: 0.8 }),
  },

  // Report table: rows fill in, then the new profit column rises.
  table: {
    bg: '#8b7bff',
    draw: (
      <>
        <rect x="40" y="32" width="320" height="196" rx="14" fill="#fff" stroke="#000" strokeWidth="6" />
        <path d="M43 46c0-8 4-11 11-11h292c7 0 11 3 11 11v24H43z" />
        {range(4).map((r) => (
          <g key={r} className="row">
            {[62, 134, 206].map((x, c) => (
              <rect key={x} x={x} y={88 + r * 33} width={[50, 38, 46][(r + c) % 3]} height="12" rx="6" fill="#b4b4bd" />
            ))}
          </g>
        ))}
        {[24, 44, 34, 62].map((w, r) => (
          <rect key={r} className="col" x="276" y={84 + r * 33} width={w} height="20" rx="5" fill="#ff5fd2" stroke="#000" strokeWidth="4" />
        ))}
      </>
    ),
    animate: (tl) => tl
      .from('.row', { opacity: 0, x: -24, duration: 0.4, stagger: 0.18, ease: 'power2.out' }, 0.2)
      .from('.col', { scaleX: 0, transformOrigin: '0% 50%', duration: 0.5, stagger: 0.15, ease: 'back.out(2)' }, 1.1)
      .to({}, { duration: 2 }),
  },
};

export default function WorkScene({ kind }: { kind: WorkArt }) {
  const ref = useRef<SVGSVGElement>(null);
  const { bg, draw, animate } = scenes[kind];

  // Loops only while on screen.
  useGSAP(() => {
    if (reducedMotion()) return;
    animate(gsap.timeline({
      repeat: -1,
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 5%', toggleActions: 'play pause resume pause' },
    }));
  }, { scope: ref });

  return (
    <svg ref={ref} viewBox="0 0 400 260" aria-hidden className="block h-auto w-full rounded-2xl" style={{ background: bg }}>
      {draw}
    </svg>
  );
}
