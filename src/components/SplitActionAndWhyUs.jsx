import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const SOLAR_SHOWCASE_IMAGES = [
  {
    src: '/images/showcase/im1.png',
    alt: 'Elevated residential GI rooftop solar mounting structure in Tirupati',
    tag: 'Elevated Rooftop Structure',
    frameClass: 'w-[240px] sm:w-[275px] lg:w-[300px]',
    imgClass: 'object-cover object-[50%_26%]',
  },
  {
    src: '/images/showcase/im2.png',
    alt: 'Deye solar inverter with AC and DC distribution boxes and neat conduit wiring',
    tag: 'Inverter & Protection Setup',
    frameClass: 'w-[235px] sm:w-[270px] lg:w-[295px]',
    imgClass: 'object-cover object-[50%_38%]',
  },
  {
    src: '/images/showcase/im3.png',
    alt: 'Rooftop PV solar panel array installation on sheet roof in Tirupati',
    tag: 'Sheet-Roof PV Array',
    frameClass: 'w-[320px] sm:w-[410px] lg:w-[460px]',
    imgClass: 'object-cover object-[58%_40%]',
  },
  {
    src: '/images/showcase/im4.png',
    alt: 'Board-mounted Deye solar inverter with ACDB, DCDB, and conduit trunking',
    tag: 'Board-Mounted ACDB & DCDB',
    frameClass: 'w-[320px] sm:w-[410px] lg:w-[460px]',
    imgClass: 'object-cover object-[49%_42%]',
  },
  {
    src: '/images/showcase/im5.png',
    alt: 'High-rise rooftop solar structure installed above overhead water tanks',
    tag: 'High-Rise Terrace Solar',
    frameClass: 'w-[235px] sm:w-[270px] lg:w-[295px]',
    imgClass: 'object-cover object-[50%_36%]',
  },
];

/**
 * Split Action Cards + Editorial Quote + Why Choose Us Section
 * Includes a horizontal sliding solar photo showcase in the Why Choose Medha section.
 */
export default function SplitActionAndWhyUs({ onSelectService }) {
  const galleryRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const wrapTimerRef = useRef(null);
  const expectedScrollLeftRef = useRef(null);
  const hasCenteredStartRef = useRef(false);
  const dragStateRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0, didDrag: false });
  const lightboxTouchXRef = useRef(null);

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

  // Keyboard navigation + body scroll lock for Full View Lightbox
  useEffect(() => {
    if (activePhotoIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePhotoIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev - 1 + SOLAR_SHOWCASE_IMAGES.length) % SOLAR_SHOWCASE_IMAGES.length);
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev + 1) % SOLAR_SHOWCASE_IMAGES.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhotoIndex]);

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

  const scrollToContact = (serviceName) => {
    if (serviceName && onSelectService) {
      onSelectService(serviceName);
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const loopedShowcase = [...SOLAR_SHOWCASE_IMAGES, ...SOLAR_SHOWCASE_IMAGES, ...SOLAR_SHOWCASE_IMAGES];
  const activePhoto = activePhotoIndex !== null ? SOLAR_SHOWCASE_IMAGES[activePhotoIndex] : null;

  return (
    <section id="why-us" className="py-10 sm:py-16 md:py-24 bg-white border-b border-slate-100 relative overflow-hidden">
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-300 whitespace-nowrap">
          Why • Medha
        </span>
      </div>

      <div className="section-container max-w-5xl space-y-12 md:space-y-20">
        {/* PART A: 2-Card Split Action Grid (Compact side-by-side on mobile, unchanged on desktop) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:gap-6">
          {/* Left Card: Atmospheric Photo Card */}
          <div className="relative rounded-xl md:rounded-2xl overflow-hidden min-h-[190px] sm:min-h-[240px] md:min-h-[320px] p-3.5 sm:p-5 md:p-8 flex flex-col justify-between text-white shadow-premium group">
            <img
              src="/images/hero/solar-rooftop-hero.jpg"
              alt="Residential rooftop solar installation"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-medha-ink/80 via-medha-ink/55 to-medha-ink/90" />

            <h3 className="relative z-10 text-xs sm:text-base md:text-2xl font-bold tracking-tight leading-snug max-w-xs">
              Deploy rooftop solar with Medha Enterprises
            </h3>

            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4 pt-3 md:pt-8">
              <p className="text-[10px] sm:text-xs text-slate-200 md:max-w-[230px] leading-snug md:leading-relaxed">
                We help you choose the right residential solar setup and navigate net-metering &amp; scheme rules.
              </p>
              <button
                type="button"
                onClick={() => scrollToContact('Residential Solar Systems')}
                className="self-start md:self-auto shrink-0 inline-flex items-center gap-1 md:gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-medha-amber hover:bg-medha-orange text-medha-ink hover:text-white text-[10px] sm:text-xs font-bold transition-colors"
              >
                <span>Get started</span>
                <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Card: Minimal Light Card with Diagonal Gradient Bars */}
          <div className="relative rounded-xl md:rounded-2xl overflow-hidden min-h-[190px] sm:min-h-[240px] md:min-h-[320px] p-3.5 sm:p-5 md:p-8 flex flex-col justify-between bg-[#EEF0F3] border border-slate-200/80 diagonal-bars-bg">
            <h3 className="relative z-10 text-xs sm:text-lg md:text-3xl font-bold text-medha-ink tracking-tight leading-snug max-w-xs">
              Looking for commercial or outdoor solar?
            </h3>

            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4 pt-3 md:pt-8">
              <p className="text-[10px] sm:text-xs text-slate-600 md:max-w-[230px] leading-snug md:leading-relaxed">
                We also deliver commercial rooftop power, solar street lighting, solar fencing, and solar water systems.
              </p>
              <button
                type="button"
                onClick={() => scrollToContact('Commercial Solar Systems')}
                className="self-start md:self-auto shrink-0 inline-flex items-center gap-1 md:gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white hover:bg-medha-ink text-medha-ink hover:text-white border border-slate-200 text-[10px] sm:text-xs font-bold shadow-sm transition-colors"
              >
                <span>Contact us</span>
                <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
              </button>
            </div>
          </div>
        </div>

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
            const baseIndex = idx % SOLAR_SHOWCASE_IMAGES.length;
            return (
              <button
                key={`${item.tag}-${idx}`}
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

        <p className="text-center text-[11px] sm:text-xs text-slate-400 mt-3 px-4">
          Swipe or drag to scroll freely • Tap any photo for full view
        </p>
      </div>

      {/* Full-View Uncropped Image Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full view: ${activePhoto.tag}`}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-6"
          onClick={() => setActivePhotoIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between gap-3 text-white pt-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold tracking-tight truncate">{activePhoto.tag}</p>
              <p className="text-[11px] text-slate-400">
                {activePhotoIndex + 1} / {SOLAR_SHOWCASE_IMAGES.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePhotoIndex(null)}
              aria-label="Close full view"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image + Prev/Next Controls */}
          <div
            className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-3 min-h-0"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              lightboxTouchXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (lightboxTouchXRef.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? lightboxTouchXRef.current;
              const diff = endX - lightboxTouchXRef.current;
              lightboxTouchXRef.current = null;
              if (Math.abs(diff) > 45) {
                setActivePhotoIndex((prev) =>
                  diff > 0
                    ? (prev - 1 + SOLAR_SHOWCASE_IMAGES.length) % SOLAR_SHOWCASE_IMAGES.length
                    : (prev + 1) % SOLAR_SHOWCASE_IMAGES.length
                );
              }
            }}
          >
            <button
              type="button"
              onClick={() =>
                setActivePhotoIndex((prev) => (prev - 1 + SOLAR_SHOWCASE_IMAGES.length) % SOLAR_SHOWCASE_IMAGES.length)
              }
              aria-label="Previous photo"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white items-center justify-center transition-colors mr-3 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-w-full max-h-[72vh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none"
            />

            <button
              type="button"
              onClick={() => setActivePhotoIndex((prev) => (prev + 1) % SOLAR_SHOWCASE_IMAGES.length)}
              aria-label="Next photo"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white items-center justify-center transition-colors ml-3 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Mobile Prev/Next + Thumbnail Strip */}
          <div
            className="w-full max-w-3xl flex flex-col items-center gap-3 pb-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex sm:hidden items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex((prev) => (prev - 1 + SOLAR_SHOWCASE_IMAGES.length) % SOLAR_SHOWCASE_IMAGES.length)
                }
                aria-label="Previous photo"
                className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white text-xs font-semibold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePhotoIndex((prev) => (prev + 1) % SOLAR_SHOWCASE_IMAGES.length)}
                aria-label="Next photo"
                className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white text-xs font-semibold flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto max-w-full px-1 py-1">
              {SOLAR_SHOWCASE_IMAGES.map((thumb, idx) => (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={`View ${thumb.tag}`}
                  className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    idx === activePhotoIndex
                      ? 'border-medha-orange scale-105 opacity-100'
                      : 'border-white/25 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={thumb.src} alt={thumb.tag} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
