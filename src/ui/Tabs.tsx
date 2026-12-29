import type { KeyboardEvent } from 'react';

interface Props {
  items: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}

/** Tab row with arrow-key support. Pair with a panel whose id is `panel-<id>`. */
export default function Tabs({ items, value, onChange, label }: Props) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const at = items.findIndex((item) => item.id === value);
    const next = items[(at + step + items.length) % items.length];
    onChange(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls={`panel-${item.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.id)}
            className={`min-h-11 rounded-full border px-5 text-base font-semibold transition-colors ${
              active ? 'keep-color border-tape bg-tape text-black' : 'border-line text-soft hover:border-fg hover:text-fg'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
