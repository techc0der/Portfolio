import type { Project } from '../data';
import ProjectArt from './ProjectArt';

interface Props {
  project: Project;
  onOpen: () => void;
}

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="corners h-full">
      <button
        type="button"
        onClick={onOpen}
        data-cursor="See Details"
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-panel text-left"
      >
        <span className="keep-color block w-full overflow-hidden rounded-t-2xl">
          <span className="block transition-transform duration-500 group-hover:scale-105">
            <ProjectArt kind={project.art} />
          </span>
        </span>
        <span className="flex flex-1 flex-col p-6">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span role="heading" aria-level={3} className="text-2xl font-bold">{project.title}</span>
            <span className="text-soft">{project.date}</span>
          </span>
          <span className="mt-2 text-lg leading-relaxed text-soft">{project.summary}</span>
          <span className="mt-auto pt-5 text-accent">{project.tags.join(', ')}</span>
        </span>
      </button>
    </article>
  );
}
