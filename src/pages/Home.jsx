import { ArrowRight, Code2, Download, Rocket } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import MotionSection from '../components/MotionSection';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { siteProfile } from '../data/profile';
import { projects } from '../data/projects';

/**
 * Portfolio landing page with Kesri accent, Instrument Serif + Cabin typography,
 * and subtle portrait background composition.
 */
export default function Home() {
  const { pathname } = useLocation();
  const featuredProjects = projects.filter((project) => project.featured);
  const currentPath = pathname === '/home' ? '/home' : '/';

  return (
    <>
      <SEO
        title="Home"
        description="Aditya Kumar (Aditya Kumar Chaurasiya) — Full-Stack Web Developer, Generative AI Developer, and Founder of Ranto AI. Building Digital Products. Solving Real-World Problems."
        path={currentPath}
        canonicalPath="/"
        includeOrganizationSchema
      />

      {/* Hero Section with crisp, clearly visible portrait background */}
      <section className="relative overflow-hidden border-b border-border bg-bg bg-tech-grid">
        {/* Background Portrait Layer — sharp and visible without heavy blur */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-3/4 lg:w-[46%]"
        >
          <img
            src={siteProfile.portraitUrl}
            alt=""
            onError={(e) => {
              if (e.currentTarget.dataset.fallbackStage !== 'github') {
                e.currentTarget.dataset.fallbackStage = 'github';
                e.currentTarget.src = siteProfile.portraitFallback;
              } else {
                e.currentTarget.onerror = null;
                e.currentTarget.src = siteProfile.portraitSvgFallback;
              }
            }}
            className="h-full w-full object-cover object-top opacity-25 sm:opacity-45 lg:opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/10 lg:via-bg/45 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <MotionSection className="max-w-2xl lg:max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3.5 py-1.5 text-xs font-medium text-success">
              <span className="h-2 w-2 rounded-full bg-success" />
              {siteProfile.availabilityStatus}
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
              {siteProfile.roleHeadline}
            </p>

            <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              {siteProfile.brandStatement}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m <strong className="font-semibold text-ink">Aditya Kumar Chaurasiya</strong>,
              a Full-Stack Web Developer specializing in React.js frontend engineering,
              Node.js &amp; Express.js backend APIs, and Generative AI &amp; AI Agent
              systems (RAG, LangChain, LangGraph). Alongside my engineering work, I&apos;m
              the Founder of <strong className="font-semibold text-ink">Ranto AI</strong>{' '}
              (RantoAI), helping businesses automate workflows and scale online.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/projects" variant="primary">
                Explore My Work <ArrowRight size={16} />
              </Button>
              <Button to="/ranto-ai" variant="secondary">
                Discover Ranto AI
              </Button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                <Download size={16} /> Download Resume
              </a>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Dual Visual Identity Cards */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-white p-7 transition-colors hover:border-orange-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-accent-soft text-accent">
                <Code2 size={20} />
              </div>
              <p className="mt-5 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                Identity 01
              </p>
              <h2 className="mt-1 font-display text-3xl text-ink">
                Software Engineering
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Building scalable applications, intelligent systems, and user-focused
                digital products.
              </p>
              <Link
                to="/hire-me"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
              >
                Explore engineering profile <ArrowRight size={14} />
              </Link>
            </article>

            <article className="rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-orange-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-white text-accent">
                <Rocket size={20} />
              </div>
              <p className="mt-5 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                Identity 02
              </p>
              <h2 className="mt-1 font-display text-3xl text-ink">
                Entrepreneurship
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Helping businesses establish their digital identity and become
                discoverable online through Ranto AI.
              </p>
              <Link
                to="/ranto-ai"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
              >
                Explore Ranto AI <ArrowRight size={14} />
              </Link>
            </article>
          </div>
        </MotionSection>
      </section>

      {/* Compact Technology Stack */}
      <section className="border-y border-border bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                  Core Stack
                </p>
                <h2 className="mt-1 font-display text-3xl text-ink">
                  Technologies I Build With
                </h2>
              </div>
              <Link
                to="/skills"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
              >
                Full skills matrix <ArrowRight size={14} />
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Core technology stack">
              {siteProfile.homeTechStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-border bg-white px-3.5 py-2 font-mono text-xs font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors hover:border-orange-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </MotionSection>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Projects"
              subtitle="Practical applications combining full-stack engineering and Generative AI."
              className="mb-0"
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              View all projects <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </MotionSection>
      </section>
    </>
  );
}
