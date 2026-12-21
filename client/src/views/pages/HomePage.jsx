import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, MapPin, UtensilsCrossed } from 'lucide-react';
import HomeHeroSection from '../sections/HomeHeroSection';

const EXPLORE_CARDS = [
  {
    to: '/our-nature',
    eyebrow: 'Philosophy',
    title: 'Our Nature',
    description:
      'Four principles guiding every cup — fresh dairy, crisp kunafa, layered craft, and balanced sweetness.',
    icon: Leaf,
  },
  {
    to: '/desserts',
    eyebrow: 'Menu',
    title: 'Desserts',
    description:
      'Browse Qashtouta, Kunafa Bowls, and Twin Sauces with full layer-by-layer tasting notes.',
    icon: UtensilsCrossed,
  },
  {
    to: '/store-location',
    eyebrow: 'Karunagappally',
    title: 'Store Location',
    description:
      'Find us opposite Mandi Manzil along NH 66 — open daily from 12:00 PM to 12:00 AM.',
    icon: MapPin,
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />

      {/* Minimal page gateway strip guiding visitors into dedicated pages */}
      <section className="border-t border-slate-200/70 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Explore Four Laban</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-brand-ink sm:text-4xl">
              Discover each chapter.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXPLORE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col rounded-3xl border border-slate-200/70 bg-brand-surface p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/35 hover:bg-white hover:shadow-card"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue-light text-brand-blue transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </div>
                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-brand-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {card.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-blue">
                    Open page
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
