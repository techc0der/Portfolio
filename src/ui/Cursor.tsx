import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { reducedMotion } from '../lib/scroll';

const usable = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion();

/** Follows the mouse. Any element with `data-cursor="text"` turns it into a label. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled] = useState(usable);
  const [label, setLabel] = useState('');
  const [link, setLink] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.add('no-cursor');
      return () => document.documentElement.classList.remove('no-cursor');
    }
    gsap.set(ref.current, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(ref.current, 'x', { duration: 0.25, ease: 'power2.out' });
    const y = gsap.quickTo(ref.current, 'y', { duration: 0.25, ease: 'power2.out' });
    const move = (e: MouseEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = e.target as Element;
      setLabel(target.closest('[data-cursor]')?.getAttribute('data-cursor') ?? '');
      setLink(!!target.closest('a, button, input, textarea'));
      gsap.set(ref.current, { autoAlpha: 1 });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden
      className={`cursor pointer-events-none invisible fixed left-0 top-0 z-[100] flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-[width,height,background-color] duration-200 ${
        label ? 'h-11 w-40 bg-fg font-bold text-page' : link ? 'size-10 bg-tape/60' : 'size-5 bg-fg'
      }`}
    >
      {label && <><img src="/image/eyes.png" alt="" className="h-5" />{label}</>}
    </div>
  );
}
