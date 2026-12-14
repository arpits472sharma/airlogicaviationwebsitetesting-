import { useState, useRef, useEffect } from 'react';
import { Phone, MessageCircle, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/airlogicData';
import { BrandLogo } from './AircraftVectors';

interface HeaderProps {
  onJumpToQuote: () => void;
}

const SERVICE_MENU_ITEMS = [
  { label: 'Private Jet Charter', href: '#services' },
  { label: 'Helicopter Charter', href: '/helicopter-charter/' },
  { label: 'Air Ambulance (24/7)', href: '#services' },
  { label: 'Aircraft Leasing & Sales', href: '#services' },
  { label: 'Weddings, Chardham & Politicians', href: '#special-services' },
];

export function Header({ onJumpToQuote }: HeaderProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const topBarWhatsApp = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );

  return (
    <>
      {/* Top Rani Crimson Bar */}
      <div className="bg-[#C2185B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 text-xs sm:text-sm">
          <p className="hidden md:block text-[#FFF6EC] font-medium truncate">
            {BRAND.tagline} · 24/7 Flight Desk, New Delhi
          </p>
          <div className="flex items-center justify-between md:justify-end gap-5 w-full md:w-auto">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FFD25A] transition-colors whitespace-nowrap shrink-0 font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFD25A]" aria-hidden="true" />
              <span className="tabular-nums">{BRAND.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-white/35" aria-hidden="true">
              |
            </span>
            <a
              href={topBarWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FFD25A] transition-colors whitespace-nowrap shrink-0 font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#FFD25A]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp {BRAND.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Deep Royal Plum Frosted Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#3A0A1E]/95 backdrop-blur-md border-b border-white/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-6">
          <a
            href="#home"
            aria-label="Airlogic Aviation Home"
            className="inline-flex items-center shrink-0"
          >
            <BrandLogo dark />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#FFF6EC]"
          >
            <a
              href="#home"
              className="hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Home
            </a>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F2B72A] transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-[#2C0716] border border-white/15 shadow-2xl py-2 z-50"
                >
                  {SERVICE_MENU_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="block px-4 py-2.5 text-sm font-medium text-[#FFF6EC] hover:bg-[#6B0D32] hover:text-[#FFD25A] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#about"
              className="hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Why Us
            </a>
            <a
              href="#fleet"
              className="hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Fleet
            </a>
            <a
              href="#gallery"
              className="hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Gallery
            </a>
            <a
              href="#faq"
              className="hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="hover:text-[#F2B72A] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpToQuote}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm font-extrabold hover:bg-[#FFD25A] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md shadow-black/25"
            >
              Get a Quote
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/20 text-[#FFF6EC] hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-white/15 bg-[#2C0716] px-4 py-4 space-y-1 shadow-2xl"
          >
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32]"
            >
              Home
            </a>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between min-h-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F2B72A] transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 mt-1 space-y-1 ml-3">
                  {SERVICE_MENU_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-sm font-medium text-[#F9E8EF] hover:bg-[#6B0D32] hover:text-[#FFD25A]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32]"
            >
              Why Us
            </a>
            <a
              href="#fleet"
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32]"
            >
              Fleet
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32]"
            >
              Gallery
            </a>
            <a
              href="#faq"
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32]"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-xl text-base font-semibold text-[#FFF6EC] hover:bg-[#6B0D32]"
            >
              Contact
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
