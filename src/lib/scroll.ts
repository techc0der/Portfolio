import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

/** Starts smooth scrolling and keeps it in step with ScrollTrigger. Returns a cleanup. */
export function startScroll() {
  if (reducedMotion()) return () => {};
  const instance = new Lenis();
  lenis = instance;
  const tick = (time: number) => instance.raf(time * 1000);
  instance.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    lenis = null;
  };
}

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.3, force: true });
  else target.scrollIntoView();
}

export const lockScroll = () => lenis?.stop();
export const unlockScroll = () => lenis?.start();
