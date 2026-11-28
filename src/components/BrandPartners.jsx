import React from 'react';

/**
 * Trusted Solar Brands Section
 * Displays the verified brands mentioned in the client brochure:
 * WAAREE, RenewSys, Adani Solar, Tata Power Solar, PIXON, Reliance New Energy.
 * Strict constraint: Transparent representation as equipment brands without claiming unverified exclusive partnerships.
 */
export default function BrandPartners() {
  const brands = [
    {
      name: 'WAAREE',
      category: 'Solar Modules',
      color: 'text-emerald-700',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      tagline: 'One with the Sun',
    },
    {
      name: 'Tata Power Solar',
      category: 'Rooftop & Power Systems',
      color: 'text-blue-800',
      badgeBg: 'bg-blue-50 text-blue-800 border-blue-200',
      tagline: 'Pioneering Clean Energy',
    },
    {
      name: 'Adani Solar',
      category: 'Tier-1 Photovoltaics',
      color: 'text-cyan-800',
      badgeBg: 'bg-cyan-50 text-cyan-800 border-cyan-200',
      tagline: 'High Efficiency Cells',
    },
    {
      name: 'RenewSys',
      category: 'Solar PV Modules',
      color: 'text-teal-700',
      badgeBg: 'bg-teal-50 text-teal-800 border-teal-200',
      tagline: 'Quality Encapsulants & PV',
    },
    {
      name: 'PIXON',
      category: 'Solar Modules & EPC',
      color: 'text-amber-800',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
      tagline: 'Empowering Solar Growth',
    },
    {
      name: 'Reliance New Energy',
      category: 'Green Energy Solutions',
      color: 'text-indigo-800',
      badgeBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      tagline: 'Next-Gen Renewable Power',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-medha-border/60 relative overflow-hidden">
      <div className="section-container">
        {/* Section Header with Pill Badge */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-medha-orange bg-medha-orange/10 border border-medha-orange/20 mb-3">
            EQUIPMENT & TECHNOLOGY PARTNERS
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-medha-navy tracking-tight">
            Engineered with India's Leading Solar Brands
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-medha-muted">
            We source and install high-efficiency, certified solar modules and inverters from industry-recognized manufacturers.
          </p>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="group bg-medha-light/70 hover:bg-white p-4 sm:p-5 rounded-2xl border border-medha-border hover:border-medha-orange/40 shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col justify-between items-center text-center hover:-translate-y-1"
            >
              {/* Brand Emblem Mark */}
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-medha-border/60 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <span className="text-xs font-black text-medha-navy">
                  {brand.name.substring(0, 2).toUpperCase()}
                </span>
              </div>

              {/* Brand Name */}
              <div className="w-full">
                <h3 className={`text-sm sm:text-base font-extrabold tracking-tight ${brand.color}`}>
                  {brand.name}
                </h3>
                <span className="inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-medha-muted border border-medha-border">
                  {brand.category}
                </span>
              </div>

              {/* Tagline / Sub-note */}
              <p className="text-[10px] text-slate-400 mt-2 font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                {brand.tagline}
              </p>
            </div>
          ))}
        </div>

        {/* Association Clarification Note */}
        <p className="text-center text-[11px] text-slate-400 mt-6 italic">
          *Brand trademarks and logos belong to their respective manufacturers. Equipment choices are customized based on system sizing, customer preference, and site feasibility.
        </p>
      </div>
    </section>
  );
}
