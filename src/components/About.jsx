import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, Sparkles, Sun, ShieldCheck, Compass } from 'lucide-react';
import Button from './common/Button';
import BrandLogo from './common/BrandLogo';
import { COMPANY_INFO } from '../data/companyInfo';

export default function About() {
  const scrollToServices = (e) => {
    e.preventDefault();
    const element = document.getElementById('services');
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

  const pillars = [
    {
      title: 'Tailored System Sizing',
      desc: 'Accurately designed for your electricity load profile to maximize savings without over-sizing.',
    },
    {
      title: 'Certified Tier-1 Technology',
      desc: 'Equipped with certified monocrystalline PV modules and smart inverters from leading manufacturers.',
    },
    {
      title: 'Net-Metering & Scheme Support',
      desc: 'Dedicated assistance for Andhra Pradesh DISCOM net-metering approvals and PM Surya Ghar filings.',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-white border-b border-medha-border/60 relative overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Clean Branded Visual Container */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-gradient-to-br from-medha-light via-white to-amber-50/40 rounded-3xl p-8 border border-medha-border shadow-premium relative overflow-hidden group">
              {/* Background Ambient Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-medha-orange/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-medha-blue/10 rounded-full blur-2xl pointer-events-none" />

              {/* Logo Emblem Container */}
              <div className="bg-white rounded-2xl p-6 border border-medha-border/70 shadow-sm flex flex-col items-center text-center relative z-10">
                <img
                  src="/images/branding/logo.jpeg"
                  alt="Medha Enterprises Brand Mark"
                  className="h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => { e.currentTarget.src = '/images/branding/medha-logo.svg'; }}
                />

                <div className="mt-4 pt-4 border-t border-medha-border/60 w-full">
                  <span className="text-xs font-bold text-medha-navy uppercase tracking-wider block">
                    MEDHA ENTERPRISES
                  </span>
                  <span className="text-[11px] font-semibold text-medha-orange block mt-0.5">
                    {COMPANY_INFO.tagline}
                  </span>
                </div>
              </div>

              {/* Local Headquarters Badge */}
              <div className="mt-6 flex items-start gap-3 p-3.5 rounded-xl bg-white/80 border border-medha-border/60 shadow-xs relative z-10">
                <div className="w-8 h-8 rounded-lg bg-medha-orange/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-medha-orange" />
                </div>
                <div>
                  <span className="text-xs font-bold text-medha-navy block">Operating from Tirupati</span>
                  <p className="text-[11px] text-medha-muted leading-tight mt-0.5">
                    Postal Colony, Tirupati - 517501, Andhra Pradesh
                  </p>
                </div>
              </div>

              {/* Core Quality Stamp */}
              <div className="mt-4 flex items-center justify-between text-xs text-medha-muted font-medium px-2 relative z-10">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verified Standards</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-medha-blue" />
                  <span>Site Feasibility First</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative, Heading & Pillars */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Pill Label */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-medha-orange bg-medha-orange/10 border border-medha-orange/20">
                <Sun className="w-3.5 h-3.5" />
                ABOUT MEDHA ENTERPRISES
              </span>
            </div>

            {/* Main Section Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-medha-navy tracking-tight leading-tight">
              Reliable Solar Solutions. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-medha-orange via-amber-600 to-medha-orange">
                Built Around Your Needs.
              </span>
            </h2>

            {/* Narrative Paragraphs */}
            <p className="text-sm sm:text-base text-medha-muted leading-relaxed">
              At <strong className="text-medha-navy font-semibold">Medha Enterprises</strong>, we believe every sunny roof is an opportunity to achieve clean energy independence. Headquartered in Postal Colony, Tirupati, we specialize in supplying and implementing modern rooftop and outdoor solar applications tailored to individual properties.
            </p>

            <p className="text-sm sm:text-base text-medha-muted leading-relaxed">
              Whether you are looking to eliminate soaring residential power bills, optimize commercial operational expenses, or secure land with solar fencing, we provide transparent guidance from preliminary site evaluation through to AP net-metering synchronization.
            </p>

            {/* Feature Pillars */}
            <div className="space-y-3.5 pt-2">
              {pillars.map((pillar, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-medha-orange mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-medha-navy">{pillar.title}</h3>
                    <p className="text-xs text-medha-muted mt-0.5 leading-normal">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Button
                href="#services"
                onClick={scrollToServices}
                variant="primary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
                className="shadow-md hover:shadow-lg"
              >
                Discover Our Services
              </Button>

              <a
                href={COMPANY_INFO.contact.phoneTel}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-medha-navy hover:text-medha-orange px-4 py-2.5 rounded-full border border-medha-border hover:border-medha-orange/40 transition-colors"
              >
                <span>Speak with Our Team: {COMPANY_INFO.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
