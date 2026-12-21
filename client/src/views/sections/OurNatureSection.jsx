import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Layers, Scale, Sparkles } from 'lucide-react';
import { naturePillars } from '../../models/natureModel';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Droplets,
  Sparkles,
  Layers,
  Scale,
};

export default function OurNatureSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nature-header-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.nature-pillar-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-nature"
      ref={sectionRef}
      className="relative bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="nature-header-item inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
            Our Nature
          </span>
          <h2 className="nature-header-item mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-brand-ink sm:text-4xl lg:text-5xl">
            Purity, texture, and quiet restraint.
          </h2>
          <p className="nature-header-item mt-4 text-base leading-relaxed text-brand-muted sm:text-lg">
            Four simple principles shape every cup we serve in Karunagappally —
            balancing silky chilled dairy with enduring golden crunch.
          </p>
        </div>

        {/* 4-Card Pillar Grid */}
        <div className="nature-pillar-grid mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {naturePillars.map((pillar) => {
            const Icon = ICON_MAP[pillar.icon] || Droplets;

            return (
              <article
                key={pillar.id}
                className="nature-pillar-card group relative flex flex-col rounded-3xl border border-slate-200/70 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/30 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-light text-brand-blue transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-slate-300 transition-colors group-hover:text-brand-blue/70">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold tracking-tight text-brand-ink">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">
                  {pillar.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  {pillar.description}
                </p>

                <div className="mt-auto pt-6">
                  <span className="block h-px w-10 bg-slate-200 transition-all duration-300 group-hover:w-full group-hover:bg-brand-blue/30" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
