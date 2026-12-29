import { useEffect, useState, type MouseEvent } from 'react';
import { Menu } from 'lucide-react';
import { navItems, person } from '../data';
import { scrollToId } from '../lib/scroll';
import Dialog from '../ui/Dialog';
import ThemeToggle from '../ui/ThemeToggle';

const clock = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
});

export default function Navbar() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);

  // Out of the way while scrolling down, back as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 6) return;
      setHidden(now > last && now > 120);
      last = now;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Wait for the menu to close, which releases the scroll lock.
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-page/85 px-5 py-4 backdrop-blur transition-transform duration-300 focus-within:translate-y-0 sm:px-8 lg:px-10 xl:px-20 lg:py-6 ${
        hidden ? '-translate-y-full' : ''
      }`}
    >
      <div className="flex items-center gap-2">
      <ThemeToggle />
      <a href="#home" onClick={go('home')} className="flex min-h-11 items-center gap-3 text-lg md:hidden lg:flex" aria-label="Sandip Suthar, back to top">
        <span aria-hidden className="tabular-nums">{time}</span>
        <span aria-hidden className="hidden text-soft lg:inline">Ahmedabad</span>
      </a>
      </div>

      <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={go(item.id)} className="font-semibold transition-colors hover:text-good">
            {item.label}
          </a>
        ))}
        <a href={person.resume} download className="rounded-full bg-fg px-5 py-2 font-semibold text-page transition-colors hover:bg-tape hover:text-black">
          Resume
        </a>
      </nav>

      <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="grid size-11 place-items-center md:hidden">
        <Menu />
      </button>

      {/* The header sits above the page's sheet, so it carries its own. */}
      <div aria-hidden className="split-sheet pointer-events-none absolute inset-x-0 bottom-0 top-(--split) hidden [html.split_&]:block" />

      <Dialog open={open} onClose={() => setOpen(false)} label="Menu" className="m-0 h-dvh max-h-none w-screen max-w-none bg-page">
        <nav aria-label="Mobile" className="flex flex-col gap-6 pt-14">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={go(item.id)} className="font-drip text-2xl leading-relaxed hover:text-accent">
              {item.label}
            </a>
          ))}
          <a href={person.resume} download className="mt-4 self-start rounded-full bg-tape px-6 py-3 text-lg font-bold text-black">
            Download resume
          </a>
        </nav>
      </Dialog>
    </header>
  );
}
