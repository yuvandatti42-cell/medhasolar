import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Images, Maximize2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';
import { SHOWCASE_GALLERY_ITEMS } from '../data/showcaseGallery';
import ImageLightbox from './common/ImageLightbox';

/**
 * Split Action Cards + Editorial Quote + Why Choose Us Section
 * Includes a horizontal sliding solar photo showcase in the Why Choose Medha section.
 */
export default function SplitActionAndWhyUs({ onOpenGallery }) {
  const galleryRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const wrapTimerRef = useRef(null);
  const expectedScrollLeftRef = useRef(null);
  const hasCenteredStartRef = useRef(false);
  const dragStateRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0, didDrag: false });

  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const pauseTemporarily = (delayMs = 2400) => {
    setIsGalleryPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      setIsGalleryPaused(false);
    }, delayMs);
  };

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      if (wrapTimerRef.current) clearTimeout(wrapTimerRef.current);
    };
  }, []);

  // Initialize track in the middle copy so users can scroll freely both LEFT and RIGHT
  useEffect(() => {
    const container = galleryRef.current;
    if (!container || hasCenteredStartRef.current) return;
    const setWidth = container.scrollWidth / 3;
    if (setWidth > 0) {
      expectedScrollLeftRef.current = setWidth;
      container.scrollLeft = setWidth;
      hasCenteredStartRef.current = true;
    }
  }, []);

  // Auto-scroll loop (strictly yields whenever user hovers, drags, touches, scrolls, or opens full view)
  useEffect(() => {
    const container = galleryRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isGalleryPaused || activePhotoIndex !== null) return;

    let animationFrameId;
    let lastTime = performance.now();
    let floatScroll = container.scrollLeft;
    const pixelsPerSecond = 40;

    const tick = (now) => {
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (Math.abs(container.scrollLeft - floatScroll) > 3) {
        floatScroll = container.scrollLeft;
      }

      const setWidth = container.scrollWidth / 3;
      if (setWidth > 0) {
        floatScroll += pixelsPerSecond * delta;
        if (floatScroll >= setWidth * 2) {
          floatScroll -= setWidth;
        } else if (floatScroll < setWidth) {
          floatScroll += setWidth;
        }
        expectedScrollLeftRef.current = floatScroll;
        container.scrollLeft = floatScroll;
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isGalleryPaused, activePhotoIndex]);

  // Global mouse drag-to-scroll listeners for desktop
  useEffect(() => {
    const handleWindowMouseMove = (e) => {
      if (!dragStateRef.current.isDown) return;
      const container = galleryRef.current;
      if (!container) return;
      const dx = e.clientX - dragStateRef.current.startX;
      if (Math.abs(dx) > 6) {
        dragStateRef.current.didDrag = true;
        expectedScrollLeftRef.current = dragStateRef.current.startScrollLeft - dx;
        container.scrollLeft = expectedScrollLeftRef.current;
      }
    };

    const handleWindowMouseUp = () => {
      if (!dragStateRef.current.isDown) return;
      dragStateRef.current.isDown = false;
      setIsDragging(false);
      pauseTemporarily(2400);
      setTimeout(() => {
        dragStateRef.current.didDrag = false;
      }, 0);
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, []);

  const handleGalleryMouseDown = (e) => {
    if (e.button !== 0) return;
    const container = galleryRef.current;
    if (!container) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
      didDrag: false,
    };
    setIsDragging(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    setIsGalleryPaused(true);
  };

  const handleGalleryScroll = () => {
    const container = galleryRef.current;
    if (!container) return;

    const isAutoTick =
      expectedScrollLeftRef.current !== null &&
      Math.abs(container.scrollLeft - expectedScrollLeftRef.current) <= 2;

    if (!isAutoTick) {
      pauseTemporarily(2400);
    }

    // Re-center silently after scroll momentum settles so infinite left/right scrolling never runs out
    if (wrapTimerRef.current) clearTimeout(wrapTimerRef.current);
    wrapTimerRef.current = setTimeout(() => {
      const el = galleryRef.current;
      if (!el || dragStateRef.current.isDown) return;
      const setWidth = el.scrollWidth / 3;
      if (setWidth <= 0) return;
      if (el.scrollLeft < setWidth * 0.25) {
        expectedScrollLeftRef.current = el.scrollLeft + setWidth;
        el.scrollLeft += setWidth;
      } else if (el.scrollLeft > setWidth * 2.15) {
        expectedScrollLeftRef.current = el.scrollLeft - setWidth;
        el.scrollLeft -= setWidth;
      }
    }, 180);
  };

  const stepGallery = (direction) => {
    const container = galleryRef.current;
    if (!container) return;
    pauseTemporarily(2800);

    const step = 360;
    const setWidth = container.scrollWidth / 3;

    if (setWidth > 0) {
      if (direction === -1 && container.scrollLeft <= setWidth * 0.35) {
        expectedScrollLeftRef.current = container.scrollLeft + setWidth;
        container.scrollLeft += setWidth;
      } else if (direction === 1 && container.scrollLeft >= setWidth * 1.95) {
        expectedScrollLeftRef.current = container.scrollLeft - setWidth;
        container.scrollLeft -= setWidth;
      }
    }

    expectedScrollLeftRef.current = null;
    container.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  const featuredShowcase = SHOWCASE_GALLERY_ITEMS.filter((item) => item.featured);
  const loopedShowcase = [...featuredShowcase, ...featuredShowcase, ...featuredShowcase];

  return (
    <section id="why-us" className="py-10 sm:py-16 md:py-24 bg-white border-b border-slate-100 relative overflow-hidden">
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-300 whitespace-nowrap">
          Why • Medha
        </span>
      </div>

      <div className="section-container max-w-5xl space-y-10 md:space-y-14">
        {/* PART B: Editorial 2-Column Quote Band */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start py-4 border-y border-slate-100">
          <div className="md:col-span-4">
            <span className="text-xs font-medium text-slate-400 block">
              — Clean Energy Perspective
            </span>
            <span className="text-xs font-bold text-medha-navy block mt-1">
              {COMPANY_INFO.legalName} • {COMPANY_INFO.location.city}
            </span>
          </div>

          <div className="md:col-span-8">
            <blockquote className="text-lg sm:text-xl font-medium text-medha-ink leading-relaxed tracking-[-0.01em]">
              &ldquo;Switching to solar lets homeowners and businesses{' '}
              <mark className="bg-amber-200/80 text-medha-ink px-1.5 py-0.5 rounded font-semibold">
                reduce grid dependency
              </mark>{' '}
              while turning sunny rooftops into{' '}
              <mark className="bg-amber-200/80 text-medha-ink px-1.5 py-0.5 rounded font-semibold">
                long-term clean power
              </mark>{' '}
              across Tirupati and Andhra Pradesh.&rdquo;
            </blockquote>
          </div>
        </div>

        {/* PART C: Why Choose Us — Full-Width Large Sliding Solar Showcase */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-medha-orange/10 border border-medha-orange/20 text-[11px] font-bold uppercase tracking-wider text-medha-orange mb-3">
              Why Choose Medha Enterprises
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-medha-navy tracking-tight leading-tight">
              Solar Solutions. <br className="sm:hidden" />
              Built to Perform.
            </h2>
            <p className="hidden md:block text-xs sm:text-sm text-slate-500 mt-1">
              Explore solar system configurations across residential, commercial, and outdoor applications.
            </p>
          </div>

          {/* Top-Right Prev / Next Buttons (Matching Uploaded Reference) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => stepGallery(-1)}
              aria-label="Scroll showcase left"
              className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-medha-navy shadow-xs flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepGallery(1)}
              aria-label="Scroll showcase right"
              className="w-10 h-10 rounded-full bg-medha-navy hover:bg-medha-orange text-white shadow-sm flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Large Sliding Image Track (Edge-to-Edge + User Scroll & Tap for Full View) */}
      <div
        className="relative mt-8"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') {
            if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
            setIsGalleryPaused(true);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && !dragStateRef.current.isDown) {
            setIsGalleryPaused(false);
          }
        }}
        onTouchStart={() => {
          if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
          setIsGalleryPaused(true);
        }}
        onTouchEnd={() => pauseTemporarily(2400)}
        onTouchCancel={() => pauseTemporarily(2400)}
        onFocus={() => setIsGalleryPaused(true)}
        onBlur={() => pauseTemporarily(1800)}
      >
        <div
          ref={galleryRef}
          onMouseDown={handleGalleryMouseDown}
          onScroll={handleGalleryScroll}
          className={`flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-12 py-2 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {loopedShowcase.map((item, idx) => {
            const baseIndex = idx % featuredShowcase.length;
            return (
              <button
                key={`${item.id || item.tag}-${idx}`}
                type="button"
                title={`${item.tag} — Click for full view`}
                aria-label={`Open full view of ${item.tag}`}
                onClick={() => {
                  if (dragStateRef.current.didDrag) return;
                  setActivePhotoIndex(baseIndex);
                }}
                className={`group relative shrink-0 ${item.frameClass} h-[300px] sm:h-[350px] lg:h-[380px] rounded-2xl overflow-hidden border border-slate-300/80 bg-slate-100 shadow-subtle hover:shadow-premium transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-medha-orange`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  className={`w-full h-full ${item.imgClass} group-hover:scale-105 transition-transform duration-500 pointer-events-none`}
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/55 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-85 sm:opacity-75 group-hover:opacity-100 group-hover:bg-medha-orange transition-all duration-200 shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 px-4 flex flex-col items-center gap-2.5">
          <p className="text-center text-[11px] sm:text-xs text-slate-400">
            Swipe or drag to scroll freely • Tap any photo for full view
          </p>

          {onOpenGallery && (
            <button
              type="button"
              onClick={onOpenGallery}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-medha-navy hover:bg-medha-orange text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <Images className="w-4 h-4 text-medha-amber" />
              <span>Tap for More Photos &amp; Videos ({SHOWCASE_GALLERY_ITEMS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <ImageLightbox
        items={featuredShowcase}
        activeIndex={activePhotoIndex}
        onChangeIndex={setActivePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
      />
    </section>
  );
}
