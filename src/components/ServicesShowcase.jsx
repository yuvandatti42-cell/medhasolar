import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Home,
  Building2,
  SunMedium,
  ShieldCheck,
  Droplets,
  Check,
  Pause,
  Play,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const iconMap = {
  Home,
  Building2,
  SunMedium,
  ShieldCheck,
  Droplets,
};

/**
 * Runs a seamless continuous horizontal scroll loop on a duplicated track ref,
 * pausing automatically when interacted with or when reduced-motion is preferred.
 */
function useAutoHorizontalScroll(containerRef, paused, pixelsPerSecond) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || paused) return;

    let animationFrameId;
    let lastTime = performance.now();
    let floatScroll = container.scrollLeft;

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
  }, [containerRef, paused, pixelsPerSecond]);
}

export default function ServicesShowcase({ onSelectService }) {
  const scrollContainerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState(COMPANY_INFO.services[0].id);

  const scrollToContactWithService = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useAutoHorizontalScroll(scrollContainerRef, isPaused || userPaused, 52);

  const scrollByCards = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const step = 360;
    const halfScroll = container.scrollWidth / 2;

    if (direction === -1 && container.scrollLeft <= 10 && halfScroll > 0) {
      container.scrollLeft = halfScroll;
    }

    container.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  const focusServiceCard = (serviceId, index) => {
    setActiveServiceId(serviceId);
    const container = scrollContainerRef.current;
    if (!container) return;
    const card = container.querySelector(`[data-service-index="${index}"]`);
    if (card) {
      const targetLeft = card.offsetLeft - Math.max(16, (container.clientWidth - card.clientWidth) / 2);
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  // Top 3 Scenic Frosted-Glass Pillars (Template Image 1 Banner)
  const scenicPillars = [
    {
      tag: 'SOLAR • 01',
      title: 'RESIDENTIAL',
      subtitle: 'ROOFTOP SYSTEMS',
      desc: 'Clean rooftop solar power designed for independent houses and apartments to cut recurring grid electricity bills.',
      serviceTarget: 'Residential Solar Systems',
    },
    {
      tag: 'SOLAR • 02',
      title: 'COMMERCIAL',
      subtitle: 'BUSINESS POWER',
      desc: 'Scalable commercial rooftop installations for offices, shops, clinics, and institutions across Tirupati.',
      serviceTarget: 'Commercial Solar Systems',
    },
    {
      tag: 'SOLAR • 03',
      title: 'OUTDOOR',
      subtitle: 'LIGHTS, FENCE & WATER',
      desc: 'Automated solar street lighting, agricultural & plot solar fencing, and solar water heating & pumping solutions.',
      serviceTarget: 'Solar Street Lighting System',
    },
  ];

  // Duplicate services array once for seamless infinite continuous scrolling
  const loopedServices = [...COMPANY_INFO.services, ...COMPANY_INFO.services];

  return (
    <section id="services" className="bg-white">
      {/* PART A: Full-Width Scenic Landscape with 3 Frosted Glass Cards (Compact on mobile, unchanged on PC) */}
      <div className="relative py-6 sm:py-10 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero/scenic-solar-horizon.jpg"
            alt="Sunlit solar arrays in green landscape"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-slate-900/35" />
        </div>

        <div className="section-container max-w-5xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5">
            {scenicPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl md:rounded-2xl backdrop-blur-md bg-slate-900/45 border border-white/25 p-3.5 md:p-7 text-white flex flex-col justify-between min-h-0 md:min-h-[340px] shadow-floating hover:bg-slate-900/55 transition-all duration-300"
              >
                <div>
                  <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70 block mb-1 md:mb-5">
                    {pillar.tag}
                  </span>
                  <h3 className="text-sm md:text-2xl font-extrabold tracking-tight uppercase text-center mt-0.5 md:mt-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[9px] md:text-[11px] font-semibold uppercase tracking-[0.16em] md:tracking-[0.2em] text-amber-300 text-center mt-0.5 md:mt-1 mb-1.5 md:mb-6">
                    {pillar.subtitle}
                  </p>
                  <p className="text-[11px] md:text-sm text-white/85 leading-snug md:leading-relaxed text-center md:text-left">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-2.5 mt-2.5 md:pt-6 md:mt-6 border-t border-white/15 flex justify-center md:justify-start">
                  <button
                    type="button"
                    onClick={() => scrollToContactWithService(pillar.serviceTarget)}
                    className="inline-flex items-center gap-1.5 md:gap-2 px-3.5 py-1 md:px-4 md:py-1.5 rounded-full bg-medha-amber hover:bg-medha-orange text-medha-ink hover:text-white text-[11px] md:text-xs font-bold transition-colors"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PART B: Continuous Horizontal Scroll Services Strip */}
      <div className="py-16 sm:py-20 bg-medha-light/60 border-b border-slate-200/70 overflow-hidden">
        <div className="section-container max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-medha-orange/10 border border-medha-orange/20 text-[11px] font-bold uppercase tracking-wider text-medha-orange mb-3">
                Our 5 Core Solar Services
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-medha-ink tracking-[-0.03em]">
                Solar Solutions for Every Need
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-2">
                Scroll freely or hover to pause — click any solution below to jump straight to an enquiry.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 self-start lg:self-end">
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-label={userPaused ? 'Resume continuous scroll' : 'Pause continuous scroll'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-medha-orange/50 text-xs font-semibold text-medha-ink shadow-sm transition-colors"
              >
                {userPaused ? <Play className="w-3.5 h-3.5 text-medha-orange" /> : <Pause className="w-3.5 h-3.5 text-medha-orange" />}
                <span>{userPaused ? 'Auto-Scroll' : 'Pause'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollByCards(-1)}
                aria-label="Scroll services left"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-medha-ink hover:text-white text-medha-ink flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards(1)}
                aria-label="Scroll services right"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-medha-ink hover:text-white text-medha-ink flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick-Select Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {COMPANY_INFO.services.map((service, idx) => {
              const isSelected = activeServiceId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => focusServiceCard(service.id, idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-medha-ink text-white border-medha-ink shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-medha-orange/50 hover:text-medha-ink'
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Continuous Horizontal Scroll Track */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {/* Subtle Edge Gradients on Large Screens */}
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F9FBFC] to-transparent z-10" />
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F9FBFC] to-transparent z-10" />

          <div
            ref={scrollContainerRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-14 py-2 cursor-grab active:cursor-grabbing"
          >
            {loopedServices.map((service, index) => {
              const IconComp = iconMap[service.iconName] || SunMedium;
              const isHighlighted = activeServiceId === service.id;
              return (
                <article
                  key={`${service.id}-${index}`}
                  data-service-index={index}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  className={`group shrink-0 w-[290px] sm:w-[340px] lg:w-[360px] bg-white rounded-2xl border overflow-hidden shadow-subtle hover:shadow-premium transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                    isHighlighted ? 'border-medha-orange/50' : 'border-slate-200/80'
                  }`}
                >
                  <div>
                    {/* Service Visual */}
                    <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-medha-ink/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-medha-ink">
                        <IconComp className="w-3.5 h-3.5 text-medha-orange" />
                        <span>{service.subtitle}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg font-bold text-medha-ink tracking-tight mb-2">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {service.description}
                      </p>

                      <ul className="space-y-1.5">
                        {service.highlights.map((pt) => (
                          <li key={pt} className="flex items-center gap-2 text-xs text-slate-600">
                            <Check className="w-3.5 h-3.5 text-medha-blue shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Enquiry CTA */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => scrollToContactWithService(service.title)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-medha-light hover:bg-medha-ink text-medha-ink hover:text-white border border-slate-200 hover:border-medha-ink text-xs font-semibold transition-colors"
                    >
                      <span>Select &amp; Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* PART C: Big Typographic Statement with Inline Pill Badge + Brand Partners Strip */}
      <div className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="section-container max-w-4xl text-center">
          <p className="text-2xl sm:text-4xl font-semibold text-slate-400 tracking-[-0.03em] leading-[1.35]">
            Power your Tirupati home or business with{' '}
            <span className="inline-flex items-center gap-2 px-4 py-1 mx-1 rounded-full bg-medha-ink text-white text-xl sm:text-3xl font-bold align-middle shadow-sm">
              <span className="w-3 h-3 rounded-full bg-medha-amber" />
              solar
            </span>{' '}
            energy engineered for{' '}
            <span className="text-medha-ink font-bold">cleaner roofs &amp; lower bills.</span>
          </p>

          {/* Larger Continuous-Scroll Trusted Brands Strip */}
          <div className="mt-12 pt-10 border-t border-slate-200/80">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">
              Equipment Options From Recognized Solar Brands
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden py-4">
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex w-max items-center animate-marquee hover:[animation-play-state:paused]">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
              >
                {COMPANY_INFO.brands.map((brand) => (
                  <div
                    key={`${dupIndex}-${brand.name}`}
                    title={brand.name}
                    className="group relative isolate shrink-0 w-[160px] sm:w-[190px] h-16 sm:h-20 bg-white flex items-center justify-center transition-transform duration-300 hover:scale-105"
                  >
                    {brand.logo ? (
                      <>
                        <img
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="max-h-full max-w-full object-contain transition-all duration-300 lg:grayscale lg:brightness-75 lg:contrast-125 lg:group-hover:grayscale-0 lg:group-hover:brightness-100 lg:group-hover:contrast-100"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[#F47721] mix-blend-screen opacity-0 lg:opacity-100 lg:group-hover:opacity-0 transition-opacity duration-300"
                        />
                      </>
                    ) : (
                      <span className="text-base sm:text-lg font-extrabold text-medha-ink lg:text-medha-orange lg:group-hover:text-medha-ink tracking-tight transition-colors duration-300">
                        {brand.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="section-container max-w-4xl text-center">
          <p className="text-[11px] text-slate-400 mt-5">
            *Brand names reflect equipment options referenced in company literature; trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </section>
  );
}
