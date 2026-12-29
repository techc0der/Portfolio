import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}

export default function Section({ id, title, lead, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <header data-reveal className="mb-12">
        <h2 id={`${id}-title`} className="font-drip text-[clamp(1.6rem,5vw,3.25rem)] leading-normal">{title}</h2>
        {lead && <p className="mt-3 max-w-2xl text-lg text-soft">{lead}</p>}
      </header>
      {children}
    </section>
  );
}
