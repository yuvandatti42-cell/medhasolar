import React, { useEffect, useState } from 'react';
import { COMPANY_INFO } from '../data/companyInfo';

/**
 * Full-screen brand splash / loading overlay shown briefly on initial page load.
 * Matches the bright sunlit sky & clouds Hero aesthetic with Medha Enterprises' logo and palette.
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(12);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      setProgress(100);
      const fadeTimer = setTimeout(() => setFadingOut(true), 150);
      const doneTimer = setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        onComplete?.();
      }, 350);
      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(doneTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    const startTime = performance.now();
    const duration = 1350;
    let rafId;

    const animateProgress = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(12 + eased * 88));

      if (ratio < 1) {
        rafId = requestAnimationFrame(animateProgress);
      }
    };

    rafId = requestAnimationFrame(animateProgress);

    const fadeTimer = setTimeout(() => setFadingOut(true), 1450);
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, 1950);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Medha Enterprises"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-white overflow-hidden transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Bright Sky & Soft Clouds Background matching Hero */}
      <img
        src="/images/hero/hero-bright-clouds.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/75 backdrop-blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.25) 60%, rgba(255,255,255,0.45) 100%)',
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Subtle Ambient Aura Behind Emblem */}
        <div className="relative flex items-center justify-center mb-7">
          <div className="absolute w-48 h-48 rounded-full bg-medha-orange/15 blur-2xl pointer-events-none" />
          <div className="absolute w-40 h-40 rounded-full bg-medha-blue/15 blur-xl pointer-events-none" />

          {/* Circular White Medha Logo Emblem */}
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white border border-slate-100 shadow-[0_14px_45px_rgba(11,29,53,0.12),0_0_60px_rgba(244,119,33,0.15)] flex items-center justify-center p-4 animate-fadeInUp">
            <img
              src="/images/branding/logo.jpeg"
              alt="Medha Enterprises Logo"
              className="w-full h-full object-contain rounded-full"
              onError={(e) => {
                e.currentTarget.src = '/images/branding/medha-logo.svg';
              }}
            />
          </div>
        </div>

        {/* Brand Name & Tagline */}
        <div className="text-center space-y-1 mb-5">
          <p className="text-base sm:text-lg font-extrabold text-medha-navy tracking-wide">
            {COMPANY_INFO.name}
          </p>
          <p className="text-sm sm:text-base font-bold text-medha-orange tracking-wide">
            {COMPANY_INFO.tagline}.
          </p>
        </div>

        {/* Gradient Progress Bar */}
        <div className="w-44 sm:w-52 h-1.5 rounded-full bg-slate-200/90 overflow-hidden mb-3.5 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-medha-blue via-medha-amber to-medha-orange transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* 3 Pulsing Brand Dots */}
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-medha-blue animate-pulse" />
          <span
            className="w-1.5 h-1.5 rounded-full bg-medha-amber animate-pulse"
            style={{ animationDelay: '180ms' }}
          />
          <span
            className="w-2 h-2 rounded-full bg-medha-orange animate-pulse"
            style={{ animationDelay: '360ms' }}
          />
        </div>
      </div>
    </div>
  );
}
