import { useEffect, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronsUpDown } from 'lucide-react';
import { load, save, useTheme } from '../lib/theme';

const MIN = 5;
const MAX = 95;
const clamp = (value: number) => Math.min(MAX, Math.max(MIN, value));

/**
 * The half-and-half theme. The page itself stays dark, and a fixed sheet below the line
 * inverts what is behind it. Pictures sit above the sheet (class `keep-color`).
 */
export default function SplitLine() {
  const active = useTheme() === 'split';
  const [at, setAt] = useState(() => clamp(Number(load('split')) || 50));

  useEffect(() => {
    document.documentElement.style.setProperty('--split', `${at}vh`);
    save('split', String(at));
  }, [at]);

  if (!active) return null;

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.focus({ preventScroll: true });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) setAt(clamp((e.clientY / window.innerHeight) * 100));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowUp: at - 2, ArrowDown: at + 2, PageUp: at - 10, PageDown: at + 10, Home: MIN, End: MAX }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setAt(clamp(next));
  };

  return (
    <>
      <div aria-hidden className="split-sheet pointer-events-none fixed inset-x-0 bottom-0 top-(--split) z-20" />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Move the line between dark and light"
        aria-orientation="vertical"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={Math.round(at)}
        aria-valuetext={`${Math.round(at)}% dark`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
        className="split-line fixed inset-x-0 top-(--split) z-[60] flex h-3 -translate-y-1/2 touch-none items-center justify-end"
      >
        <span className="absolute inset-x-0 h-1 bg-tape" />
        <span className="split-knob relative mr-3 grid size-12 shrink-0 place-items-center rounded-full border-4 border-black bg-tape text-black sm:mr-6">
          <ChevronsUpDown size={22} aria-hidden />
        </span>
      </div>
    </>
  );
}
