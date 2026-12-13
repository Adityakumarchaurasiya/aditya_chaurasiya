import { useState } from 'react';
import MotionSection from '../components/MotionSection';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/projects';

const FILTERS = ['All', 'Completed', 'Concept / In Development'];

/**
 * Filterable project portfolio distinguishing completed builds from concepts in progress.
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.status === activeFilter);

  return (
    <>
      <SEO
        title="Projects"
        description="Explore software engineering and Generative AI projects by Aditya Kumar including ResumeIQ, Project Mayaa, AI Developer Hub, and Ranto Local."
        path="/projects"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Projects & Product Builds"
            subtitle="Completed full-stack and AI applications alongside Ranto Local, which is currently in development."
          />

          <div
            className="mb-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by status"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg border px-4 py-2 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-white text-muted hover:border-orange-200 hover:text-ink'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </MotionSection>
      </section>
    </>
  );
}
