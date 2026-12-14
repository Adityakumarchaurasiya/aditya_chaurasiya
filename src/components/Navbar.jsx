import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteProfile } from '../data/profile';
import Button from './Button';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Ranto AI', to: '/ranto-ai' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Sticky navigation bar with Instrument Serif personal wordmark, Kesri active states, and mobile drawer.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-display text-2xl tracking-tight text-ink transition-colors hover:text-accent"
        >
          {siteProfile.name}
          <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const active = isActive || (item.to === '/' && pathname === '/home');
                return `text-sm font-medium transition-colors ${
                  active ? 'text-accent' : 'text-muted hover:text-ink'
                }`;
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button to="/hire-me" variant="primary" size="sm">
            Let&apos;s Connect
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-ink hover:bg-surface md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-border bg-white px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => {
                  const active = isActive || (item.to === '/' && pathname === '/home');
                  return `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-accent-soft text-accent'
                      : 'text-muted hover:bg-surface hover:text-ink'
                  }`;
                }}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Button
                to="/hire-me"
                variant="primary"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Let&apos;s Connect
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
