import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import MotionSection from '../components/MotionSection';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { siteProfile } from '../data/profile';
import { useInquiryForm } from '../hooks/useInquiryForm';

const ENQUIRY_TYPES = [
  'Job Opportunity',
  'Freelance Project',
  'Business Collaboration',
  'General',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  enquiryType: 'Job Opportunity',
  message: '',
  companyWebsite: '',
};

/**
 * Futuristic minimal contact interface wired to zero-backend direct email delivery (FormSubmit / Web3Forms + mailto fallback).
 */
export default function Contact() {
  const { form, status, handleChange, handleSubmit } =
    useInquiryForm(INITIAL_FORM);

  return (
    <>
      <SEO
        title="Contact"
        description="Contact Aditya Kumar for software engineering roles, freelance web & AI development, or business collaborations with Ranto AI."
        path="/contact"
      />

      <section className="bg-tech-grid border-b border-border bg-bg">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <MotionSection>
            <SectionHeading
              as="h1"
              eyebrow="Direct Transmission"
              title="Start a Conversation"
              subtitle="Send a direct message regarding full-time software engineering roles, freelance builds, or Ranto AI partnerships."
              className="mb-0"
            />
          </MotionSection>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <MotionSection>
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Futuristic Structured Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  DIRECT_MAIL_CHANNEL // READY
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                  <ShieldCheck size={14} className="text-success" /> Spam-protected
                </span>
              </div>

              {/* Honeypot spam protection field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsite}
                  onChange={handleChange}
                />
              </div>

              {/* 01 Identity */}
              <div className="space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                  01 // Sender Identity
                </p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-ink"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink transition-colors placeholder:text-gray-400 focus:border-accent focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-ink"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink transition-colors placeholder:text-gray-400 focus:border-accent focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* 02 Scope */}
              <div className="space-y-4 border-t border-border pt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                  02 // Enquiry Scope
                </p>

                <div>
                  <span className="block text-sm font-medium text-ink">
                    Enquiry Type
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {ENQUIRY_TYPES.map((type) => {
                      const active = form.enquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            handleChange({
                              target: { name: 'enquiryType', value: type },
                            })
                          }
                          className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                            active
                              ? 'border-accent bg-accent-soft text-accent'
                              : 'border-border bg-surface text-muted hover:border-orange-200 hover:text-ink'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-ink"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Role, project goal, or collaboration topic"
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink transition-colors placeholder:text-gray-400 focus:border-accent focus:bg-white"
                  />
                </div>
              </div>

              {/* 03 Message Brief */}
              <div className="space-y-3 border-t border-border pt-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                    03 // Message Brief
                  </p>
                  <span className="font-mono text-[11px] text-muted">
                    {form.message.length} chars
                  </span>
                </div>

                <div>
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share context, timeline, role details, or what you want to build..."
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink transition-colors placeholder:text-gray-400 focus:border-accent focus:bg-white"
                  />
                </div>
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status.state === 'success'
                      ? 'border-green-200 bg-green-50 text-success'
                      : 'border-red-200 bg-red-50 text-red-700'
                  }`}
                >
                  {status.state === 'success' && (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={status.state === 'submitting'}
                  >
                    {status.state === 'submitting'
                      ? 'Transmitting...'
                      : 'Send Direct Message'}
                    <Send size={15} />
                  </Button>

                  <Button
                    href={`mailto:${siteProfile.email}?subject=${encodeURIComponent(
                      form.subject || `[${form.enquiryType}] Portfolio Inquiry`
                    )}`}
                    variant="secondary"
                  >
                    <Mail size={15} /> Open Mail App
                  </Button>
                </div>

                <p className="font-mono text-[11px] text-muted">
                  Delivers directly to {siteProfile.email}
                </p>
              </div>
            </form>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-center gap-2 text-accent">
                  <Sparkles size={16} />
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Verified Profiles
                  </h2>
                </div>

                <div className="mt-5 space-y-3.5 text-sm">
                  <a
                    href={siteProfile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3 text-ink transition-colors hover:border-orange-200 hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium">
                      <Github size={16} /> GitHub
                    </span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a
                    href={siteProfile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3 text-ink transition-colors hover:border-orange-200 hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium">
                      <Linkedin size={16} /> LinkedIn
                    </span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a
                    href={siteProfile.rantoAiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3 text-ink transition-colors hover:border-orange-200 hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium">
                      <img
                        src={siteProfile.rantoLogoUrl}
                        alt="Ranto AI logo"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="h-4 w-4 object-contain"
                      />
                      Ranto AI (rantoai.me)
                    </span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>

                <div className="mt-5 rounded-xl border border-orange-200 bg-accent-soft/70 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${siteProfile.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 break-all text-sm font-semibold text-ink hover:text-accent"
                  >
                    <Mail size={15} className="shrink-0 text-accent" />
                    {siteProfile.email}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </MotionSection>
      </section>
    </>
  );
}
