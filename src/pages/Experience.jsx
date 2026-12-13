import { ArrowUpRight } from 'lucide-react';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/experience';

/**
 * Chronological experience timeline supporting verified details and transparent placeholders.
 */
export default function Experience() {
  return (
    <>
      <SEO
        title="Experience"
        description="Experience timeline of Aditya Kumar across software development, open-source contributions, internships, and Ranto AI."
        path="/experience"
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            as="h1"
            eyebrow="Experience"
            title="Experience & Technical Programs"
            subtitle="Chronological overview of founder work, internships, open-source contributions, and student programs."
          />

          <div className="space-y-6 border-l border-border pl-6">
            {experience.map((item) => (
              <article
                key={item.id}
                className="relative rounded-2xl border border-border bg-white p-6 transition-colors hover:border-orange-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-white bg-accent ring-1 ring-border"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-accent">
                    {item.period}
                  </span>
                  {!item.verified && (
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800">
                      Details pending verification
                    </span>
                  )}
                </div>

                <h2 className="mt-2 font-display text-2xl text-ink">
                  {item.role}
                </h2>
                <p className="text-sm font-medium text-muted">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                {item.responsibilities?.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm text-muted">
                    {item.responsibilities.map((resp) => (
                      <li key={resp}>{resp}</li>
                    ))}
                  </ul>
                )}

                {item.technologies?.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-ink"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {item.links?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-3">
                    {item.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                      >
                        {link.label} <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </MotionSection>
      </section>
    </>
  );
}
