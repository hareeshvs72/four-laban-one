import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, MapPin, X } from 'lucide-react';
import { useDessertController } from '../../controllers/useDessertController';

gsap.registerPlugin(ScrollTrigger);

export default function DessertsSection() {
  const sectionRef = useRef(null);
  const {
    categories,
    activeCategory,
    filteredDesserts,
    categoryCounts,
    activeCount,
    setActiveCategory,
    selectedDessert,
    openDessert,
    closeDessert,
  } = useDessertController();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.desserts-header-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  // Lock body scroll & close modal on Escape
  useEffect(() => {
    if (!selectedDessert) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') closeDessert();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedDessert, closeDessert]);

  return (
    <section
      id="desserts"
      ref={sectionRef}
      className="relative border-y border-slate-200/70 bg-brand-surface py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="desserts-header-item eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
              Signature Menu
            </span>
            <h2 className="desserts-header-item mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-brand-ink sm:text-4xl lg:text-5xl">
              Layered to be lingered over.
            </h2>
            <p className="desserts-header-item mt-3 text-base leading-relaxed text-brand-muted">
              Explore our chilled Egyptian-inspired cups — filter by craft style
              and tap any creation to view its tasting layers.
            </p>
          </div>

          <p className="desserts-header-item rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-xs font-medium text-brand-muted shadow-sm">
            Showing <span className="font-semibold text-brand-ink">{activeCount}</span>{' '}
            {activeCount === 1 ? 'creation' : 'creations'}
          </p>
        </div>

        {/* Pill Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter desserts by category"
          className="desserts-header-item mt-10 flex flex-wrap items-center gap-2.5"
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-blue text-white shadow-pill'
                    : 'border border-slate-200/80 bg-white text-brand-muted hover:border-brand-blue/35 hover:text-brand-ink'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-brand-surface text-brand-muted'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Dessert Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredDesserts.map((dessert) => (
            <article
              key={dessert.id}
              onClick={() => openDessert(dessert)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openDessert(dessert);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View tasting notes for ${dessert.name}`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              {/* Clean airy photo frame */}
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-surface">
                <img
                  src={dessert.image}
                  alt={dessert.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[11px] font-semibold text-brand-ink shadow-sm backdrop-blur-md">
                  {dessert.category}
                </span>
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/85 text-brand-ink opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4 text-brand-blue" />
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold tracking-tight text-brand-ink transition-colors group-hover:text-brand-blue">
                    {dessert.name}
                  </h3>
                  <span className="shrink-0 font-display text-sm font-bold text-brand-blue">
                    {dessert.price}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                  {dessert.description}
                </p>

                {/* Minimal Tags */}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  {dessert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200/70 bg-brand-surface px-3 py-1 text-[11px] font-medium text-brand-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Minimalist Tasting Note Modal */}
      {selectedDessert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dessert-modal-title"
          onClick={closeDessert}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-4xl border border-slate-200/70 bg-white shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeDessert}
              aria-label="Close tasting notes"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-brand-ink shadow-sm backdrop-blur-md transition hover:bg-brand-surface"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-brand-surface md:col-span-6">
              <img
                src={selectedDessert.image}
                alt={selectedDessert.name}
                className="h-64 w-full object-cover md:h-full"
              />
            </div>

            <div className="flex flex-col p-7 sm:p-8 md:col-span-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-brand-blue-light px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-blue">
                  {selectedDessert.category}
                </span>
                <span className="pr-8 font-display text-lg font-bold text-brand-ink">
                  {selectedDessert.price}
                </span>
              </div>

              <h3
                id="dessert-modal-title"
                className="mt-4 font-display text-2xl font-bold tracking-tight text-brand-ink"
              >
                {selectedDessert.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                {selectedDessert.description}
              </p>

              {/* Layer stack */}
              <div className="mt-6 rounded-2xl border border-slate-200/70 bg-brand-surface p-4">
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-blue">
                  <Layers className="h-3.5 w-3.5" />
                  Inside the Cup
                </p>
                <ol className="mt-3 space-y-2">
                  {selectedDessert.layers.map((layer, index) => (
                    <li
                      key={layer}
                      className="flex items-center gap-3 text-xs text-brand-ink"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-brand-blue shadow-sm">
                        {index + 1}
                      </span>
                      <span>{layer}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-4 text-xs text-brand-muted">
                {selectedDessert.servingNote}
              </p>

              <Link
                to="/store-location"
                onClick={closeDessert}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-pill transition hover:bg-brand-blue-dark"
              >
                <MapPin className="h-4 w-4" />
                Taste at Karunagappally
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
