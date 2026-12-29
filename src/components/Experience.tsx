import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Section from '../ui/Section';
import WorkScene from './WorkScene';
import { jobs, wins } from '../data';
import { reducedMotion } from '../lib/scroll';

export default function Experience() {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  // Each "after" bar starts as long as "before", then shrinks to its true length.
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.from('.win-bar', {
      width: '100%', duration: 1.6, stagger: 0.25, ease: 'power4.inOut',
      scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
    });
  }, { scope: root });

  // The yellow line beside the jobs grows as you read down.
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.from('.job-line', {
      scaleY: 0, ease: 'none',
      scrollTrigger: { trigger: list.current, start: 'top 60%', end: 'bottom 60%', scrub: 0.5 },
    });
  }, { scope: list });

  return (
    <Section id="experience" title="Experience" lead="Three numbers from work first, then the details.">
      <div ref={root} className="grid gap-10 md:grid-cols-3">
        {wins.map((win) => (
          <div key={win.unit}>
            <p className="text-3xl font-bold lg:text-4xl">
              <span className="text-soft">{win.before}</span>
              <span className="mx-2 text-soft" aria-label="down to">→</span>
              <span className="text-good">{win.after}</span>
            </p>
            <p className="mt-1 font-semibold">{win.unit}</p>
            <div aria-hidden className="my-4 space-y-1.5">
              <div className="h-2.5 bg-line" />
              <div className="win-bar h-2.5 min-w-1 bg-good" style={{ width: `${win.ratio * 100}%` }} />
            </div>
            <p className="text-soft">{win.text}</p>
          </div>
        ))}
      </div>

      <ol ref={list} className="relative mt-24 space-y-24 pl-6 sm:pl-10">
        <li aria-hidden className="absolute inset-y-0 left-0 m-0 w-1 bg-line">
          <span className="job-line block h-full w-full origin-top bg-tape" />
        </li>
        {jobs.map((job) => (
          <li key={job.role}>
            <div data-reveal>
              <h3 className="text-3xl font-bold">{job.role}</h3>
              <p className="mt-1 text-lg text-soft">{job.company}, {job.period}</p>
            </div>
            <div className="mt-10 space-y-16">
              {job.work.map((item) => (
                <article key={item.title} className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
                  <div data-reveal className="corners"><div className="keep-color"><WorkScene kind={item.art} /></div></div>
                  <div>
                    <div data-reveal>
                      <h4 className="text-2xl font-bold">{item.title}</h4>
                      <p className="mt-1 text-lg text-soft">{item.project}</p>
                    </div>
                    <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-accent">
                      {item.points.map((point) => <li key={point} data-reveal>{point}</li>)}
                    </ul>
                    <p data-reveal className="mt-5 font-semibold text-accent">{item.skills.join(', ')}</p>
                  </div>
                </article>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
