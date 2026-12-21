import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 96;

/**
 * Formats a 1-indexed frame number to its optimized WebP public path.
 * Source originals remain untouched in `public/images/herosection/`.
 */
function getFrameUrl(index) {
  const padded = String(index).padStart(3, '0');
  return `/images/herosection-webp/frame-${padded}.webp`;
}

/**
 * Draws an image onto a canvas using CSS `object-cover` math so the
 * Four Laban studio sequence fills the viewport cleanly without distortion.
 */
function drawCoverImage(ctx, img, width, height) {
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;

  let drawWidth;
  let drawHeight;
  let offsetX;
  let offsetY;

  if (canvasRatio > imgRatio) {
    drawWidth = width;
    drawHeight = width / imgRatio;
    offsetX = 0;
    offsetY = (height - drawHeight) * 0.5;
  } else {
    drawHeight = height;
    drawWidth = height * imgRatio;
    offsetX = (width - drawWidth) * 0.5;
    offsetY = 0;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

/**
 * High-DPI HTML5 Canvas image-sequence scroll controller.
 *
 * Uses CSS `sticky` pinning on the outer hero wrapper (instead of GSAP DOM
 * reparenting `pin: true`) so navigating away mid-scroll never conflicts with
 * React 18's virtual DOM unmounting or leaves stale `.pin-spacer` wrappers.
 */
export function useScrollVideoController({
  sectionRef,
  canvasRef,
  totalFrames = TOTAL_FRAMES,
} = {}) {
  const [progress, setProgress] = useState(0);
  const [loadedRatio, setLoadedRatio] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const imagesRef = useRef([]);
  const loadedFlagsRef = useRef([]);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const scrollTriggerRef = useRef(null);
  const rafIdRef = useRef(null);

  // Find the nearest already-loaded frame so scrolling never flashes blank
  const getNearestLoadedImage = useCallback(
    (targetIdx) => {
      const images = imagesRef.current;
      const flags = loadedFlagsRef.current;

      if (flags[targetIdx] && images[targetIdx]) {
        return images[targetIdx];
      }

      for (let offset = 1; offset < totalFrames; offset += 1) {
        const before = targetIdx - offset;
        const after = targetIdx + offset;
        if (before >= 0 && flags[before] && images[before]) {
          return images[before];
        }
        if (after < totalFrames && flags[after] && images[after]) {
          return images[after];
        }
      }

      return null;
    },
    [totalFrames]
  );

  // Resize canvas backing buffer to crisp DPR (capped at 2 for GPU efficiency)
  const renderFrame = useCallback(
    (frameIdx, forceRedraw = false) => {
      const canvas = canvasRef?.current;
      if (!canvas) return;

      if (!forceRedraw && frameIdx === lastDrawnFrameRef.current) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = getNearestLoadedImage(frameIdx);
      if (img) {
        drawCoverImage(ctx, img, targetW, targetH);
        lastDrawnFrameRef.current = frameIdx;
      }
    },
    [canvasRef, getNearestLoadedImage]
  );

  // Progressive frame preloader: frame 1 -> keyframes -> remaining frames
  useEffect(() => {
    let cancelled = false;
    const images = new Array(totalFrames);
    const flags = new Array(totalFrames).fill(false);
    imagesRef.current = images;
    loadedFlagsRef.current = flags;

    let loadedCount = 0;

    const priorityOrder = [0];
    for (let i = 4; i < totalFrames; i += 4) {
      priorityOrder.push(i);
    }
    if (!priorityOrder.includes(totalFrames - 1)) {
      priorityOrder.push(totalFrames - 1);
    }
    for (let i = 1; i < totalFrames; i += 1) {
      if (!priorityOrder.includes(i)) {
        priorityOrder.push(i);
      }
    }

    const loadSingleFrame = (zeroIdx) =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = getFrameUrl(zeroIdx + 1);

        const markDone = () => {
          if (cancelled) {
            resolve();
            return;
          }
          images[zeroIdx] = img;
          flags[zeroIdx] = true;
          loadedCount += 1;

          if (zeroIdx === 0) {
            setFirstFrameReady(true);
            renderFrame(0, true);
          } else {
            const desiredFrame = Math.round(
              smoothProgressRef.current * (totalFrames - 1)
            );
            if (Math.abs(desiredFrame - zeroIdx) <= 2) {
              renderFrame(desiredFrame, true);
            }
          }

          setLoadedRatio(loadedCount / totalFrames);
          resolve();
        };

        img.onload = markDone;
        img.onerror = () => resolve();
      });

    async function runProgressiveLoad() {
      await loadSingleFrame(priorityOrder[0]);

      const rest = priorityOrder.slice(1);
      const batchSize = 6;
      for (let i = 0; i < rest.length && !cancelled; i += batchSize) {
        const chunk = rest.slice(i, i + batchSize);
        await Promise.all(chunk.map(loadSingleFrame));
      }
    }

    runProgressiveLoad();

    return () => {
      cancelled = true;
    };
  }, [totalFrames, renderFrame]);

  // Redraw canvas cleanly on viewport resize
  useEffect(() => {
    const handleResize = () => {
      const idx = Math.round(smoothProgressRef.current * (totalFrames - 1));
      renderFrame(idx, true);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [totalFrames, renderFrame]);

  // Track scroll progress across the outer sticky-scroll wrapper (no DOM reparenting)
  useEffect(() => {
    const trackEl = sectionRef?.current;
    if (!trackEl) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: trackEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
          if (prefersReducedMotion) {
            smoothProgressRef.current = self.progress;
            setProgress(self.progress);
            const idx = Math.round(self.progress * (totalFrames - 1));
            renderFrame(idx);
          }
        },
      });
    }, trackEl);

    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;

      const nextProgress = prefersReducedMotion
        ? target
        : Math.abs(target - current) < 0.0006
          ? target
          : current + (target - current) * 0.16;

      smoothProgressRef.current = nextProgress;

      const frameIdx = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(nextProgress * (totalFrames - 1)))
      );
      renderFrame(frameIdx);

      setProgress((prev) =>
        Math.abs(prev - nextProgress) > 0.0012 ? nextProgress : prev
      );

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
      ctx.revert();
    };
  }, [sectionRef, totalFrames, renderFrame]);

  // Smooth jump helper for clickable progress dots
  const scrollToProgress = useCallback(
    (normalizedTarget) => {
      const trackEl = sectionRef?.current;
      if (!trackEl) return;
      const clamped = Math.max(0, Math.min(1, normalizedTarget));
      const maxScroll = Math.max(0, trackEl.offsetHeight - window.innerHeight);
      const y = trackEl.offsetTop + maxScroll * clamped;
      window.scrollTo({ top: y, behavior: 'smooth' });
    },
    [sectionRef]
  );

  return {
    progress,
    loadedRatio,
    firstFrameReady,
    totalFrames,
    scrollToProgress,
  };
}
