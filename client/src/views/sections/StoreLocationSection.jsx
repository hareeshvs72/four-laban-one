import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { locationData } from '../../models/locationModel';

gsap.registerPlugin(ScrollTrigger);

export default function StoreLocationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.location-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="relative bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="location-reveal max-w-xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
            Visit Us
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-brand-ink sm:text-4xl lg:text-5xl">
            Stop by for something chilled.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">
            Find our dessert bar right opposite Mandi Manzil along NH 66 in
            Karunagappally — open daily until midnight.
          </p>
        </div>

        {/* Split Layout */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Info Card */}
          <div className="location-reveal flex flex-col justify-between rounded-4xl border border-slate-200/70 bg-brand-surface p-8 shadow-soft sm:p-10 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue-light px-3.5 py-1.5 text-xs font-semibold text-brand-blue">
                <MapPin className="h-3.5 w-3.5" />
                {locationData.landmark}
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-brand-ink">
                Four Laban — {locationData.landmark}, {locationData.town}
              </h3>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white text-brand-blue shadow-sm">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                      Address
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-brand-ink">
                      {locationData.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white text-brand-blue shadow-sm">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm font-medium text-brand-ink">
                      {locationData.hours}
                    </p>
                    <p className="mt-0.5 text-xs text-brand-muted">
                      {locationData.hoursNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white text-brand-blue shadow-sm">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                      Phone
                    </p>
                    <a
                      href={locationData.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-brand-ink transition hover:text-brand-blue"
                    >
                      {locationData.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white text-brand-blue shadow-sm">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                      Social
                    </p>
                    <a
                      href={locationData.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-sm font-medium text-brand-ink transition hover:text-brand-blue"
                    >
                      {locationData.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Pills */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={locationData.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-pill transition hover:-translate-y-0.5 hover:bg-brand-blue-dark"
              >
                Get Directions
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={locationData.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white px-5 py-3 text-sm font-medium text-brand-ink shadow-sm transition hover:border-brand-blue/40 hover:text-brand-blue"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="location-reveal relative min-h-[380px] overflow-hidden rounded-2xl border border-slate-200/70 bg-brand-surface shadow-soft lg:col-span-7 lg:min-h-[480px]">
            <iframe
              title="Four Laban Store Location Map — Opp. Mandi Manzil, Karunagappally"
              src={locationData.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full border-0 grayscale-[18%] contrast-[1.02] lg:min-h-[480px]"
            />

            {/* Floating minimal map pin card */}
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex justify-start sm:right-auto">
              <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-slate-200/80 bg-white/90 px-4 py-2.5 shadow-card backdrop-blur-md">
                <span className="flex h-9 w-9 items-center justify-center">
                  <img
                    src="/images/four-laban-logo.png"
                    alt="Four Laban"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="pr-1">
                  <p className="text-xs font-bold text-brand-ink">Four Laban</p>
                  <p className="text-[11px] text-brand-muted">
                    {locationData.landmark}, {locationData.town}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
