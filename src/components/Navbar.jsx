import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight, Sun } from 'lucide-react';
import BrandLogo from './common/BrandLogo';
import Button from './common/Button';
import { COMPANY_INFO } from '../data/companyInfo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section on scroll
      const sections = COMPANY_INFO.navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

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
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 90;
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-white/95 backdrop-blur-md shadow-premium border-b border-medha-border/60'
          : 'py-4 bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between">
        {/* Company Logo */}
        <div className="flex-shrink-0">
          <BrandLogo className={isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'} />
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2 px-3 py-1.5 rounded-full bg-slate-50/80 border border-slate-200/60 shadow-inner"
          aria-label="Main Navigation"
        >
          {COMPANY_INFO.navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-medha-orange font-semibold bg-white shadow-sm'
                    : 'text-medha-text hover:text-medha-orange hover:bg-white/60'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-medha-orange" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Group: Phone & Get a Quote CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={COMPANY_INFO.contact.phoneTel}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-medha-navy hover:text-medha-orange px-3 py-2 rounded-full border border-medha-border hover:border-medha-orange/30 transition-colors"
            title="Call Medha Enterprises"
          >
            <Phone className="w-3.5 h-3.5 text-medha-orange" />
            <span>{COMPANY_INFO.contact.phoneDisplay}</span>
          </a>

          <Button
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            variant="primary"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
            className="shadow-sm hover:shadow-md"
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <Button
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            variant="primary"
            size="sm"
            className="px-3 py-1.5 text-xs"
          >
            Quote
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            className="p-2 rounded-xl text-medha-navy hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-medha-orange"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] bg-medha-navy/40 backdrop-blur-sm z-40 lg:hidden animate-fadeIn">
          <div className="bg-white border-b border-medha-border px-6 py-6 shadow-2xl max-h-[calc(100vh-65px)] overflow-y-auto">
            <div className="flex flex-col gap-1 pb-4 border-b border-medha-border">
              {COMPANY_INFO.navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-medha-orange/10 text-medha-orange'
                        : 'text-medha-text hover:bg-slate-50'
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
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-medha-border text-medha-navy font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-4 h-4 text-medha-orange" />
                <span>Call: {COMPANY_INFO.contact.phoneDisplay}</span>
              </a>

              <Button
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                variant="primary"
                size="md"
                className="w-full text-center"
              >
                Get a Free Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

