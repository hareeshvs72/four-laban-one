import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoImage from '../../assets/logo.png';

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Our Nature', to: '/our-nature' },
  { label: 'Desserts', to: '/desserts' },
  { label: 'Store Location', to: '/store-location' },
];

/**
 * Fallback circular Four Laban emblem rendered if `src/assets/logo.jpeg`
 * fails to load in any environment.
 */
function BrandLogoFallback() {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Four Laban"
      className="h-full w-full"
    >
      <circle cx="32" cy="32" r="32" fill="#1D72B8" />
      <path
        d="M14 34c3-11 14-18 25-15 6 2 11 7 12 13-3-6-9-9-16-9-9 0-17 5-21 11z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        fontSize="24"
        fontWeight="800"
      >
        4
      </text>
      <text
        x="32"
        y="52"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        fontSize="7"
        fontWeight="700"
        letterSpacing="2"
      >
        LABAN
      </text>
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-8"
      >
        {/* Left: Circular Four Laban splash logo with SVG fallback badge */}
        <Link
          to="/"
          onClick={handleLinkClick}
          className="group flex items-center gap-3 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
        >
          <span className="flex h-11 w-11 items-center justify-center transition-transform duration-300 group-hover:scale-105">
            {logoFailed ? (
              <BrandLogoFallback />
            ) : (
              <img
                src={logoImage}
                alt="Four Laban logo"
                onError={() => setLogoFailed(true)}
                className="h-full w-full object-contain drop-shadow-[0_2px_6px_rgba(29,114,184,0.25)]"
              />
            )}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold leading-none tracking-tight text-brand-ink">
              Four Laban
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-brand-muted">
              Karunagappally
            </span>
          </div>
        </Link>

        {/* Right: Multi-page desktop navigation links */}
        <ul className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-white/85 p-1 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)] md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `block rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'text-brand-muted hover:bg-brand-surface hover:text-brand-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile minimal drawer toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-brand-ink transition hover:bg-brand-surface md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <div
        className={`overflow-hidden border-slate-200/70 bg-white/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          mobileOpen ? 'max-h-72 border-b opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={handleLinkClick}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-blue-light font-semibold text-brand-blue'
                    : 'text-brand-ink hover:bg-brand-surface'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}
