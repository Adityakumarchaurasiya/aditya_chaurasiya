import { Award, FileCheck2 } from 'lucide-react';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { achievements } from '../data/achievements';

/**
 * Achievements and community programs page; displays certificates only when real files exist.
 */
export default function Achievements() {
  return (
    <>
      <SEO
        title="Achievements"
        description="Technical programs, open-source participation, campus ambassadorships, and hackathon milestones of Aditya Kumar."
        path="/achievements"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            as="h1"
            eyebrow="Milestones & Programs"
            title="Achievements & Community Involvement"
            subtitle="Open-source programs, ambassador roles, and hackathon selections. Certificates are attached only where verified files are provided."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-border bg-white p-6 transition-colors hover:border-orange-200"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-accent">
                    {item.category}
                  </span>
                  <Award size={18} className="text-muted" />
                </div>

                <h2 className="mt-3 font-display text-2xl text-ink">
                  {item.title}
                </h2>

                <div className="mt-2 flex flex-wrap gap-2 font-mono text-xs text-muted">
                  <span>{item.period}</span>
                  <span>·</span>
                  <span>{item.status}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                {item.certificateFile && (
                  <a
                    href={item.certificateFile}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-accent hover:underline"
                  >
                    <FileCheck2 size={15} /> View Certificate
                  </a>
                )}
              </article>
            ))}
          </div>
        </MotionSection>
      </section>
    </>
  );
}
