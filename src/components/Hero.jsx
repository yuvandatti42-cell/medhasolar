import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Award, Sparkles, ChevronDown } from 'lucide-react';
import Button from './common/Button';
import { COMPANY_INFO } from '../data/companyInfo';

export default function Hero() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Solar Rooftop Image with Dark Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero/hero-bg.jpg"
          alt="Solar Rooftop Installation in Sunlight"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow transition-transform duration-1000"
          loading="eager"
        />
        {/* Multilayer Dark Navy Overlay to ensure crisp contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-medha-navy/95 via-medha-navy/85 to-medha-navy/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-medha-navy via-transparent to-medha-navy/40" />
      </div>

      {/* Decorative Subtle Glowing Orbs */}
      <div className="absolute top-1/4 left-1/10 w-80 h-80 bg-medha-orange/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-medha-blue/20 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="section-container relative z-10 w-full pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Narrative & Primary CTAs */}
          <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8 animate-fadeIn">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-medha-orange animate-ping" />
              <span className="text-amber-300 font-semibold">{COMPANY_INFO.location.city}, AP</span>
              <span className="text-white/40">•</span>
              <span className="tracking-wide">{COMPANY_INFO.tagline}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.12]">
              Power Your Future with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-medha-orange via-amber-400 to-medha-orange">
                Clean Solar Energy
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-200/90 max-w-2xl font-normal leading-relaxed">
              Discover reliable and affordable solar solutions with <strong className="text-white font-semibold">Medha Enterprises</strong>. Make the switch to clean energy and build a brighter tomorrow for your home or business.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="text-base shadow-xl hover:shadow-2xl hover:scale-[1.02]"
              >
                Get a Free Quote
              </Button>

              <Button
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                variant="outline"
                size="lg"
                className="text-base backdrop-blur-sm hover:bg-white/15"
              >
                Explore Our Services
              </Button>
            </div>

            {/* Authentic Feature Badges (No fabricated stats) */}
            <div className="pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-xl text-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-medha-orange/20 border border-medha-orange/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-medha-orange" />
                </div>
                <div className="text-xs">
                  <span className="block font-bold text-white">Tier-1</span>
                  <span className="text-slate-300 text-[11px]">Quality Panels</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-medha-blue/20 border border-medha-blue/30 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-cyan-300" />
                </div>
                <div className="text-xs">
                  <span className="block font-bold text-white">AP Net-Meter</span>
                  <span className="text-slate-300 text-[11px]">Assistance</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-amber-300" />
                </div>
                <div className="text-xs">
                  <span className="block font-bold text-white">End-to-End</span>
                  <span className="text-slate-300 text-[11px]">Solar Service</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating PM Surya Ghar Highlight Card (Inspired by Reference Screenshots) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fadeIn">
            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-floating text-white relative overflow-hidden group hover:border-medha-orange/50 transition-all duration-300">
              {/* Highlight Ribbon */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-medha-orange/20 border border-medha-orange/40 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Government Scheme</span>
              </div>

              {/* Card Title & Value */}
              <h3 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
                PM Surya Ghar:
                <span className="block text-amber-400 font-bold">Muft Bijli Yojana</span>
              </h3>

              {/* Subsidy Highlight */}
              <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-medha-orange/20 to-amber-500/20 border border-medha-orange/30">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-200 block">
                  Eligible Subsidy Benefit
                </span>
                <span className="text-3xl sm:text-4xl font-black text-white block mt-1">
                  Up to ₹78,000<span className="text-medha-orange text-2xl font-bold">*</span>
                </span>
                <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                  Slash monthly household power costs by generating clean solar electricity right on your roof.
                </p>
              </div>

              {/* Value List */}
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Substantial monthly electricity bill reduction</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Subsidies deposited directly into your bank account</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Professional documentation and net-meter filing</span>
                </li>
              </ul>

              {/* Action */}
              <div className="space-y-3">
                <Button
                  href="#scheme"
                  onClick={(e) => scrollToSection(e, 'scheme')}
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="w-full text-center shadow-lg"
                >
                  Explore Scheme & Eligibility
                </Button>

                <p className="text-[10px] text-slate-300 text-center leading-normal">
                  *Subsidy amounts and eligibility depend on central government rules and technical feasibility.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="hidden lg:flex justify-center mt-12">
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
            aria-label="Scroll to About Section"
            className="flex flex-col items-center text-slate-400 hover:text-medha-orange transition-colors group"
          >
            <span className="text-[11px] uppercase tracking-widest font-semibold mb-1 group-hover:translate-y-0.5 transition-transform">
              Explore More
            </span>
            <ChevronDown className="w-5 h-5 animate-bounce text-medha-orange" />
          </a>
        </div>
      </div>
    </section>
  );
}

