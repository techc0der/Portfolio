import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { reducedMotion } from './scroll';

export type Theme = 'dark' | 'light' | 'split';

const root = document.documentElement;
const listeners = new Set<() => void>();

const read = (): Theme =>
  root.classList.contains('light') ? 'light' : root.classList.contains('split') ? 'split' : 'dark';

/** Saves a preference. If storage is blocked, it still applies for this visit. */
export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do.
  }
}

export function load(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setTheme(next: Theme) {
  const apply = () => {
    root.classList.remove('dark', 'light', 'split');
    root.classList.add(next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#ffffff' : '#000000');
    flushSync(() => listeners.forEach((notify) => notify()));
  };
  save('theme', next);
  // Cross-fades the whole page where the browser supports it.
  if ('startViewTransition' in document && !reducedMotion()) document.startViewTransition(apply);
  else apply();
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
};

export const useTheme = () => useSyncExternalStore(subscribe, read);
