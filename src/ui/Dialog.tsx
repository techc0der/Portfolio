import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { lockScroll, unlockScroll } from '../lib/scroll';

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}

/** Native modal dialog: focus trap, Escape and focus return come from the browser. */
export default function Dialog({ open, onClose, label, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    lockScroll();
    return () => {
      dialog.close();
      unlockScroll();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className={`text-fg ${className}`}
    >
      <div className="relative min-h-full p-6 sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-page/70 hover:bg-tape hover:text-black"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
