import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';

/**
 * Polished architectural project card separating completed builds from in-development concepts.
 */
export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute right-3 top-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium shadow-sm backdrop-blur-sm ${
              project.isConcept
                ? 'border border-amber-200 bg-amber-50/95 text-amber-800'
                : 'border border-green-200 bg-white/95 text-success'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.isConcept ? 'bg-amber-600' : 'bg-success'
              }`}
            />
            {project.status}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
            <Layers size={13} /> {project.category}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-2xl text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`${project.title} technology stack`}
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink"
            >
              {tech}
            </li>
          ))}
        </ul>

        {expanded && project.features?.length > 0 && (
          <div className="mt-4 rounded-xl border border-orange-200 bg-accent-soft/60 p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              {project.isConcept ? 'Planned Architecture & Scope' : 'Key Implemented Features'}
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-ink/80">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border pt-4 mt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
            >
              Live Demo <ExternalLink size={13} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-surface"
            >
              GitHub <Github size={13} />
            </a>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-muted transition-colors hover:text-ink"
          >
            {expanded ? (
              <>
                Hide Details <ChevronUp size={14} />
              </>
            ) : (
              <>
                View Details <ChevronDown size={14} />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
