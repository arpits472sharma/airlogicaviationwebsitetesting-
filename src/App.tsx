import { useCallback, useEffect, useRef, useState } from 'react';
import { Header, type ActivePage } from './components/Header';
import {
  HeroAndEnquiry,
  type QuickEnquiryState,
} from './components/HeroAndEnquiry';
import { ServicesSection } from './components/ServicesSection';
import { TrustAndProcess } from './components/TrustAndProcess';
import { FleetRoutesProof } from './components/FleetRoutesProof';
import { ContactAndMap } from './components/ContactAndMap';
import { FooterAndFloating } from './components/FooterAndFloating';
import { AirplaneCursor } from './components/AirplaneCursor';
import { AboutUsPage } from './components/AboutUsPage';
import type { PopularRoute } from './data/airlogicData';

function getInitialPage(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#about-us' ? 'about' : 'home';
}

/**
 * Airlogic Aviation — Home & Dedicated About Us Pages
 */
export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(getInitialPage);
  const [enquiry, setEnquiry] = useState<QuickEnquiryState>({
    from: '',
    to: '',
    date: '',
    passengers: '4',
    service: 'Private Jet Charter',
  });
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const fromInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#about-us') {
        setActivePage('about');
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: sectionId === 'quick-enquiry' ? 'center' : 'start',
      });
    }
    if (sectionId === 'quick-enquiry') {
      setTimeout(() => {
        fromInputRef.current?.focus({ preventScroll: true });
      }, 320);
    }
  }, []);

  const handleNavigate = useCallback(
    (page: ActivePage, sectionId?: string) => {
      if (page === 'about') {
        setActivePage('about');
        if (window.location.hash !== '#about-us') {
          window.history.pushState(null, '', '#about-us');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const wasAbout = activePage === 'about';
      setActivePage('home');
      const targetHash = sectionId && sectionId !== 'home' ? `#${sectionId}` : '';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash || window.location.pathname);
      }

      if (wasAbout) {
        // Allow Home DOM to mount before smoothly scrolling to target section
        window.setTimeout(() => {
          scrollToSection(sectionId);
        }, 60);
      } else {
        scrollToSection(sectionId);
      }
    },
    [activePage, scrollToSection]
  );

  const scrollToEnquiry = useCallback(() => {
    handleNavigate('home', 'quick-enquiry');
  }, [handleNavigate]);

  const handleSelectRoute = (route: PopularRoute) => {
    setEnquiry((prev) => ({
      ...prev,
      from: route.from,
      to: route.to,
      service: route.service,
    }));
    scrollToEnquiry();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF6EC] text-[#3A0A1E]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#3A0A1E] focus:text-[#FFF6EC] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Required Google Maps Platform Demo Quota Notice Banner */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onJumpToQuote={scrollToEnquiry}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'about' ? (
          <AboutUsPage onNavigateHome={(sectionId) => handleNavigate('home', sectionId)} />
        ) : (
          <>
            {/* Block 1: Hero + quote bar */}
            <HeroAndEnquiry
              enquiry={enquiry}
              onChangeEnquiry={setEnquiry}
              fromInputRef={fromInputRef}
            />

            {/* Blocks 2–4: Trust numbers, Services cards, Special services */}
            <ServicesSection />

            {/* Blocks 5–7: Who we fly, Why Us + safety, What We Offer (12 services) */}
            <TrustAndProcess />

            {/* Blocks 8–12: Fleet, Popular routes, Reviews + Google rating, Photo gallery, FAQ */}
            <FleetRoutesProof onSelectRoute={handleSelectRoute} />

            {/* Block 13: Contact + interactive Google Map */}
            <ContactAndMap />
          </>
        )}
      </main>

      {/* Block 14: Footer + Floating WhatsApp button */}
      <FooterAndFloating onNavigate={handleNavigate} />

      {/* Cute Interactive Airplane Mouse Cursor (desktop fine-pointer devices) */}
      <AirplaneCursor />
    </div>
  );
}
