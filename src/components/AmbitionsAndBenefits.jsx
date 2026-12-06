import React, { useEffect, useRef, useState } from 'react';
import { Layers, Award, IndianRupee } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const STATS = [
  {
    icon: Layers,
    target: COMPANY_INFO.services.length,
    unit: '',
    suffix: '+',
    title: 'Solar Solutions',
    desc: 'Residential rooftop, commercial systems, street lighting, solar fencing, and solar water systems.',
    iconBg: 'bg-medha-orange/10 border-medha-orange/20 text-medha-orange',
    accentText: 'text-medha-orange',
    dashBg: 'bg-medha-orange',
  },
  {
    icon: Award,
    target: COMPANY_INFO.brands.length,
    unit: '',
    suffix: '+',
    title: 'Recognized Solar Brands',
    desc: 'Equipment options from WAAREE, Tata Power Solar, Adani Solar, RenewSys, PIXON, and Reliance.',
    iconBg: 'bg-medha-blue/10 border-medha-blue/20 text-medha-blue',
    accentText: 'text-medha-blue',
    dashBg: 'bg-medha-blue',
  },
  {
    icon: IndianRupee,
    target: 78,
    unit: 'K',
    suffix: '*',
    title: 'PM Surya Ghar Support',
    desc: 'Guidance for up to ₹78,000* residential central subsidy, subject to official government rules.',
    iconBg: 'bg-medha-orange/10 border-medha-orange/20 text-medha-orange',
    accentText: 'text-medha-orange',
    dashBg: 'bg-medha-orange',
  },
];

/**
 * About / Capabilities in Numbers Section
 * Counts up smoothly from 0 when scrolled into view using verified Medha Enterprises details.
 */
export default function AmbitionsAndBenefits() {
  const sectionRef = useRef(null);
  const hasStartedRef = useRef(false);
  const [counts, setCounts] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasStartedRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      hasStartedRef.current = true;
      setCounts(STATS.map((s) => s.target));
      return;
    }

    let rafId;
    const startAnimation = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;
      const startTime = performance.now();
      const duration = 1150;

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(STATS.map((s) => Math.round(s.target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCounts(STATS.map((s) => s.target));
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
  }, []);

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
