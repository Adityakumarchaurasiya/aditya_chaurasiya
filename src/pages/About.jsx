import {
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { siteProfile } from '../data/profile';

/**
 * About page featuring Aditya Kumar's portrait, purposeful biography, education, and resume UI.
 */
export default function About() {
  return (
    <>
      <SEO
        title="About"
        description="Learn about Aditya Kumar — B.E. Computer Science and Engineering student, MERN & Generative AI developer, and founder of Ranto AI."
        path="/about"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            as="h1"
            eyebrow="About Aditya Kumar"
            title="Software Developer, AI Builder & Startup Founder"
            subtitle="Transforming ideas into practical software and helping businesses grow through engineering and automation."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Portrait & Education Column */}
            <aside className="space-y-6 lg:col-span-4">
              <figure className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
                  <img
                    src={siteProfile.portraitUrl}
                    alt="Portrait of Aditya Kumar, Software Developer and Founder of Ranto AI"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fallbackStage !== 'github') {
                        e.currentTarget.dataset.fallbackStage = 'github';
                        e.currentTarget.src = siteProfile.portraitFallback;
                      } else {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = siteProfile.portraitSvgFallback;
                      }
                    }}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-border bg-white px-5 py-4">
                  <p className="font-display text-xl text-ink">
                    {siteProfile.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-accent">
                    Software Developer · Founder, Ranto AI
                  </p>
                </figcaption>
              </figure>

              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-center gap-2 text-accent">
                  <GraduationCap size={18} />
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Education
                  </h2>
                </div>
                <p className="mt-3 font-display text-xl text-ink">
                  {siteProfile.education.degree}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {siteProfile.education.institution}
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-ink">
                  {siteProfile.education.period}
                </p>
              </div>
            </aside>

            {/* Biography & Resume UI Column */}
            <div className="space-y-6 lg:col-span-8">
              <div className="space-y-5 rounded-2xl border border-border bg-white p-7 sm:p-8">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                  Who I Am &amp; Why I Build
                </p>
                <h2 className="font-display text-3xl text-ink">
                  Engineering with Purpose
                </h2>
                <p className="text-base leading-relaxed text-muted">
                  I&apos;m <strong className="font-semibold text-ink">Aditya Kumar Chaurasiya</strong>{' '}
                  (Aditya Kumar), a Computer Science and Engineering student and Full-Stack
                  Web &amp; Generative AI Developer. I enjoy transforming ideas into
                  fast React.js frontends, reliable Node.js backend services, and AI
                  applications that solve practical problems.
                </p>
                <p className="text-base leading-relaxed text-muted">
                  My technical focus spans React.js frontend development, Node.js and
                  Express.js backend APIs, MongoDB &amp; MySQL databases, and AI Agent
                  engineering with Retrieval-Augmented Generation (RAG), LangChain, and
                  LangGraph.
                </p>
                <p className="text-base leading-relaxed text-muted">
                  Beyond personal engineering projects, I am the Founder of{' '}
                  <strong className="font-semibold text-ink">Ranto AI</strong> (RantoAI),
                  helping small and growing businesses establish their digital presence,
                  deploy AI workflow automation, and reach customers through practical
                  software.
                </p>
              </div>

              {/* Dedicated Resume Card UI */}
              <div className="rounded-2xl border border-orange-200 bg-accent-soft/60 p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-white text-accent shadow-sm">
                      <FileText size={22} />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                        Curriculum Vitae
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl text-ink">
                        Aditya Kumar — Resume
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        PDF format covering education, full-stack &amp; Generative AI
                        projects, and technical stack.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      href="/resume.pdf"
                      download="Aditya_Kumar_Resume.pdf"
                      variant="primary"
                      size="sm"
                    >
                      <Download size={15} /> Download PDF
                    </Button>
                    <Button
                      href="/resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      variant="secondary"
                      size="sm"
                    >
                      Preview <ExternalLink size={14} />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <article className="rounded-2xl border border-border bg-white p-6">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    Engineering Path
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ink">
                    Professional Journey
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Building end-to-end systems like ResumeIQ and Project Mayaa,
                    contributing to open-source communities, and sharpening
                    architecture, REST API design, and LLM integration skills.
                  </p>
                  <Link
                    to="/projects"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                  >
                    See built projects <ArrowRight size={14} />
                  </Link>
                </article>

                <article className="rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    Founder Path
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ink">
                    Entrepreneurial Journey
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    Founding Ranto AI to deliver high-converting websites, AI
                    workflow automation, and custom business software, while
                    developing Ranto Local for local shop discovery.
                  </p>
                  <Link
                    to="/ranto-ai"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                  >
                    Explore Ranto AI <ArrowRight size={14} />
                  </Link>
                </article>
              </div>
            </div>
          </div>
        </MotionSection>
      </section>
    </>
  );
}
