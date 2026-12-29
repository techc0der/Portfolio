import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';
import { setTheme, useTheme, type Theme } from '../lib/theme';

const SplitIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.5 12a8.5 8.5 0 0 0 17 0z" fill="currentColor" />
  </svg>
);

const options: { id: Theme; label: string; icon: React.ReactNode }[] = [
  { id: 'dark', label: 'Dark theme', icon: <IoMoonOutline className="size-6" aria-hidden /> },
  { id: 'light', label: 'Light theme', icon: <IoSunnyOutline className="size-6" aria-hidden /> },
  { id: 'split', label: 'Half dark, half light theme', icon: <SplitIcon /> },
];

export default function ThemeToggle() {
  const theme = useTheme();
  return (
    <div role="group" aria-label="Theme" className="-ml-2.5 flex">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          title={option.label}
          aria-label={option.label}
          aria-pressed={theme === option.id}
          onClick={() => setTheme(option.id)}
          className={`grid h-11 w-10 place-items-center transition-colors hover:text-accent ${theme === option.id ? 'text-accent' : 'text-soft'}`}
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
}
