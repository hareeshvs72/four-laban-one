import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { useScrollVideoController } from '../../controllers/useScrollVideoController';
import { heroStages } from '../../models/locationModel';

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

/**
 * Smoothly computes a beat's normalized visibility envelope (0 -> 1 -> 0)
 * over its configured scroll progress window `[start, end]`.
 */
function getBeatEnvelope(progress, start, end, fade = 0.055) {
  if (progress <= start - fade || progress >= end + fade) return 0;
  if (progress < start) return clamp01((progress - (start - fade)) / fade);
  if (progress > end) return clamp01((end + fade - progress) / fade);
  return 1;
}

/**
 * Computes subtle vertical & horizontal parallax offset inside a beat
 * so text glides organically alongside the descending dessert layers.
 */
function getBeatOffset(progress, start, end, align) {
  const center = (start + end) * 0.5;
  const rel = clamp01((progress - start) / Math.max(end - start, 0.01));
  const y = (0.5 - rel) * 38;
  const xBase = align === 'right' ? 22 : -22;
  const distFromCenter = Math.abs(progress - center) / Math.max((end - start) * 0.65, 0.01);
  const x = xBase * Math.min(1, distFromCenter);
  return { x, y };
}

export default function HomeHeroSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  const {
    progress,
    loadedRatio,
    firstFrameReady,
    totalFrames,
    scrollToProgress,
  } = useScrollVideoController({
    sectionRef,
    canvasRef,
    totalFrames: 96,
  });

  const currentFrame = Math.min(
    totalFrames,
    Math.max(1, Math.round(progress * (totalFrames - 1)) + 1)
  );

  // Active index for progress rail dots
  const activeDotIndex = heroStages.findIndex(
    (beat) => progress >= beat.range[0] && progress <= beat.range[1]
  );

  const loadingPercent = Math.round(loadedRatio * 100);
  const showLoadingHint = loadingPercent < 100;

  return (
    <div id="home" ref={sectionRef} className="relative h-[400vh] w-full bg-[#F1F5F9]">
      <section className="sticky top-0 flex h-[100svh] min-h-[600px] w-full flex-col justify-between overflow-hidden bg-[#F1F5F9] pt-[72px]">
      {/* Full-bleed DPR-sharp HTML5 Canvas scrubbing all 96 dessert assembly frames */}
      <canvas
        ref={canvasRef}
        aria-label="Four Laban signature dessert assembling layer by layer as you scroll"
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          firstFrameReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Instant first-paint placeholder image before canvas draws frame 1 */}
      {!firstFrameReady && (
        <img
          src="/images/herosection-webp/frame-001.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Subtle directional editorial scrims for crisp text legibility on top of bright counter & blue tile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0)_32%,rgba(15,23,42,0.18)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/55 via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white/80 via-white/30 to-transparent"
      />

      {/* Scroll-driven feature text overlays layered directly on top of the canvas */}
      <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-7xl items-center px-6 pt-[72px] lg:px-10">
        {heroStages.map((beat) => {
          const isOpening = beat.kind === 'hero';
          const isFinale = beat.kind === 'finale';

          // Opening starts visible at 0%; finale stays crisp through 100%
          const rawOpacity = isOpening
            ? clamp01(1 - (progress - 0.11) / 0.08)
            : isFinale
              ? clamp01((progress - 0.85) / 0.07)
              : getBeatEnvelope(progress, beat.range[0], beat.range[1], 0.05);

          const isVisible = rawOpacity > 0.02;
          const { x, y } = isOpening
            ? { x: 0, y: -progress * 90 }
            : isFinale
              ? { x: 0, y: (1 - rawOpacity) * 28 }
              : getBeatOffset(progress, beat.range[0], beat.range[1], beat.align);

          const alignmentClass =
            beat.align === 'right'
              ? 'ml-auto text-right items-end'
              : 'mr-auto text-left items-start';

          return (
            <div
              key={beat.id}
              aria-hidden={!isVisible}
              style={{
                opacity: rawOpacity,
                transform: `translate3d(${x}px, ${y}px, 0)`,
              }}
              className={`absolute inset-x-6 flex flex-col will-change-transform sm:inset-x-8 lg:inset-x-10 ${
                isVisible ? '' : 'invisible'
              }`}
            >
              <div
                className={`flex w-full max-w-md flex-col ${alignmentClass} ${
                  isOpening || isFinale
                    ? 'rounded-3xl border border-white/75 bg-white/80 p-6 shadow-card backdrop-blur-md sm:p-8'
                    : 'rounded-3xl border border-white/80 bg-white/85 p-6 shadow-card backdrop-blur-md sm:p-7'
                }`}
              >
                {/* Eyebrow / Step pill */}
                {isOpening || isFinale ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue-light/95 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    <Sparkles className="h-3.5 w-3.5" />
                    {beat.eyebrow}
                  </span>
                ) : (
                  <div
                    className={`flex items-center gap-2.5 ${
                      beat.align === 'right' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue text-[11px] font-bold text-white shadow-sm">
                      {beat.step}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                      {beat.percentLabel}
                    </span>
                  </div>
                )}

                {/* Main animated headline */}
                <h2
                  className={`mt-4 font-display font-extrabold tracking-[-0.03em] text-brand-ink ${
                    isOpening || isFinale
                      ? 'text-3xl leading-[1.08] sm:text-4xl lg:text-5xl'
                      : 'text-2xl leading-[1.12] sm:text-3xl lg:text-4xl'
                  }`}
                >
                  {beat.title}
                </h2>

                {/* Feature copy */}
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-[15px]">
                  {beat.detail}
                </p>

                {/* Crisp micro feature pills */}
                {beat.tags?.length > 0 && (
                  <div
                    className={`mt-5 flex flex-wrap gap-2 ${
                      beat.align === 'right' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {beat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-ink shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action CTAs shown on opening & assembled finale */}
                {(isOpening || isFinale) && (
                  <div
                    className={`pointer-events-auto mt-6 flex flex-wrap gap-3 ${
                      beat.align === 'right' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <Link
                      to="/desserts"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white shadow-pill transition hover:-translate-y-0.5 hover:bg-brand-blue-dark"
                    >
                      Explore Desserts
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to={isFinale ? '/store-location' : '/our-nature'}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-medium text-brand-ink shadow-sm transition hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      {isFinale && <MapPin className="h-4 w-4 text-brand-blue" />}
                      {isFinale ? 'Visit Store' : 'Our Nature'}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom minimalist scroll rail, clickable beat dots & preload indicator */}
      <div className="relative z-20 mx-auto mt-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 pb-6 lg:px-10">
        {/* Clickable sequence chapter dots */}
        <div className="hidden items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-3.5 py-2 shadow-sm backdrop-blur-md sm:flex">
          {heroStages.map((beat, idx) => {
            const target =
              idx === 0
                ? 0
                : idx === heroStages.length - 1
                  ? 1
                  : (beat.range[0] + beat.range[1]) * 0.5;
            const isActive =
              activeDotIndex === idx ||
              (activeDotIndex === -1 &&
                idx === heroStages.length - 1 &&
                progress > 0.9);

            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => scrollToProgress(target)}
                aria-label={`Jump to ${beat.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-brand-blue'
                    : 'w-2 bg-slate-300 hover:bg-brand-blue/50'
                }`}
              />
            );
          })}
        </div>

        {/* Center/right progress meter & frame status */}
        <div className="mx-auto flex items-center gap-3.5 rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 shadow-sm backdrop-blur-md sm:mx-0">
          <span className="text-[11px] font-semibold tabular-nums tracking-[0.14em] text-brand-muted">
            {String(currentFrame).padStart(2, '0')}/{totalFrames}
          </span>
          <div className="relative h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/80 sm:w-32">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-brand-blue transition-[width] duration-75"
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-ink">
            {showLoadingHint ? `${loadingPercent}%` : `${Math.round(progress * 100)}%`}
            <ArrowDown className="h-3.5 w-3.5 text-brand-blue" />
          </span>
        </div>
      </div>
      </section>
    </div>
  );
}
