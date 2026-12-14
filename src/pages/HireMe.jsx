import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import { experience } from '../data/experience';
import { siteProfile } from '../data/profile';
import { projects } from '../data/projects';

const COMPETENCIES = [
  {
    area: 'Frontend',
    detail: 'React.js, JavaScript, Tailwind CSS & responsive UI systems',
  },
  {
    area: 'Backend & Data',
    detail: 'Node.js, Express.js, REST APIs, MongoDB & MySQL',
  },
  {
    area: 'Generative AI',
    detail: 'RAG pipelines, LangChain, LangGraph & LLM integrations',
  },
  {
    area: 'Product Delivery',
    detail: 'End-to-end engineering, OAuth, payments & cloud deployment',
  },
];

const TARGET_ROLES = [
  'Software Engineer',
  'Full-Stack Developer',
  'React.js Developer',
  'AI Agent Developer',
];

/**
 * Compact, single-screen executive Hire Me brief designed to fit in one desktop view.
 */
export default function HireMe() {
  const featuredProjects = projects.filter((project) => project.featured);
  const topExperience = experience.slice(0, 3);

  return (
    <>
      <SEO
        title="Hire Me"
        description="Executive one-page engineering brief for Aditya Kumar Chaurasiya — Full-Stack Web Developer, React.js & Node.js Engineer, AI Agent Developer, and Founder of Ranto AI."
        path="/hire-me"
      />

      <section className="bg-tech-grid min-h-[calc(100vh-4rem)] bg-bg py-5 sm:py-6 lg:py-8">
        <div className="mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8">
          <MotionSection>
            {/* Compact Top Header */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-4 sm:p-6 md:flex-row md:items-center">
              <div className="min-w-0 max-w-2xl">
                <div className="mb-2.5 inline-flex max-w-full items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-1 text-[11px] font-medium leading-snug text-success sm:rounded-full">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                  <span>{siteProfile.availabilityStatus}</span>
                </div>

                <h1 className="font-display text-2xl leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
                  Let&apos;s Build Something Meaningful Together.
                </h1>

                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  <strong className="font-semibold text-ink">
                    Aditya Kumar Chaurasiya
                  </strong>{' '}
                  — Full-Stack Web Developer &amp; Generative AI Engineer delivering
                  production React.js interfaces, Node.js APIs, and applied LLM
                  systems, alongside founding Ranto AI.
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-1 gap-2.5 sm:flex sm:flex-wrap md:flex-nowrap lg:flex-wrap">
                <Button
                  to="/contact"
                  variant="primary"
                  size="sm"
                  className="w-full py-2.5 sm:w-auto sm:py-2"
                >
                  Discuss Opportunity <ArrowRight size={14} />
                </Button>
                <Button
                  href="/resume.pdf"
                  download="Aditya_Kumar_Resume.pdf"
                  variant="secondary"
                  size="sm"
                  className="w-full py-2.5 sm:w-auto sm:py-2"
                >
                  <Download size={14} /> Resume PDF
                </Button>
              </div>
            </div>

            {/* Responsive Bento: 1-col Phone -> 2-zone Tablet (md) -> 3-col Laptop/Desktop (lg) */}
            <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 md:grid-cols-12">
              {/* Column 1: Competencies & Roles */}
              <article className="flex flex-col justify-between rounded-2xl border border-border bg-white p-4 sm:p-5 md:col-span-5 lg:col-span-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                    Core Competencies
                  </p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-1 md:gap-0 md:space-y-3">
                    {COMPETENCIES.map((item) => (
                      <li
                        key={item.area}
                        className="border-b border-border pb-2.5 last:border-b-0 last:pb-0 sm:rounded-xl sm:border sm:border-border sm:bg-surface/60 sm:p-3 sm:last:border-b sm:last:pb-3 md:rounded-none md:border-0 md:border-b md:bg-transparent md:p-0 md:pb-2.5 md:last:border-b-0 md:last:pb-0"
                      >
                        <p className="text-xs font-semibold text-ink">
                          {item.area}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-border pt-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                    Target Roles
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {TARGET_ROLES.map((role) => (
                      <span
                        key={role}
                        className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] font-medium text-ink"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              {/* Column 2: Selected Work & Experience */}
              <article className="flex flex-col justify-between rounded-2xl border border-border bg-white p-4 sm:p-5 md:col-span-7 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                      Production Work
                    </p>
                    <Link
                      to="/projects"
                      className="text-xs font-medium text-accent hover:underline"
                    >
                      All projects
                    </Link>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {featuredProjects.map((project) => (
                      <div
                        key={project.id}
                        className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg leading-snug text-ink">
                            {project.title}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">
                            {project.description}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 pt-0.5 text-xs font-semibold">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-md border border-orange-200 bg-white px-2.5 py-1 text-accent transition-colors hover:bg-accent-soft"
                              aria-label={`${project.title} live demo`}
                            >
                              Live
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-md border border-border bg-white px-2.5 py-1 text-ink transition-colors hover:border-gray-300 hover:text-accent"
                              aria-label={`${project.title} GitHub`}
                            >
                              Code
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-border pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                      Experience Highlights
                    </p>
                    <Link
                      to="/experience"
                      className="text-xs font-medium text-accent hover:underline"
                    >
                      Full timeline
                    </Link>
                  </div>

                  <ul className="mt-3 space-y-2.5 text-xs">
                    {topExperience.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-col gap-0.5 border-b border-border/60 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 lg:flex-col lg:gap-0.5 xl:flex-row xl:items-baseline xl:justify-between xl:gap-3"
                      >
                        <span className="font-medium text-ink">
                          {item.role} ·{' '}
                          <span className="text-muted">{item.organization}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-muted">
                          {item.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* Column 3: Education & Direct Contact */}
              <aside className="grid gap-4 sm:grid-cols-2 md:col-span-12 lg:col-span-3 lg:flex lg:flex-col">
                <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-accent">
                    <GraduationCap size={16} />
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                      Education
                    </p>
                  </div>
                  <p className="mt-2.5 font-display text-lg leading-snug text-ink">
                    {siteProfile.education.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {siteProfile.education.institution}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-medium text-ink">
                    {siteProfile.education.period}
                  </p>
                </div>

                <div className="flex-1 rounded-2xl border border-border bg-surface p-4 sm:p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Direct Channels
                  </p>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <a
                      href={siteProfile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border bg-white px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-orange-200 hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Linkedin size={15} /> LinkedIn
                      </span>
                      <ExternalLink size={12} />
                    </a>

                    <a
                      href={siteProfile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border bg-white px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-orange-200 hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github size={15} /> GitHub
                      </span>
                      <ExternalLink size={12} />
                    </a>

                    <a
                      href={`mailto:${siteProfile.email}`}
                      className="flex min-w-0 items-center gap-2 rounded-xl border border-orange-200 bg-accent-soft/70 px-3 py-2.5 font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <Mail size={14} className="shrink-0 text-accent" />
                      <span className="min-w-0 break-all text-xs lg:text-[11px] xl:text-xs">
                        {siteProfile.email}
                      </span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </MotionSection>
        </div>
      </section>
    </>
  );
}
