import React, { useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

/**
 * Knowledge Strip ("Learn more? We got you covered") + Interactive FAQ Accordion
 * Matches the bottom section of Template Image 2 while fulfilling details.md Section 12.
 */
export default function KnowledgeAndFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  const guides = [
    {
      title: 'How Rooftop Solar Works for Homes',
      image: '/images/hero/solar-rooftop-hero.jpg',
      faqIndex: 1,
    },
    {
      title: 'Understanding PM Surya Ghar Eligibility',
      image: '/images/services/solar-applications.jpg',
      faqIndex: 2,
    },
    {
      title: 'Commercial & Outdoor Solar Solutions',
      image: '/images/hero/solar-commercial-rooftop.jpg',
      faqIndex: 4,
    },
  ];

  const openGuideFaq = (faqIdx) => {
    setOpenIndex(faqIdx);
    const el = document.getElementById('faq-accordion');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="faqs" className="py-16 sm:py-24 bg-white border-b border-slate-100 relative">
      <div className="hidden 2xl:flex absolute left-5 top-1/2 -translate-y-1/2 items-center">
        <span className="-rotate-90 text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-300 whitespace-nowrap">
          Guides • FAQs
        </span>
      </div>

      <div className="section-container max-w-5xl">
        {/* Header matching "Learn more? We got you [covered]" */}
        <div className="mb-7 sm:mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold text-medha-ink tracking-[-0.03em]">
            Learn more?
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-500 mt-1">
            We got you{' '}
            <span className="inline-block px-2 py-0.5 rounded bg-medha-amber/80 text-medha-ink font-bold">
              covered
            </span>
          </p>
        </div>

        {/* 3 Visual Knowledge Cards — Mobile: 2 rows (2 cards + 1 wide card), Desktop: 3 columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 md:gap-6 mb-10 sm:mb-14">
          {guides.map((guide, idx) => (
            <article
              key={guide.title}
              className={`group flex flex-col justify-between ${
                idx === 2 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <div>
                <div
                  className={`rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 mb-2.5 sm:mb-4 ${
                    idx === 2 ? 'aspect-[16/8] md:aspect-[16/10]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-medha-ink leading-snug">
                  {guide.title}
                </h3>
              </div>
              <div className="mt-2 sm:mt-3">
                <button
                  type="button"
                  onClick={() => openGuideFaq(guide.faqIndex)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold text-medha-ink hover:text-medha-orange transition-colors"
                >
                  <span>Read answer below</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive 6-Question FAQ Accordion */}
        <div id="faq-accordion" className="rounded-3xl bg-medha-light/70 border border-slate-200/90 p-6 sm:p-8">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-5 h-5 text-medha-orange" />
              <h3 className="text-xl sm:text-2xl font-bold text-medha-ink tracking-tight">
                Frequently Asked Questions
              </h3>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-medha-amber hover:bg-medha-orange text-medha-ink hover:text-white text-xs font-bold transition-colors"
            >
              <span>Ask Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-3">
            {COMPANY_INFO.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden transition-shadow hover:shadow-subtle"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-medha-orange"
                  >
                    <span className="text-sm sm:text-base font-semibold text-medha-ink">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-medha-orange shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
