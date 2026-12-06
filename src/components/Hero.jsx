import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Award,
  Leaf,
  Sun,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const MODI_IMAGE_CANDIDATES = [
  '/images/scheme/modi.png',
  '/images/scheme/pm-modi.jpg',
  '/images/scheme/pm-modi.jpeg',
  '/images/scheme/pm-modi.png',
  '/images/scheme/pm-modi.webp',
  '/images/hero/pm-modi.jpg',
];

const HERO_SLIDES = [
  {
    id: 'rooftop',
    badge: `${COMPANY_INFO.location.city}, AP • ${COMPANY_INFO.tagline}`,
    titleStart: 'Reliable Rooftop ',
    titleHighlight: 'Solar',
    titleEnd: ' Energy Solutions.',
    description:
      'Discover dependable residential, commercial, and outdoor solar installations with Medha Enterprises in Tirupati — engineered to lower monthly electricity bills.',
    primaryLabel: 'Explore Services',
    primaryTarget: 'services',
    secondaryLabel: 'Book a Site Survey',
    secondaryTarget: 'contact',
    src: '/images/hero/solar-rooftop-hero.jpg',
    alt: 'Residential rooftop solar PV panels',
    label: 'Residential Rooftop Solar',
    objectPosition: 'object-center',
  },
  {
    id: 'pm-surya-ghar',
    badge: 'GOVERNMENT SUBSIDY ASSISTANCE',
    titleStart: 'Empower Your Home with PM Surya ',
    titleHighlight: 'Ghar',
    titleEnd: ' Yojana.',
    description:
      'Explore up to ₹78,000* in central government subsidy support for residential rooftop solar (Muft Bijli Yojana) with guidance from Medha Enterprises.',
    primaryLabel: 'Calculate Subsidy',
    primaryTarget: 'calculator',
    secondaryLabel: 'Official Portal',
    secondaryHref: COMPANY_INFO.scheme.officialUrl,
    isModiSlide: true,
    alt: "PM Surya Ghar: Muft Bijli Yojana — Hon'ble Prime Minister Narendra Modi",
    label: 'PM Surya Ghar: Muft Bijli Yojana',
    objectPosition: 'object-top',
  },
  {
    id: 'commercial',
    badge: 'COMMERCIAL & INSTITUTIONAL SOLAR',
    titleStart: 'Scalable Business ',
    titleHighlight: 'Solar',
    titleEnd: ' Power Systems.',
    description:
      'High-performance commercial rooftop solar setups tailored for offices, shops, clinics, and business establishments across Tirupati.',
    primaryLabel: 'View Commercial Solar',
    primaryTarget: 'services',
    secondaryLabel: 'Request Quote',
    secondaryTarget: 'contact',
    src: '/images/hero/solar-commercial-rooftop.jpg',
    alt: 'Commercial building rooftop solar array',
    label: 'Commercial Solar Systems',
    objectPosition: 'object-center',
  },
  {
    id: 'outdoor',
    badge: 'OUTDOOR & UTILITY SOLAR',
    titleStart: 'Smart Solar Lighting, ',
    titleHighlight: 'Fencing',
    titleEnd: ' & Water Systems.',
    description:
      'Durable off-grid solar street lights, agricultural & plot solar fencing, and solar water systems built for daily reliability.',
    primaryLabel: 'Explore All Services',
    primaryTarget: 'services',
    secondaryLabel: 'Contact Our Team',
    secondaryTarget: 'contact',
    src: '/images/services/solar-applications.jpg',
    alt: 'Solar rooftop and outdoor street lighting solutions',
    label: 'Outdoor & Street Lighting',
    objectPosition: 'object-center',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [modiImgIdx, setModiImgIdx] = useState(0);
  const [modiImgFailed, setModiImgFailed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isSliderPaused) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isSliderPaused]);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleModiError = () => {
    if (modiImgIdx < MODI_IMAGE_CANDIDATES.length - 1) {
      setModiImgIdx((prev) => prev + 1);
    } else {
      setModiImgFailed(true);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 84;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const current = HERO_SLIDES[activeSlide];

  return (
    <section id="home" className="relative bg-white overflow-hidden">
      {/* Main Full-Bleed Bright Sky & Clouds Hero Container (Flows behind floating glass navbar) */}
      <div className="relative min-h-[620px] lg:min-h-[690px] flex items-center">
        {/* Bright Daytime Sky & Sunlit Clouds Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero/hero-bright-clouds.jpg"
            alt="Bright sunlit sky and soft clouds background for Medha Enterprises"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/60 to-white/10" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-white/60" />
        </div>

        {/* Left Vertical Rail Label */}
        <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 z-10 items-center">
          <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-medha-navy/40 whitespace-nowrap">
            Tirupati • Solar
          </span>
        </div>

        {/* 2-Column Hero Context + Image Slider On Top */}
        <div className="section-container max-w-6xl relative z-10 w-full pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* LEFT COLUMN: Synced Context (Pill Badge, Headline, Description, 2 CTAs & 3-Item Capability Bar) */}
            <div className="lg:col-span-6 space-y-6">
              <div key={current.id} className="space-y-6 animate-fadeInUp">
                {/* Top Pill Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-emerald-200/90 text-medha-navy text-[11px] font-bold uppercase tracking-wider shadow-xs">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{current.badge}</span>
                </div>

                {/* Bold Tight-Tracked Headline with Orange Highlight */}
                <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-medha-navy tracking-[-0.03em] leading-[1.08]">
                  {current.titleStart}
                  <span className="text-medha-orange">{current.titleHighlight}</span>
                  {current.titleEnd}
                </h1>

                {/* Supporting Copy */}
                <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
                  {current.description}
                </p>

                {/* Two Pill CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection(current.primaryTarget)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-medha-orange hover:bg-medha-orange-hover text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
                  >
                    <span>{current.primaryLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {current.secondaryHref ? (
                    <a
                      href={current.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-medha-navy border border-slate-300/80 text-xs sm:text-sm font-semibold shadow-sm transition-all active:scale-95"
                    >
                      {current.secondaryLabel}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection(current.secondaryTarget)}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-medha-navy border border-slate-300/80 text-xs sm:text-sm font-semibold shadow-sm transition-all active:scale-95"
                    >
                      {current.secondaryLabel}
                    </button>
                  )}
                </div>
              </div>

              {/* Bottom 3-Item Capability Bar (Matching Uploaded Screenshot) */}
              <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-subtle px-4 py-3.5 grid grid-cols-3 gap-3 max-w-lg">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-medha-navy block">Tier-1 Solar</span>
                    <span className="text-slate-500">Panel Options</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4 text-medha-orange" />
                  </div>
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-medha-navy block">PM Surya Ghar</span>
                    <span className="text-slate-500">Up to ₹78,000*</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200/70 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-medha-blue" />
                  </div>
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-medha-navy block">AP Net-Meter</span>
                    <span className="text-slate-500">Guidance</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Rounded Image Slider Card with Prev/Next Arrows & Bottom Dots */}
            <div className="lg:col-span-6">
              <div
                className="relative rounded-3xl overflow-hidden border-4 border-white shadow-floating bg-gradient-to-b from-slate-100 to-slate-200 aspect-[4/3] sm:aspect-[16/12] max-h-[430px] w-full group"
                onMouseEnter={() => setIsSliderPaused(true)}
                onMouseLeave={() => setIsSliderPaused(false)}
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isVisible = idx === activeSlide;

                  if (slide.isModiSlide) {
                    return (
                      <div
                        key={slide.id}
                        className={`absolute inset-0 w-full h-full bg-gradient-to-b from-[#E5E7EB] via-[#F3F4F6] to-[#FEF3C7]/50 transition-opacity duration-700 ${
                          isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        {!modiImgFailed ? (
                          <img
                            src={MODI_IMAGE_CANDIDATES[modiImgIdx]}
                            alt={slide.alt}
                            className="w-full h-full object-contain object-bottom pt-6 px-4"
                            onError={handleModiError}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#FFF7ED] via-white to-[#EFF6FF] flex flex-col items-center justify-center p-8 text-center">
                            <div className="w-16 h-16 rounded-full bg-medha-orange/15 border border-medha-orange/30 flex items-center justify-center mb-3">
                              <Sun className="w-8 h-8 text-medha-orange" />
                            </div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-medha-orange">
                              PM Surya Ghar: Muft Bijli Yojana
                            </span>
                            <h3 className="text-xl font-extrabold text-medha-navy mt-1">
                              Up to ₹78,000* Central Subsidy
                            </h3>
                            <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
                              Place Modi ji&apos;s portrait at{' '}
                              <code className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-medha-navy font-semibold">
                                public/images/scheme/pm-modi.jpg
                              </code>{' '}
                              to display it in this slide.
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <img
                      key={slide.id}
                      src={slide.src}
                      alt={slide.alt}
                      className={`absolute inset-0 w-full h-full object-cover ${slide.objectPosition} transition-opacity duration-700 ${
                        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  );
                })}

                {/* Subtle Bottom Gradient for Dot Contrast */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                {/* Top-Left Slide Label */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-medha-ink/70 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white">
                  {current.label}
                </div>

                {/* Left Arrow Button */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-medha-ink shadow-md flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Right Arrow Button */}
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-medha-ink shadow-md flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Bottom Centered Pill Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/60 backdrop-blur-md">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.label}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-5 bg-white'
                          : 'w-2 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bright Full-Width Mission Ticker Banner Directly Under Hero */}
      <div className="bg-gradient-to-r from-[#FFB800] via-[#FF9914] to-[#F47721] text-medha-ink border-y border-amber-500/40 py-3.5 overflow-hidden">
        <div className="section-container flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-center">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em]">
            OUR MISSION IS TO POWER CLEAN ROOFTOPS ACROSS TIRUPATI —
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-medha-ink text-white text-[11px] sm:text-xs font-extrabold tracking-wide uppercase">
            <Sun className="w-3.5 h-3.5 text-medha-amber" />
            MEDHA ENTERPRISES
          </span>
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em]">
            • {COMPANY_INFO.tagline.toUpperCase()}
          </span>
        </div>
      </div>
    </section>
  );
}
