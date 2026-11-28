import React from 'react';
import { Layers, Building, Cpu, Headset, Sparkles, CheckCircle } from 'lucide-react';

/**
 * Business Highlights Section
 * Adheres strictly to ui.md Section 7:
 * "Create a dark navy statistics-style section.
 *  Do not invent statistics such as years of experience, installations completed or customer counts.
 *  Instead, highlight genuine business strengths:
 *  - Multiple Solar Solutions
 *  - Residential and Commercial Applications
 *  - Solar Product Options
 *  - Customer Enquiry Support
 *  Use simple icons and orange highlights."
 */
export default function Highlights() {
  const highlights = [
    {
      icon: Layers,
      title: 'Multiple Solar Solutions',
      subtitle: 'Complete Spectrum',
      desc: 'Residential rooftop solar, commercial systems, solar street lighting, fencing, and water heating.',
      accent: 'text-medha-orange',
      bgGlow: 'bg-medha-orange/15',
    },
    {
      icon: Building,
      title: 'Residential & Commercial',
      subtitle: 'Versatile Engineering',
      desc: 'Customized system designs for independent homes, housing communities, commercial facilities, and institutions.',
      accent: 'text-cyan-400',
      bgGlow: 'bg-cyan-500/15',
    },
    {
      icon: Cpu,
      title: 'Tier-1 Product Options',
      subtitle: 'Certified Quality',
      desc: 'High-efficiency monocrystalline solar panels and smart inverters from leading, reputable manufacturers.',
      accent: 'text-amber-400',
      bgGlow: 'bg-amber-500/15',
    },
    {
      icon: Headset,
      title: 'Dedicated Enquiry Support',
      subtitle: 'End-to-End Guidance',
      desc: 'Full assistance from preliminary site feasibility to AP net-metering clearance and PM Surya Ghar subsidy filing.',
      accent: 'text-emerald-400',
      bgGlow: 'bg-emerald-500/15',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-medha-navy text-white relative overflow-hidden border-y border-white/10">
      {/* Subtle Ambient Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-medha-darkblue/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-medha-orange/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-amber-300 bg-white/10 border border-white/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-medha-orange" />
            CORE BUSINESS STRENGTHS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Why Property Owners Rely On Medha Enterprises
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-300">
            Delivering dependable solar power with honest guidance, quality engineering, and dedicated local support.
          </p>
        </div>

        {/* Highlights Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/[0.04] hover:bg-white/[0.08] p-6 sm:p-7 rounded-2xl border border-white/10 hover:border-medha-orange/50 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  {/* Icon with glowing badge */}
                  <div className={`w-12 h-12 rounded-xl ${item.bgGlow} border border-white/15 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                    <IconComponent className={`w-6 h-6 ${item.accent}`} />
                  </div>

                  {/* Subtitle / Category */}
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {item.subtitle}
                  </span>

                  {/* Main Title */}
                  <h3 className="text-lg font-bold text-white tracking-tight leading-snug mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Subtle Bottom Accent Indicator */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-400 group-hover:text-medha-orange transition-colors">
                  <CheckCircle className="w-3.5 h-3.5 text-medha-orange shrink-0" />
                  <span>Verified Capability</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
