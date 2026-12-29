import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { traits, type Trait } from '../data';
import { reducedMotion } from '../lib/scroll';

const BODY =
  'M30 110C30 50 62 24 100 24s70 26 70 86v58c0 12-18 12-18 0v-8c0-10-16-10-16 0v26c0 13-20 13-20 0v-22c0-10-16-10-16 0v10c0 12-18 12-18 0v-12c0-10-16-10-16 0v20c0 13-20 13-20 0v-16c0-10-16-10-16 0z';

const line = { fill: 'none', stroke: '#000', strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Each character has one habit: `extra` is what it wears, `animate` is what it does. */
const looks: Record<Trait, { color: string; mouth: string; extra: ReactNode; animate: (tl: gsap.core.Timeline) => void }> = {
  curious: {
    color: '#39ff5a',
    mouth: 'M92 128h16',
    extra: (
      <g className="prop">
        <circle cx="122" cy="92" r="27" fill="#fff" fillOpacity=".35" stroke="#000" strokeWidth="6" />
        <path d="M142 112l26 28" {...line} strokeWidth="10" />
      </g>
    ),
    // Searches with the magnifier.
    animate: (tl) => tl
      .to('.prop', { x: -44, duration: 0.9, ease: 'power2.inOut' }, 0.6)
      .to('.prop', { x: -24, y: 36, duration: 0.7, ease: 'power2.inOut' }, 2)
      .to('.prop', { x: 0, y: 0, duration: 0.8, ease: 'power2.inOut' }, 3.2),
  },
  careful: {
    color: '#fde047',
    mouth: 'M88 128q12 8 24 0',
    extra: (
      <g className="prop">
        <rect x="55" y="72" width="42" height="38" rx="12" {...line} />
        <rect x="103" y="72" width="42" height="38" rx="12" {...line} />
        <path d="M97 88h6" {...line} />
      </g>
    ),
    // Pushes the glasses back up for a second look.
    animate: (tl) => tl
      .to('.prop', { y: 14, rotation: 3, transformOrigin: '50% 50%', duration: 1.4, ease: 'power1.in' }, 0.6)
      .to('.prop', { y: 0, rotation: 0, duration: 0.25, ease: 'back.out(3)' }, 2.4)
      .to('.body', { y: -6, duration: 0.18, yoyo: true, repeat: 1 }, 2.4)
      .to({}, { duration: 1.2 }),
  },
  patient: {
    color: '#ff5fd2',
    mouth: 'M84 124q16 18 32 0',
    extra: (
      <>
        <path d="M32 96C32 40 62 12 100 12s68 28 68 84" {...line} stroke="currentColor" strokeWidth="8" />
        <rect x="18" y="82" width="24" height="42" rx="11" fill="currentColor" />
        <rect x="158" y="82" width="24" height="42" rx="11" fill="currentColor" />
      </>
    ),
    // Sways to music while the tests run.
    animate: (tl) => tl
      .fromTo('.body', { rotation: -5 }, { rotation: 5, transformOrigin: '50% 90%', duration: 1, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 0),
  },
  quick: {
    color: '#ff6b35',
    mouth: 'M84 120h32q-3 18-16 18t-16-18z',
    extra: (
      <>
        <path d="M37 72q63-22 126 0l3 14q-66-20-132 0z" />
        <path d="M160 74l26-10M161 80l24 8" {...line} stroke="currentColor" />
        <path className="dash" d="M4 96h18M0 124h22M6 152h14" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
    // Hops on the spot.
    animate: (tl) => tl
      .to('.body', { scaleY: 0.9, transformOrigin: '50% 100%', duration: 0.15 }, 0.5)
      .to('.body', { y: -20, scaleY: 1.04, duration: 0.25, ease: 'power2.out' })
      .to('.body', { y: 0, scaleY: 1, duration: 0.25, ease: 'power2.in' })
      .fromTo('.dash', { opacity: 1, x: 0 }, { opacity: 0, x: -12, duration: 0.5 }, 0.65)
      .set('.dash', { x: 0 })
      .to('.dash', { opacity: 1, duration: 0.4 })
      .to({}, { duration: 0.6 }),
  },
};

function Character({ id }: { id: Trait }) {
  const ref = useRef<SVGSVGElement>(null);
  const look = looks[id];

  useGSAP((_, contextSafe) => {
    const svg = ref.current;
    if (!svg || reducedMotion()) return;
    const scrollTrigger = () => ({ trigger: svg, start: 'top 95%', end: 'bottom 5%', toggleActions: 'play pause resume pause' });

    look.animate(gsap.timeline({ repeat: -1, scrollTrigger: scrollTrigger() }));
    gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: gsap.utils.random(0, 2), scrollTrigger: scrollTrigger() })
      .to('.eyes', { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 1 });

    // The eyes watch the pointer. On touch screens they follow the last tap.
    const x = gsap.quickTo('.pupils', 'x', { duration: 0.3 });
    const y = gsap.quickTo('.pupils', 'y', { duration: 0.3 });
    const watch = contextSafe!((e: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const angle = Math.atan2(e.clientY - (box.top + box.height * 0.44), e.clientX - (box.left + box.width / 2));
      x(Math.cos(angle) * 8);
      y(Math.sin(angle) * 8);
    });
    window.addEventListener('pointermove', watch);
    window.addEventListener('pointerdown', watch);
    return () => {
      window.removeEventListener('pointermove', watch);
      window.removeEventListener('pointerdown', watch);
    };
  }, { scope: ref });

  return (
    <svg ref={ref} viewBox="0 0 200 210" aria-hidden className="character h-auto w-full max-w-44 overflow-visible">
      <g className="body">
        <path d={BODY} fill={look.color} />
        <g className="eyes">
          <circle cx="78" cy="92" r="18" fill="#fff" />
          <circle cx="122" cy="92" r="18" fill="#fff" />
          <g className="pupils">
            <circle cx="78" cy="92" r="8" />
            <circle cx="122" cy="92" r="8" />
          </g>
        </g>
        <path d={look.mouth} {...line} fill={id === 'quick' ? '#000' : 'none'} />
        {look.extra}
      </g>
    </svg>
  );
}

export default function Traits() {
  return (
    <ul aria-label="How I work" className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
      {traits.map((trait) => (
        <li key={trait.id} data-reveal>
          <div className="keep-color"><Character id={trait.id} /></div>
          <h3 className="mt-5 text-2xl font-bold">{trait.title}</h3>
          <p className="mt-1 text-lg leading-snug text-soft">{trait.text}</p>
          <p className="mt-2 font-semibold text-accent">{trait.skill}</p>
        </li>
      ))}
    </ul>
  );
}
