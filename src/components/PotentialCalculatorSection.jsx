import React, { useState, useEffect } from 'react';
import { ArrowRight, ExternalLink, Calculator, Info, Sun, Home, Building2, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

const RESIDENTIAL_PRESETS = [1500, 3000, 4500, 8000];
const COMMERCIAL_PRESETS = [15000, 35000, 75000, 150000];

/**
 * Simple, Intuitive Solar Savings Calculator
 * Translates monthly electricity bill into clear kW size, roof space, before/after bill view, and savings.
 */
export default function PotentialCalculatorSection({ initialBill, onApplyEstimateToEnquiry }) {
  const [monthlyBillInput, setMonthlyBillInput] = useState(initialBill ? String(initialBill) : '4500');
  const [propertyType, setPropertyType] = useState('residential');

  useEffect(() => {
    if (initialBill && initialBill >= 500) {
      setMonthlyBillInput(String(initialBill));
      if (initialBill >= 15000) {
        setPropertyType('commercial');
      }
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
  const estimatedNewBill = isValidBill ? Math.max(0, parsedBill - estimatedMonthlySavings) : 0;
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;
  const estimatedRoofSqFt = isValidBill ? Math.round(suggestedKw * 100) : 0;
  const estimatedMonthlyGeneration = isValidBill ? Math.round(suggestedKw * unitsPerKwMonth) : 0;

  const sliderMin = propertyType === 'residential' ? 500 : 5000;
  const sliderMax = propertyType === 'residential' ? 20000 : 200000;
  const sliderStep = propertyType === 'residential' ? 500 : 1000;
  const sliderValue = isValidBill
    ? Math.min(sliderMax, Math.max(sliderMin, parsedBill))
    : sliderMin;
  const sliderPercent = Math.round(((sliderValue - sliderMin) / (sliderMax - sliderMin)) * 100);

  const handlePropertySwitch = (nextType) => {
    setPropertyType(nextType);
    if (nextType === 'commercial' && (!isValidBill || parsedBill < 10000)) {
      setMonthlyBillInput('25000');
    } else if (nextType === 'residential' && (!isValidBill || parsedBill > 15000)) {
      setMonthlyBillInput('4500');
    }
  };

  const getIndicativeSubsidyNote = () => {
    if (propertyType !== 'residential') {
      return {
        title: 'Commercial & Institutional Solar',
        detail: 'Built for offices, banks, schools & MW plants. (PM Surya Ghar subsidy applies to homes only.)',
      };
    }
    if (!isValidBill) {
      return {
        title: 'PM Surya Ghar Subsidy Check',
        detail: 'Enter a monthly bill (₹500+) to see your indicative residential subsidy slab.',
      };
    }
    if (suggestedKw <= 1) {
      return {
        title: 'Indicative Home Subsidy: ~₹30,000*',
        detail: 'For 1 kW grid-connected residential systems under PM Surya Ghar guidelines.',
      };
    }
    if (suggestedKw <= 2) {
      return {
        title: 'Indicative Home Subsidy: ~₹60,000*',
        detail: 'For 2 kW grid-connected residential systems under PM Surya Ghar guidelines.',
      };
    }
    return {
      title: 'Indicative Home Subsidy: Up to ₹78,000*',
      detail: 'Maximum central subsidy bracket for 3 kW+ homes (subject to official portal rules).',
    };
  };

  const subsidyInfo = getIndicativeSubsidyNote();

  const handleRequestQuote = () => {
    if (onApplyEstimateToEnquiry && isValidBill) {
      onApplyEstimateToEnquiry({
        service: propertyType === 'residential' ? 'Residential Solar Systems' : 'Commercial Solar Systems',
        note: `Estimated monthly electricity bill: ₹${parsedBill.toLocaleString('en-IN')}/month (Recommended ~${suggestedKw} kW ${propertyType} system, est. ₹${estimatedMonthlySavings.toLocaleString('en-IN')}/mo savings).`,
      });
    }
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const presetBills = propertyType === 'residential' ? RESIDENTIAL_PRESETS : COMMERCIAL_PRESETS;

  return (
    <section id="calculator" className="py-12 sm:py-20 lg:py-24 bg-white border-b border-slate-100 relative">
      <div id="scheme" className="sr-only" aria-hidden="true" />
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-300 whitespace-nowrap">
          Savings • Estimator
        </span>
      </div>

      <div className="section-container max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: Header & Simple 3-Step Guide */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-medha-orange/10 border border-medha-orange/20 text-[11px] font-bold uppercase tracking-wider text-medha-orange mb-2.5 sm:mb-3">
                <Calculator className="w-3.5 h-3.5" />
                Solar Savings Estimator
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-medha-ink tracking-[-0.03em] leading-[1.12]">
                Discover your roof&apos;s <br className="hidden sm:inline" />
                full potential
              </h2>
              <p className="hidden md:block mt-3 text-sm text-slate-500 leading-relaxed">
                Enter your average monthly electricity bill to view an indicative system size and estimated potential savings for your property.
              </p>
            </div>

            {/* Easy 3-Step Summary (Desktop) */}
            <div className="hidden lg:block rounded-2xl bg-medha-light/60 border border-slate-200/80 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-medha-navy">
                How It Works
              </p>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-medha-orange shrink-0 mt-0.5" />
                  <span><strong className="text-medha-ink">1. Select property:</strong> Choose Home (with PM Surya Ghar check) or Commercial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-medha-orange shrink-0 mt-0.5" />
                  <span><strong className="text-medha-ink">2. Slide or type bill:</strong> Set your usual monthly electricity bill in ₹.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-medha-orange shrink-0 mt-0.5" />
                  <span><strong className="text-medha-ink">3. See instant plan:</strong> Get suggested kW size, roof area needed &amp; new bill.</span>
                </li>
              </ul>
            </div>

            {/* Transparent Assumptions (Desktop inline; appears cleanly below calculator on mobile) */}
            <div className="hidden lg:flex rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-xs text-slate-600 leading-relaxed items-start gap-2.5">
              <Info className="w-4 h-4 text-medha-blue shrink-0 mt-0.5" />
              <p>
                <strong className="text-medha-ink">Assumptions:</strong> ~₹{assumedTariff}/unit average tariff, ~{unitsPerKwMonth} units/kW/mo solar output &amp; ~75% bill offset. Indicative only; final sizing depends on DISCOM rules, roof shading &amp; site visit.
              </p>
            </div>

            <div className="hidden lg:flex flex-wrap items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.scheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-medha-ink border border-slate-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Official PM Surya Ghar Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-medha-blue" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Clear Interactive Calculator Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl bg-medha-light/85 border border-slate-200 p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-subtle">
              {/* Step 1: Property Type Toggle */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Step 1 — Property Type
                </span>
                <div className="grid grid-cols-2 gap-1.5 bg-white p-1 rounded-full border border-slate-200">
                  <button
                    type="button"
                    onClick={() => handlePropertySwitch('residential')}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
                      propertyType === 'residential'
                        ? 'bg-medha-ink text-white shadow-sm'
                        : 'text-slate-600 hover:text-medha-ink'
                    }`}
                  >
                    <Home className="w-3.5 h-3.5 shrink-0" />
                    <span>Home (Subsidy)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePropertySwitch('commercial')}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
                      propertyType === 'commercial'
                        ? 'bg-medha-ink text-white shadow-sm'
                        : 'text-slate-600 hover:text-medha-ink'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Commercial</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Interactive Slider + Input + Presets */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="monthly-bill-input"
                    className="text-[11px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    Step 2 — Monthly Electricity Bill
                  </label>
                  <div className="relative w-32 sm:w-36 shrink-0">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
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
                      placeholder="4500"
                      className="w-full pl-7 pr-2.5 py-1.5 rounded-lg bg-medha-light/60 border border-slate-200 text-sm sm:text-base font-extrabold text-medha-ink text-right tabular-nums focus:outline-none focus:ring-2 focus:ring-medha-orange focus:border-medha-orange"
                    />
                  </div>
                </div>

                {/* Smooth Slider for 1-Tap/Drag Adjustment */}
                <div>
                  <input
                    type="range"
                    aria-label="Adjust monthly electricity bill"
                    min={sliderMin}
                    max={sliderMax}
                    step={sliderStep}
                    value={sliderValue}
                    onChange={(e) => setMonthlyBillInput(e.target.value)}
                    style={{
                      background: `linear-gradient(to right, #F47721 0%, #F47721 ${sliderPercent}%, #E2E8F0 ${sliderPercent}%, #E2E8F0 100%)`,
                    }}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-medha-orange"
                  />
                  <div className="flex justify-between text-[10px] font-medium text-slate-400 mt-1">
                    <span>₹{sliderMin.toLocaleString('en-IN')}</span>
                    <span>Slide or tap a preset</span>
                    <span>₹{sliderMax.toLocaleString('en-IN')}+</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {presetBills.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMonthlyBillInput(String(preset))}
                      className={`py-1.5 px-2 rounded-full text-[11px] font-semibold border transition-colors text-center ${
                        Number(monthlyBillInput) === preset
                          ? 'bg-medha-orange text-white border-medha-orange'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-medha-orange/50'
                      }`}
                    >
                      ₹{preset >= 100000 ? `${preset / 100000}L` : preset.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>

                {!isValidBill && monthlyBillInput !== '' && (
                  <p className="text-xs text-red-600 font-medium">
                    Please enter a monthly bill between ₹500 and ₹5,00,000.
                  </p>
                )}
              </div>

              {/* Step 3: Easy-to-Read Before vs After + Key Numbers */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Your Estimated Solar Result
                  </span>
                  {isValidBill && (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      ~75% Bill Reduction
                    </span>
                  )}
                </div>

                {/* Visual Before vs After Bill Bar */}
                {isValidBill && (
                  <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/80">
                    <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                          Current Bill
                        </span>
                        <span className="font-bold text-slate-500 line-through">
                          ₹{parsedBill.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-medha-orange shrink-0" />
                      <div className="text-center">
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                          New Est. Bill
                        </span>
                        <span className="font-extrabold text-medha-navy">
                          ~₹{estimatedNewBill.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase tracking-wider text-medha-orange font-bold block">
                          You Save
                        </span>
                        <span className="font-extrabold text-medha-orange">
                          ₹{estimatedMonthlySavings.toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3 Clear Result Cards */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200/80 text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      System Size
                    </span>
                    <span className="text-base sm:text-xl font-extrabold text-medha-ink block mt-0.5">
                      {isValidBill ? `${suggestedKw} kW` : '—'}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {isValidBill ? `~${estimatedRoofSqFt} sq.ft roof` : 'Roof space'}
                    </span>
                  </div>

                  <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200/80 text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Monthly Save
                    </span>
                    <span className="text-base sm:text-xl font-extrabold text-medha-orange block mt-0.5">
                      {isValidBill ? `₹${estimatedMonthlySavings.toLocaleString('en-IN')}` : '—'}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {isValidBill ? `~${estimatedMonthlyGeneration} units/mo` : 'Power/mo'}
                    </span>
                  </div>

                  <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200/80 text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Yearly Save
                    </span>
                    <span className="text-base sm:text-xl font-extrabold text-medha-blue block mt-0.5">
                      {isValidBill ? `₹${estimatedAnnualSavings.toLocaleString('en-IN')}` : '—'}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      Est. in 1 year
                    </span>
                  </div>
                </div>
              </div>

              {/* Indicative Subsidy / Commercial Bracket */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/85 border border-amber-200/75 text-xs text-amber-950">
                <Sun className="w-4 h-4 text-medha-orange shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">{subsidyInfo.title}</p>
                  <p className="text-amber-900/85 mt-0.5 leading-snug">{subsidyInfo.detail}</p>
                </div>
              </div>

              {/* Primary CTA right below results */}
              <button
                type="button"
                onClick={handleRequestQuote}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-medha-ink hover:bg-medha-orange text-white text-xs sm:text-sm font-bold transition-colors shadow-sm"
              >
                <span>
                  {isValidBill
                    ? `Request Free Quote for ${suggestedKw} kW System`
                    : 'Request Free Site Assessment'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile-only Footer Note + Official Portal Link (shown cleanly below calculator) */}
          <div className="lg:hidden space-y-3 pt-1">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-medha-blue shrink-0 mt-0.5" />
              <p>
                <strong className="text-medha-ink">Assumptions:</strong> ~₹{assumedTariff}/unit tariff, ~{unitsPerKwMonth} units/kW/mo &amp; ~75% offset. Indicative estimates only.
              </p>
            </div>
            <div className="flex justify-center">
              <a
                href={COMPANY_INFO.scheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-50 text-medha-ink border border-slate-200 text-xs font-semibold transition-colors"
              >
                <span>Official PM Surya Ghar Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-medha-blue" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
