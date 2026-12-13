import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/skills';

/**
 * Interactive skills matrix with category filters and clean card hierarchy (no fake percentages).
 */
export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...skills.map((item) => item.category)];

  const visibleSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SEO
        title="Skills"
        description="Technical skills of Aditya Kumar across Programming, Frontend, Backend, Databases, Generative AI (RAG, LangChain, LangGraph), and Developer Tools."
        path="/skills"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            as="h1"
            eyebrow="Technical Capabilities"
            title="Skills & Engineering Stack"
            subtitle="Structured across programming languages, full-stack web engineering, databases, Generative AI, and production deployment tools."
          />

          <div
            className="mb-8 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-white text-muted hover:border-orange-200 hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} index={idx} />
            ))}
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Applied in Production
              </p>
              <p className="mt-1 text-sm text-muted">
                Every technology listed above is actively used in real projects—from
                MERN platforms to RAG &amp; LangGraph pipelines.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Inspect live projects <ArrowRight size={15} />
            </Link>
          </div>
        </MotionSection>
      </section>
    </>
  );
}
