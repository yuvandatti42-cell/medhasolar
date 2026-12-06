import React, { useState, useEffect } from 'react';
import { ArrowRight, ExternalLink, Calculator, Info, Sun } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

/**
 * Transparent Solar Savings Calculator
 * All figures are clearly labeled as indicative estimates based on transparent assumptions.
 */
export default function PotentialCalculatorSection({ initialBill, onApplyEstimateToEnquiry }) {
  const [monthlyBillInput, setMonthlyBillInput] = useState(initialBill ? String(initialBill) : '4500');
  const [propertyType, setPropertyType] = useState('residential');

  useEffect(() => {
    if (initialBill && initialBill >= 500) {
      setMonthlyBillInput(String(initialBill));
    }
  }, [initialBill]);

  const parsedBill = Number(monthlyBillInput);
  const isValidBill = !Number.isNaN(parsedBill) && parsedBill >= 500 && parsedBill <= 500000;

  // Transparent calculation assumptions:
  const assumedTariff = 7.5;
  const unitsPerKwMonth = 120;

  const estimatedMonthlyUnits = isValidBill ? Math.round(parsedBill / assumedTariff) : 0;
  const rawKw = isValidBill ? Math.max(1, Math.round((estimatedMonthlyUnits / unitsPerKwMonth) * 2) / 2) : 0;
  const suggestedKw = propertyType === 'residential' ? Math.min(rawKw, 10) : rawKw;

  const estimatedMonthlySavings = isValidBill ? Math.round(parsedBill * 0.75) : 0;
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;

  const getIndicativeSubsidyNote = () => {
    if (propertyType !== 'residential') {
      return 'Commercial systems are not covered under residential PM Surya Ghar subsidy.';
    }
    if (!isValidBill) return 'Enter a valid monthly bill (₹500+) to check indicative slab.';
    if (suggestedKw <= 1) return 'Indicative residential bracket: ~₹30,000* (subject to official rules)';
    if (suggestedKw <= 2) return 'Indicative residential bracket: ~₹60,000* (subject to official rules)';
    return 'Indicative residential bracket: up to ₹78,000* for 3 kW+ (subject to official rules)';
  };

  const handleRequestQuote = () => {
    if (onApplyEstimateToEnquiry && isValidBill) {
      onApplyEstimateToEnquiry({
        service: propertyType === 'residential' ? 'Residential Solar Systems' : 'Commercial Solar Systems',
        note: `Estimated monthly electricity bill: ₹${parsedBill.toLocaleString('en-IN')}/month (Suggested ~${suggestedKw} kW ${propertyType} system).`,
      });
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const presetBills = [2000, 4500, 7500, 12000];

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-white border-b border-slate-100 relative">
      <div id="scheme" className="sr-only" aria-hidden="true" />
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-300 whitespace-nowrap">
          Savings • Estimator
        </span>
      </div>

      <div className="section-container max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Heading, Transparent Assumptions & Action Buttons */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-medha-orange/10 border border-medha-orange/20 text-[11px] font-bold uppercase tracking-wider text-medha-orange mb-3">
                <Calculator className="w-3.5 h-3.5" />
                Solar Savings Estimator
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-medha-ink tracking-[-0.03em] leading-[1.12]">
                Discover your roof&apos;s <br className="hidden sm:inline" />
                full potential
              </h2>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Enter your average monthly electricity bill to view an indicative system size and estimated potential savings for your property.
              </p>
            </div>

            {/* Transparent Assumptions */}
            <div className="rounded-2xl bg-medha-light/70 border border-slate-200/80 p-4 text-xs text-slate-600 leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-medha-blue shrink-0 mt-0.5" />
              <p>
                <strong className="text-medha-ink">Calculation Assumptions:</strong> Estimates assume ~₹{assumedTariff}/unit average tariff, ~{unitsPerKwMonth} units/kW/month generation, and ~75% bill offset. Actual savings are not guaranteed and depend on DISCOM tariff slabs, shading, sanctioned load, and site conditions.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRequestQuote}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-medha-ink hover:bg-medha-orange text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Request Site Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_INFO.scheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-medha-ink border border-slate-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-medha-blue" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Calculator Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-medha-light/80 border border-slate-200 p-6 sm:p-8 space-y-5 shadow-subtle">
              {/* Property Type Toggle */}
              <div className="flex items-center justify-between gap-2 bg-white p-1 rounded-full border border-slate-200">
                <button
                  type="button"
                  onClick={() => setPropertyType('residential')}
                  className={`flex-1 py-2 px-4 rounded-full text-xs font-semibold transition-all ${propertyType === 'residential'
                      ? 'bg-medha-ink text-white shadow-sm'
                      : 'text-slate-600 hover:text-medha-ink'
                    }`}
                >
                  Residential (PM Surya Ghar)
                </button>
                <button
                  type="button"
                  onClick={() => setPropertyType('commercial')}
                  className={`flex-1 py-2 px-4 rounded-full text-xs font-semibold transition-all ${propertyType === 'commercial'
                      ? 'bg-medha-ink text-white shadow-sm'
                      : 'text-slate-600 hover:text-medha-ink'
                    }`}
                >
                  Commercial Property
                </button>
              </div>

              {/* Monthly Bill Input */}
              <div>
                <label
                  htmlFor="monthly-bill-input"
                  className="block text-xs font-bold uppercase tracking-wider text-medha-ink mb-2"
                >
                  Average Monthly Electricity Bill (INR)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                    ₹
                  </span>
                  <input
                    id="monthly-bill-input"
                    type="number"
                    min="500"
                    max="500000"
                    step="100"
                    value={monthlyBillInput}
                    onChange={(e) => setMonthlyBillInput(e.target.value)}
                    placeholder="e.g. 4500"
                    className="w-full pl-9 pr-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-medha-ink focus:outline-none focus:ring-2 focus:ring-medha-orange focus:border-medha-orange"
                  />
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {presetBills.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMonthlyBillInput(String(preset))}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors ${Number(monthlyBillInput) === preset
                          ? 'bg-medha-orange text-white border-medha-orange'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-medha-orange/50'
                        }`}
                    >
                      ₹{preset.toLocaleString('en-IN')}/mo
                    </button>
                  ))}
                </div>

                {!isValidBill && monthlyBillInput !== '' && (
                  <p className="text-xs text-red-600 mt-2 font-medium">
                    Please enter a valid monthly bill between ₹500 and ₹5,00,000.
                  </p>
                )}
              </div>

              {/* Estimated Outputs */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                    Est. Capacity
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold text-medha-ink block mt-0.5">
                    {isValidBill ? `${suggestedKw} kW` : '—'}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                    Est. Monthly
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold text-medha-orange block mt-0.5">
                    {isValidBill ? `₹${estimatedMonthlySavings.toLocaleString('en-IN')}` : '—'}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                    Est. Annual
                  </span>
                  <span className="text-lg sm:text-xl font-extrabold text-medha-blue block mt-0.5">
                    {isValidBill ? `₹${estimatedAnnualSavings.toLocaleString('en-IN')}` : '—'}
                  </span>
                </div>
              </div>

              {/* Indicative Subsidy Bracket */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                <Sun className="w-4 h-4 text-medha-orange shrink-0 mt-0.5" />
                <span>{getIndicativeSubsidyNote()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
