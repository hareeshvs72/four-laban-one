import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { locationData } from '../../models/locationModel';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Nature', to: '/our-nature' },
  { label: 'Desserts', to: '/desserts' },
  { label: 'Store Location', to: '/store-location' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Brand summary */}
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center">
                <img
                  src="/images/four-laban-logo.png"
                  alt="Four Laban logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-brand-ink">
                  Four Laban
                </p>
                <p className="text-xs font-medium text-brand-blue">
                  {locationData.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              Fresh chilled dairy, golden toasted kunafa, and thoughtfully layered
              desserts served daily opposite Mandi Manzil, Karunagappally.
            </p>
          </div>

          {/* Nav & location pill */}
          <div className="flex flex-col gap-5 md:items-end">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={locationData.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-brand-surface px-4 py-2 text-xs font-medium text-brand-ink transition hover:border-brand-blue/40 hover:text-brand-blue"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-blue" />
                {locationData.landmark}, {locationData.town}
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <a
                href={locationData.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Four Laban on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white text-brand-muted transition hover:border-brand-blue/40 hover:text-brand-blue"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200/70 pt-6 text-xs text-brand-muted sm:flex-row sm:items-center">
          <p>© {year} Four Laban. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
            {locationData.hours}
          </p>
        </div>
      </div>
    </footer>
  );
}
