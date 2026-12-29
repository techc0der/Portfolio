import Section from '../ui/Section';
import Traits from './Traits';
import { stats } from '../data';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div data-reveal className="corners mx-auto w-full max-w-md">
          <div className="keep-color overflow-hidden rounded-3xl bg-tape pt-8">
            <img src="/image/sandip.webp" width={720} height={975} loading="lazy" alt="Low-poly portrait of Sandip Suthar" className="mx-auto h-auto w-[92%]" />
          </div>
        </div>
        <div data-reveal className="space-y-5 text-lg leading-relaxed text-soft">
          <p className="text-2xl font-semibold leading-snug text-fg sm:text-3xl">
            I like finding out why something is slow, and then making it fast.
          </p>
          <p>
            I work at Webworks Solution, where I started as an intern and moved to full-time after six months.
            My days go into a financial advisory CRM and an AI business-card scanner: APIs, reports, imports and
            the React screens on top of them.
          </p>
          <p>
            I studied Computer Science Engineering at Indus University. I’m open to MERN, backend and full stack roles.
          </p>
        </div>
      </div>

      <Traits />

      <dl className="mt-16 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} data-reveal className="flex flex-col rounded-2xl border border-line bg-panel p-6">
            <dt className="order-2 mt-2 text-lg font-semibold">{stat.label}</dt>
            <dd className="order-1 text-4xl font-bold text-accent">{stat.value}</dd>
            <dd className="order-3 text-base text-soft">{stat.hint}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
