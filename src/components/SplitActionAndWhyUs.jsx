import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const SOLAR_SHOWCASE_IMAGES = [
  {
    src: '/images/hero/solar-rooftop-hero.jpg',
    alt: 'Residential rooftop solar PV panels in daylight',
    tag: 'Residential Rooftop',
  },
  {
    src: '/images/hero/solar-commercial-rooftop.jpg',
    alt: 'Commercial building rooftop solar array',
    tag: 'Commercial Rooftop',
  },
  {
    src: '/images/services/solar-applications.jpg',
    alt: 'Modern rooftop solar and outdoor solar street lighting',
    tag: 'Street Lighting & Homes',
  },
  {
    src: '/images/hero/hero-bg.jpg',
    alt: 'Multi-building commercial rooftop solar installation',
    tag: 'Institutional Solar',
  },
  {
    src: '/images/hero/panel-studio-vertical.jpg',
    alt: 'All-black monocrystalline photovoltaic solar panel',
    tag: 'Tier-1 PV Modules',
  },
  {
    src: '/images/hero/scenic-solar-horizon.jpg',
    alt: 'Large-scale solar PV array under clear blue sky',
    tag: 'High-Yield Solar Arrays',
  },
];

/**
 * Split Action Cards + Editorial Quote + Why Choose Us Section
 * Includes a horizontal sliding solar photo showcase in the Why Choose Medha section.
 */
export default function SplitActionAndWhyUs({ onSelectService }) {
  const galleryRef = useRef(null);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);

  useEffect(() => {
    const container = galleryRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isGalleryPaused) return;

    let animationFrameId;
    let lastTime = performance.now();
    let floatScroll = container.scrollLeft;
    const pixelsPerSecond = 44;

    const tick = (now) => {
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (Math.abs(container.scrollLeft - floatScroll) > 3) {
        floatScroll = container.scrollLeft;
      }

      const halfScroll = container.scrollWidth / 2;
      if (halfScroll > 0) {
        floatScroll += pixelsPerSecond * delta;
        if (floatScroll >= halfScroll) {
          floatScroll -= halfScroll;
        }
        container.scrollLeft = floatScroll;
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isGalleryPaused]);

  const stepGallery = (direction) => {
    const container = galleryRef.current;
    if (!container) return;
    const step = 390;
    const halfScroll = container.scrollWidth / 2;

    if (direction === -1 && container.scrollLeft <= 10 && halfScroll > 0) {
      container.scrollLeft = halfScroll;
    }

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

  const loopedShowcase = [...SOLAR_SHOWCASE_IMAGES, ...SOLAR_SHOWCASE_IMAGES];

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
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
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

      {/* Full-Width Large Sliding Image Track (Edge-to-Edge like Reference) */}
      <div
        className="relative mt-8"
        onMouseEnter={() => setIsGalleryPaused(true)}
        onMouseLeave={() => setIsGalleryPaused(false)}
        onTouchStart={() => setIsGalleryPaused(true)}
        onTouchEnd={() => setIsGalleryPaused(false)}
        onFocus={() => setIsGalleryPaused(true)}
        onBlur={() => setIsGalleryPaused(false)}
      >
        <div
          ref={galleryRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-12 py-2 cursor-grab active:cursor-grabbing"
        >
          {loopedShowcase.map((item, idx) => (
            <div
              key={`${item.tag}-${idx}`}
              title={item.tag}
              className="group shrink-0 w-[290px] sm:w-[340px] lg:w-[380px] h-[320px] sm:h-[370px] lg:h-[400px] rounded-2xl overflow-hidden border border-slate-300/80 bg-slate-100 shadow-subtle hover:shadow-premium transition-all duration-300"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
