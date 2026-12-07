import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Home, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const STATS = [
  {
    icon: Calendar,
    target: 10,
    unit: '',
    suffix: '+',
    title: 'Years of Experience',
    desc: 'Over 10 years of trusted solar engineering, consultation, and execution.',
    iconBg: 'bg-medha-orange/10 border-medha-orange/20 text-medha-orange',
    accentText: 'text-medha-orange',
    dashBg: 'bg-medha-orange',
  },
  {
    icon: Home,
    target: 100,
    unit: '',
    suffix: '+',
    title: 'House Installations',
    desc: 'Over 100 residential rooftop solar installations powering independent houses.',
    iconBg: 'bg-medha-blue/10 border-medha-blue/20 text-medha-blue',
    accentText: 'text-medha-blue',
    dashBg: 'bg-medha-blue',
  },
  {
    icon: Building2,
    target: 10,
    unit: '',
    suffix: '+',
    title: 'Commercial Installations',
    desc: 'Commercial installations including banks, educational institutions, and MW plants.',
    iconBg: 'bg-medha-orange/10 border-medha-orange/20 text-medha-orange',
    accentText: 'text-medha-orange',
    dashBg: 'bg-medha-orange',
  },
];

const TARGETS_KEY = STATS.map((s) => s.target).join(',');

/**
 * About / Capabilities in Numbers Section
 * Counts up smoothly from 0 when scrolled into view using verified Medha Enterprises details.
 */
export default function AmbitionsAndBenefits() {
  const sectionRef = useRef(null);
  const completedTargetsRef = useRef('');
  const [counts, setCounts] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    const targets = STATS.map((s) => s.target);
    if (!el) return;
    if (completedTargetsRef.current === TARGETS_KEY) {
      setCounts(targets);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      completedTargetsRef.current = TARGETS_KEY;
      setCounts(targets);
      return;
    }

    setCounts(STATS.map(() => 0));

    let rafId;
    let isAnimating = false;
    const startAnimation = () => {
      if (isAnimating) return;
      isAnimating = true;
      const startTime = performance.now();
      const duration = 1150;

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(targets.map((target) => Math.round(target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          completedTargetsRef.current = TARGETS_KEY;
          setCounts(targets);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [TARGETS_KEY]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-8 sm:py-12 md:py-20 bg-medha-light border-b border-medha-border relative"
    >
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-300 whitespace-nowrap">
          About • Medha
        </span>
      </div>

      <div className="section-container max-w-5xl">
        {/* Centered Section Title */}
        <div className="text-center mb-5 sm:mb-8 md:mb-12">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-medha-navy tracking-tight">
            Medha Enterprises in Numbers
          </h2>
          <p className="hidden md:block text-xs sm:text-sm text-medha-muted mt-2">
            Headquartered in Postal Colony, Tirupati — {COMPANY_INFO.tagline}
          </p>
        </div>

        {/* 3 Clean Centered Stat Cards (Compact 3-column row on mobile, full cards on desktop) */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
          {STATS.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white rounded-xl md:rounded-2xl border border-medha-border hover:border-medha-orange/40 shadow-subtle hover:shadow-premium transition-all duration-300 px-2.5 py-4 sm:p-5 md:p-8 flex flex-col items-center text-center hover:-translate-y-0.5"
              >
                {/* Soft Medha Tinted Icon Badge */}
                <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl border flex items-center justify-center mb-2.5 md:mb-5 ${stat.iconBg}`}>
                  <IconComp className="w-4 h-4 md:w-5 md:h-5" />
                </div>

                {/* Large Numeral Counting Up From 0 + Medha Accent Symbol */}
                <div className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-medha-navy tracking-tight leading-none tabular-nums">
                  {counts[idx]}
                  {stat.unit}
                  <span className={`font-bold ml-0.5 ${stat.accentText}`}>{stat.suffix}</span>
                </div>

                {/* Card Label */}
                <h3 className="text-[11px] sm:text-xs md:text-base font-bold text-medha-navy mt-1.5 md:mt-3 leading-tight">
                  {stat.title}
                </h3>

                {/* Short Centered Medha Divider Dash (Desktop only) */}
                <span className={`hidden md:block w-8 h-0.5 rounded-full my-3 ${stat.dashBg}`} aria-hidden="true" />

                {/* Concise Description (Desktop only) */}
                <p className="hidden md:block text-xs sm:text-sm text-medha-muted leading-relaxed max-w-[240px]">
                  {stat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
