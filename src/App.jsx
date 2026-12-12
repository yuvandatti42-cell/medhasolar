import React, { useState, useCallback, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AmbitionsAndBenefits from './components/AmbitionsAndBenefits';
import ServicesShowcase from './components/ServicesShowcase';
import PotentialCalculatorSection from './components/PotentialCalculatorSection';
import SplitActionAndWhyUs from './components/SplitActionAndWhyUs';
import TeamSection from './components/TeamSection';
import KnowledgeAndFAQ from './components/KnowledgeAndFAQ';
import ContactAndFooter from './components/ContactAndFooter';
import GalleryPage from './components/GalleryPage';

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [activePage, setActivePage] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#/gallery' ? 'gallery' : 'home'
  );
  const [quickBill, setQuickBill] = useState(null);
  const [selectedService, setSelectedService] = useState('');
  const [prefillLocation, setPrefillLocation] = useState('');
  const [prefillNote, setPrefillNote] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/gallery') {
        setActivePage('gallery');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openGallery = useCallback(() => {
    if (window.location.hash !== '#/gallery') {
      window.location.hash = '#/gallery';
    }
    setActivePage('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback((href = '#home') => {
    const targetId = href.startsWith('#') ? href.substring(1) : href;
    if (window.location.hash === '#/gallery') {
      window.history.pushState(null, '', `#${targetId}`);
    }
    setActivePage('home');
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    });
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const handleQuickEstimate = ({ bill, location }) => {
    if (bill) {
      setQuickBill(bill);
    }
    if (location) {
      setPrefillLocation(location);
    }
  };

  const handleApplyEstimateToEnquiry = ({ service, note }) => {
    if (service) setSelectedService(service);
    if (note) setPrefillNote(note);
  };

  return (
    <div className="min-h-screen bg-white text-medha-text flex flex-col font-sans antialiased selection:bg-medha-orange selection:text-white">
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}

      {/* 1. Clean Floating Sticky Navigation Bar */}
      <Navbar
        activePage={activePage}
        onOpenGallery={openGallery}
        onNavigateHomeSection={navigateToHomeSection}
      />

      <main className="flex-1">
        {activePage === 'gallery' ? (
          <GalleryPage
            onBackHome={() => navigateToHomeSection('#why-us')}
            onNavigateHomeSection={navigateToHomeSection}
          />
        ) : (
          <>
            {/* 2. Atmospheric Full-Bleed Hero + Quick Estimate Search Pill + Mission Ticker Strip */}
            <Hero onQuickEstimate={handleQuickEstimate} />

            {/* 3. Value Bento Grid + Dark Action Strip + About Medha Enterprises (Solar Panel Split) */}
            <AmbitionsAndBenefits />

            {/* 4. Scenic Frosted-Glass Pillars + All 5 Solar Services + Editorial Statement + Brands */}
            <ServicesShowcase onSelectService={setSelectedService} />

            {/* 5. PM Surya Ghar Scheme + Interactive Solar Savings Calculator + Tirupati Map Card */}
            <PotentialCalculatorSection
              initialBill={quickBill}
              onApplyEstimateToEnquiry={handleApplyEstimateToEnquiry}
            />

            {/* 6. Split Action Grid + Editorial Quote + Why Choose Medha Enterprises */}
            <SplitActionAndWhyUs
              onSelectService={setSelectedService}
              onOpenGallery={openGallery}
            />

            {/* 7. Meet the Team (Two-tier circular layout before Learn more) */}
            <TeamSection />

            {/* 8. "Learn more? We got you covered" Guide Cards + 6-Question FAQ Accordion */}
            <KnowledgeAndFAQ />

            {/* 8. Final CTA + Validated Enquiry Form + Tirupati Contact/Map + Dark Footer */}
            <ContactAndFooter
              prefillService={selectedService}
              prefillLocation={prefillLocation}
              prefillNote={prefillNote}
            />
          </>
        )}
      </main>
    </div>
  );
}
