import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Compass,
  Globe,
  Link2,
  MapPin,
  Search,
  Workflow,
} from 'lucide-react';
import Button from '../components/Button';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { siteProfile } from '../data/profile';

const RANTO_SERVICES = [
  {
    icon: Workflow,
    title: 'AI & Workflow Automation',
    description:
      'Automating repetitive daily tasks, lead-to-CRM routing, and instant enquiry responses.',
  },
  {
    icon: Globe,
    title: 'Business Website Development',
    description:
      'Fast, responsive, mobile-first business websites engineered for speed and clarity.',
  },
  {
    icon: Compass,
    title: 'Custom Web & App Development',
    description:
      'Tailored full-stack platforms and operations dashboards replacing manual spreadsheets.',
  },
  {
    icon: Bot,
    title: 'AI Agents & Chatbots',
    description:
      '24/7 customer support assistants and document-trained AI bots built around business data.',
  },
  {
    icon: MapPin,
    title: 'Google Business Profile & Local SEO',
    description:
      'Structured local search visibility, Google Maps setup, and technical SEO from day one.',
  },
  {
    icon: Link2,
    title: 'API & Tool Integrations',
    description:
      'Connecting CRMs, webhooks, email notifications, forms, and payment systems seamlessly.',
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Requirement Audit',
    detail: 'Mapping workflows, business goals, and operational bottlenecks before writing code.',
  },
  {
    step: '02',
    title: 'Clean UI/UX Design',
    detail: 'Clear, conversion-focused interfaces reviewed collaboratively before engineering begins.',
  },
  {
    step: '03',
    title: 'Fast Frontend & AI Build',
    detail: 'Lightweight frontend code and AI/API automations tested and wired into business tools.',
  },
  {
    step: '04',
    title: 'Launch, SEO & Support',
    detail: 'Production launch with technical SEO in place and ongoing operational support.',
  },
];

const WORKFLOW_OBJECTS = [
  {
    objectName: '01 · Client Lead Trigger',
    explanation:
      'Captures website inquiries via structured forms or webhooks immediately instead of letting leads sit unread in inboxes.',
  },
  {
    objectName: '02 · AI Router & CRM Sync',
    explanation:
      'Qualifies the inquiry, enriches context with LLM logic, and pushes structured records directly into the business CRM.',
  },
  {
    objectName: '03 · Instant Response Engine',
    explanation:
      'Triggers tailored email/alert notifications and acknowledgments in under a minute to improve lead conversion.',
  },
];

const RANTO_LOCAL_FEATURES = [
  'Search businesses by name',
  'Search by business category',
  'Location-based discovery',
  'Structured business profiles',
  'Product and service information',
  'Direct contact details',
  'Directions through Maps',
  'Business registration',
  'Business owner dashboard',
  'Search-engine-friendly business pages',
];

/**
 * Dedicated Ranto AI startup presentation featuring the official logo,
 * real agency meaning, visual object breakdowns, and Ranto Local (in development).
 */
export default function RantoAI() {
  return (
    <>
      <SEO
        title="Ranto AI"
        description="Ranto AI — Intelligence. Automation. Growth. AI automation, modern websites, custom software founded by Aditya Kumar, and Ranto Local (in development)."
        path="/ranto-ai"
        includeOrganizationSchema
      />

      {/* Hero with official Ranto AI logo */}
      <section className="border-b border-border bg-surface bg-tech-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <MotionSection>
            <div className="mb-6 flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-white p-1.5 shadow-sm">
                <img
                  src={siteProfile.rantoLogoUrl}
                  alt="Ranto AI circuit-node R logo"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs font-bold tracking-widest text-ink">
                  RANTO <span className="text-accent">AI</span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  INTELLIGENCE. AUTOMATION. GROWTH.
                </p>
              </div>
            </div>

            <h1 className="max-w-4xl font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              AI Automation, Modern Websites &amp; Custom Software Built to Scale Businesses
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Founded by <strong className="font-semibold text-ink">Aditya Kumar Chaurasiya</strong>,{' '}
              Ranto AI (RantoAI) helps businesses establish their digital presence,
              automate repetitive daily workflows with AI agents, launch high-converting
              websites, and build custom applications tailored to real operational growth.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={siteProfile.rantoAiUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                Visit Ranto AI <ArrowUpRight size={16} />
              </Button>
              <Button href="#ranto-services" variant="secondary">
                Explore Business Solutions
              </Button>
              <Button to="/contact" variant="ghost">
                Discuss a Project <ArrowRight size={16} />
              </Button>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Visual Object 1: Workflow Automation Breakdown */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            eyebrow="Architecture & Meaning"
            title="How Ranto AI Automates Business Operations"
            subtitle="Visual breakdown of the core system objects powering Ranto AI's workflow pipeline and client solutions."
          />

          <div className="overflow-hidden rounded-2xl border border-border bg-white p-4 sm:p-6">
            <img
              src="/images/ranto-workflow.svg"
              alt="Diagram explaining Ranto AI Lead-to-CRM workflow automation pipeline objects"
              loading="lazy"
              className="w-full rounded-xl"
            />

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {WORKFLOW_OBJECTS.map((obj) => (
                <div
                  key={obj.objectName}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <p className="font-mono text-xs font-semibold text-accent">
                    {obj.objectName}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {obj.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      </section>

      {/* Offering A: Ranto AI Services */}
      <section
        id="ranto-services"
        className="border-t border-border bg-surface py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <SectionHeading
              eyebrow="Offering A · Ranto AI Services"
              title="Custom Software, Websites & AI Automation"
              subtitle="Bespoke builds tailored to how each business runs—helping small and growing companies replace manual spreadsheets, get found online, and respond faster."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {RANTO_SERVICES.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-border bg-white p-6 transition-colors hover:border-orange-200"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-accent-soft text-accent">
                    <Icon size={19} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            {/* Visual Object 2: Solutions Visual & Delivery Process */}
            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-border bg-white p-5 lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Solution Objects Explained
                </p>
                <p className="mt-1 text-sm text-muted">
                  Each Ranto AI engagement pairs clean UI with measurable operational
                  objects: conversion-ready websites, live ops dashboards, and
                  document-grounded AI bots.
                </p>
                <img
                  src="/images/ranto-solutions.svg"
                  alt="Visual representation of Ranto AI Websites, Ops Dashboards, and Document AI Agents"
                  loading="lazy"
                  className="mt-4 w-full rounded-xl border border-border"
                />
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Four-Step Delivery Process
                </p>
                <div className="mt-4 space-y-4">
                  {DELIVERY_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex gap-3.5 border-b border-border pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono text-xs font-bold text-accent">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="font-sans text-sm font-semibold text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Offering B: Ranto Local (Developing Product) */}
      <section className="border-t border-border bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-xs font-medium text-amber-800">
              <Search size={13} /> Developing Product · Concept / In Development
            </div>

            <SectionHeading
              eyebrow="Offering B · Ranto Local"
              title="Ranto Local – Local Business Discovery Platform"
              subtitle="Helping people discover local businesses while helping small shops become digitally visible."
            />

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h3 className="font-display text-2xl text-ink">The Problem</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Many small businesses have physical shops but lack websites,
                    structured online information, and digital visibility. People
                    searching for local services often cannot easily discover these
                    businesses.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h3 className="font-display text-2xl text-ink">
                    Proposed Solution &amp; Objects
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Ranto Local is being designed around searchable business profile
                    objects, Maps-powered discovery, and an owner dashboard so local
                    shops gain search-engine-friendly visibility without building a
                    website from scratch.
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {RANTO_LOCAL_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-ink/80"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Concept Interface Preview
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Explains the core discovery object: location search bar on top,
                    interactive map pin cluster on the left, and structured nearby
                    shop cards on the right.
                  </p>
                </div>
                <img
                  src="/images/ranto-local.svg"
                  alt="Ranto Local interface layout showing location search, map pin cluster, and business cards"
                  loading="lazy"
                  className="mt-4 w-full rounded-xl border border-border bg-white"
                />
              </div>
            </div>
          </MotionSection>
        </div>
      </section>
    </>
  );
}
