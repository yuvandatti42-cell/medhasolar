import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import BrandLogo from './common/BrandLogo';
import { COMPANY_INFO } from '../data/companyInfo';

export default function Navbar({ activePage = 'home', onOpenGallery, onNavigateHomeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (activePage !== 'home') return;

      const sections = COMPANY_INFO.navLinks
        .filter((link) => !link.isPage)
        .map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, href, isPage = false) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isPage) {
      if (onOpenGallery) onOpenGallery();
      return;
    }
    if (activePage !== 'home' && onNavigateHomeSection) {
      onNavigateHomeSection(href);
      setActiveSection(href.substring(1));
      return;
    }
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 92;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(targetId);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      {/* Floating Glassmorphic Pill Navbar */}
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full px-3.5 sm:px-5 py-1 flex items-center justify-between gap-3 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-floating'
            : 'bg-white/45 backdrop-blur-xl border border-white/75 shadow-[0_8px_32px_rgba(11,29,53,0.10)]'
        }`}
      >
        {/* Left: Medha Enterprises Logo inside subtle rounded backing */}
        <div className="flex-shrink-0 rounded-full bg-white/90 px-3 sm:px-3.5 py-0.5 shadow-xs border border-white/80">
          <BrandLogo
            className="h-14 sm:h-16 lg:h-[68px]"
            onClick={(e) => handleNavClick(e, '#home')}
          />
        </div>

        {/* Center: Clean Glass Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-0.5"
          aria-label="Main Navigation"
        >
          {COMPANY_INFO.navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = link.isPage
              ? activePage === 'gallery'
              : activePage === 'home' && activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.isPage)}
                className={`whitespace-nowrap px-2 xl:px-2.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-medha-navy bg-white/90 shadow-xs'
                    : 'text-medha-navy/85 hover:text-medha-navy hover:bg-white/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Phone & Compact Pill CTA */}
        <div className="hidden sm:flex items-center gap-2">
          <a
            href={COMPANY_INFO.contact.phoneTel}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-medha-navy hover:text-medha-orange px-3 py-1.5 rounded-full bg-white/70 hover:bg-white border border-white/80 transition-colors whitespace-nowrap"
            title="Call Medha Enterprises"
          >
            <Phone className="w-3.5 h-3.5 text-medha-orange" />
            <span>{COMPANY_INFO.contact.phoneDisplay}</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-medha-ink hover:bg-medha-orange rounded-full shadow-sm transition-all duration-200 active:scale-95 whitespace-nowrap"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-3.5 h-3.5 text-medha-amber" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-medha-ink rounded-full"
          >
            <span>Quote</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            className="p-2 rounded-full text-medha-navy bg-white/70 hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-medha-orange"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-0 top-[84px] sm:top-[96px] bg-medha-ink/35 backdrop-blur-sm z-40 lg:hidden px-3">
          <div className="bg-white/90 backdrop-blur-xl border border-white/70 rounded-3xl px-5 py-5 shadow-2xl max-h-[calc(100vh-104px)] overflow-y-auto">
            <div className="flex flex-col gap-1 pb-4 border-b border-slate-200/70">
              {COMPANY_INFO.navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = link.isPage
                  ? activePage === 'gallery'
                  : activePage === 'home' && activeSection === sectionId;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.isPage)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-medha-orange/15 text-medha-orange'
                        : 'text-medha-text hover:bg-white/80'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-medha-orange" />}
                  </a>
                );
              })}
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <a
                href={COMPANY_INFO.contact.phoneTel}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/80 border border-slate-200 text-medha-navy font-semibold text-sm hover:bg-white transition-colors"
              >
                <Phone className="w-4 h-4 text-medha-orange" />
                <span>Call: {COMPANY_INFO.contact.phoneDisplay}</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-medha-ink text-white font-semibold text-sm hover:bg-medha-orange transition-colors"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4 text-medha-amber" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
