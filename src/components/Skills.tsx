import { useState } from 'react';
import Section from '../ui/Section';
import Tabs from '../ui/Tabs';
import { skillGroups } from '../data';

export default function Skills() {
  const [active, setActive] = useState(skillGroups[0].id);

  return (
    <Section id="skills" title="Skills" lead="What I use at work and in my own projects.">
      <div data-reveal>
        <Tabs items={skillGroups} value={active} onChange={setActive} label="Skill groups" />
        {/* All panels share one grid cell, so switching tabs never moves the page. */}
        <div className="mt-8 grid">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              id={`panel-${group.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${group.id}`}
              className={`[grid-area:1/1] transition-opacity duration-300 ${group.id === active ? 'opacity-100' : 'invisible opacity-0'}`}
            >
              <p className="text-lg text-soft">{group.note}</p>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[clamp(1.5rem,4vw,2.75rem)] font-bold leading-tight">
                {group.items.map((item) => (
                  <li key={item} className="transition-colors hover:text-accent">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
