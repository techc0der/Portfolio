import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import Section from '../ui/Section';
import Dialog from '../ui/Dialog';
import ProjectCard from './ProjectCard';
import ProjectArt from './ProjectArt';
import { projects, type Project } from '../data';

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <Section id="projects" title="Projects" lead="Things I built on my own time. Open one for the details and code.">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div key={project.title} data-reveal>
            <ProjectCard project={project} onOpen={() => setOpen(project)} />
          </div>
        ))}
      </div>

      <Dialog
        open={!!open}
        onClose={() => setOpen(null)}
        label={open?.title ?? 'Project'}
        className="m-auto max-h-[90dvh] w-[min(44rem,94vw)] overflow-y-auto rounded-3xl border border-line bg-panel"
      >
        {open && (
          <>
            <div className="-mx-6 -mt-6 mb-8 sm:-mx-10 sm:-mt-10"><ProjectArt kind={open.art} /></div>
            <h3 className="text-3xl font-bold">{open.title}</h3>
            <p className="text-soft">{open.date}</p>
            <p className="mt-4 text-xl">{open.summary}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-accent">
              {open.details.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p className="mt-5 text-accent">{open.tags.join(', ')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {open.live && (
                <a href={open.live} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-full bg-tape px-6 font-bold text-black hover:bg-fg hover:text-page">
                  <ExternalLink size={18} aria-hidden /> Open live site
                </a>
              )}
              {open.repo && (
                <a href={open.repo} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-full border border-soft px-6 font-bold hover:bg-fg hover:text-page">
                  <Github size={18} aria-hidden /> {open.repoLabel ?? 'Code'}
                </a>
              )}
            </div>
          </>
        )}
      </Dialog>
    </Section>
  );
}
