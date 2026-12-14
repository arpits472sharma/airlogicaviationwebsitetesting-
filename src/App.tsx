import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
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
import type { PopularRoute } from './data/airlogicData';

/**
 * Airlogic Aviation — Single-Page Home Website
 * Exact 14-block architecture below the header:
 * 1. Hero + quote bar
 * 2. Trust numbers
 * 3. Services cards (Jet, Helicopter, Air Ambulance, Leasing & Sales)
 * 4. Special services (wedding/events, Chardham, politicians)
 * 5. Who we fly
 * 6. Why Us + safety
 * 7. How it works (WhatsApp steps)
 * 8. Fleet
 * 9. Popular routes
 * 10. Reviews + Google rating
 * 11. Photo gallery
 * 12. FAQ
 * 13. Contact + map
 * 14. Footer + Floating WhatsApp button
 */
export default function App() {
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

  const scrollToEnquiry = () => {
    const el = document.getElementById('quick-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      fromInputRef.current?.focus({ preventScroll: true });
    }, 300);
  };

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

      <Header onJumpToQuote={scrollToEnquiry} />

      <main id="main-content" className="flex-1">
        {/* Block 1: Hero + quote bar */}
        <HeroAndEnquiry
          enquiry={enquiry}
          onChangeEnquiry={setEnquiry}
          fromInputRef={fromInputRef}
        />

        {/* Blocks 2–4: Trust numbers, Services cards, Special services */}
        <ServicesSection />

        {/* Blocks 5–7: Who we fly, Why Us + safety, How it works */}
        <TrustAndProcess />

        {/* Blocks 8–12: Fleet, Popular routes, Reviews + Google rating, Photo gallery, FAQ */}
        <FleetRoutesProof onSelectRoute={handleSelectRoute} />

        {/* Block 13: Contact + interactive Google Map */}
        <ContactAndMap />
      </main>

      {/* Block 14: Footer + Floating WhatsApp button */}
      <FooterAndFloating />

      {/* Cute Interactive Airplane Mouse Cursor (desktop fine-pointer devices) */}
      <AirplaneCursor />
    </div>
  );
}
