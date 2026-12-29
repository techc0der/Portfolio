import { person } from '../data';
import { scrollToId } from '../lib/scroll';

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-8 text-soft sm:px-8">
      <p>© {new Date().getFullYear()} {person.name}</p>
      <button type="button" onClick={() => scrollToId('home')} className="min-h-11 font-semibold hover:text-fg">Back to top</button>
    </footer>
  );
}
