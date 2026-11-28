import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandPartners from './components/BrandPartners';
import About from './components/About';
import Highlights from './components/Highlights';
import Button from './components/common/Button';
import SectionHeading from './components/common/SectionHeading';
import { COMPANY_INFO } from './data/companyInfo';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-medha-light text-medha-text flex flex-col font-sans antialiased selection:bg-medha-orange selection:text-white">
      {/* 1. Floating Sticky Navbar */}
      <Navbar />

      {/* 2. Visually Impressive Hero Section */}
      <Hero />

      {/* 3. Trusted Solar Brands Strip */}
      <BrandPartners />

      {/* 4. About Medha Enterprises (2-Column Layout) */}
      <About />

      {/* 5. Business Highlights (Dark Navy Statistics-Style Capability Section) */}
      <Highlights />

      {/* Remaining Section Anchors for Navigation & Smooth Scroll */}
      <main className="flex-1">
        {/* 6. Services Section (Next Implementation Step) */}
        <section id="services" className="py-20 bg-medha-light border-b border-medha-border">
          <div className="section-container">
            <SectionHeading
              badge="Our Portfolio"
              title="Solar Solutions for Every Need"
              subtitle="Tailored residential, commercial, and outdoor solar systems built with Tier-1 components."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {COMPANY_INFO.services.map((service) => (
                <div key={service.id} className="bg-white p-6 rounded-2xl border border-medha-border shadow-subtle hover:shadow-premium transition-shadow">
                  <h3 className="font-bold text-medha-navy text-base mb-2">{service.title}</h3>
                  <p className="text-xs text-medha-muted leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. PM Surya Ghar Scheme Section */}
        <section id="scheme" className="py-20 bg-white border-b border-medha-border">
          <div className="section-container text-center">
            <SectionHeading
              badge="Government Initiative"
              title="PM Surya Ghar: Muft Bijli Yojana"
              subtitle="Learn how you can claim up to ₹78,000 in government subsidy for residential rooftop solar installations."
            />
            <div className="flex justify-center gap-4">
              <Button
                href="https://pmsuryaghar.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
              >
                Visit Official Portal
              </Button>
            </div>
          </div>
        </section>

        {/* 8. Why Choose Us Section */}
        <section id="why-us" className="py-20 bg-medha-light border-b border-medha-border">
          <div className="section-container">
            <SectionHeading
              badge="Why Choose Us"
              title="Committed to Quality, Built on Trust"
              subtitle="Discover why property owners across Tirupati choose Medha Enterprises for their solar transition."
            />
          </div>
        </section>

        {/* 12. FAQs Section */}
        <section id="faqs" className="py-20 bg-white border-b border-medha-border">
          <div className="section-container">
            <SectionHeading
              badge="Common Questions"
              title="Frequently Asked Questions"
              subtitle="Everything you need to know about switching to clean rooftop solar power."
            />
          </div>
        </section>

        {/* 11 & 13. Contact & Final CTA Section */}
        <section id="contact" className="py-20 bg-medha-navy text-white">
          <div className="section-container">
            <SectionHeading
              dark
              badge="Get In Touch"
              title="Ready to Embrace Solar Energy?"
              subtitle="Contact our solar team in Tirupati for a consultation, site survey, or quotation."
            />
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <Button href={COMPANY_INFO.contact.phoneTel} variant="primary" size="lg" icon={Phone}>
                Call {COMPANY_INFO.contact.phoneDisplay}
              </Button>
              <Button href={COMPANY_INFO.contact.emailMailto} variant="outline" size="lg" icon={Mail}>
                {COMPANY_INFO.contact.emailDisplay}
              </Button>
            </div>
            <div className="mt-8 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-medha-orange" />
              <span>{COMPANY_INFO.location.fullAddress}</span>
            </div>
          </div>
        </section>
      </main>

      {/* 14. Footer */}
      <footer className="bg-medha-navy text-slate-400 py-8 text-center text-xs border-t border-medha-navy-light/60">
        <div className="section-container">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved. • Tagline: {COMPANY_INFO.tagline}</p>
        </div>
      </footer>
    </div>
  );
}
