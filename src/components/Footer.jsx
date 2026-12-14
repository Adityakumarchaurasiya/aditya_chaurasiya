import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteProfile } from '../data/profile';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Ranto AI', to: '/ranto-ai' },
  { label: 'Hire Me', to: '/hire-me' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Site footer with navigation, verified social links, Ranto AI link, and dynamic copyright.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-ink">
              {siteProfile.name}
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted">
              Building technology that makes a difference.
            </p>
            <a
              href={siteProfile.rantoAiUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-accent hover:underline"
            >
              Ranto AI (rantoai.me) <ArrowUpRight size={14} />
            </a>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Connect
            </p>
            <div className="mt-3 flex flex-col gap-2.5 text-sm text-muted">
              <a
                href={siteProfile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={siteProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={`mailto:${siteProfile.email}`}
                className="inline-flex items-center gap-2 break-all transition-colors hover:text-accent"
              >
                <Mail size={16} className="shrink-0" /> {siteProfile.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} {siteProfile.name}. All rights reserved.</p>
          <p className="font-mono">
            Software Developer · Generative AI · Founder of Ranto AI
          </p>
        </div>
      </div>
    </footer>
  );
}
