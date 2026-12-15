import { Phone, MessageCircle, MapPin, Instagram } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/airlogicData';
import { BrandLogo } from './AircraftVectors';
import type { ActivePage } from './Header';

interface FooterAndFloatingProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

/**
 * Cute Miniature Airplane Bullet Icon for Footer Points
 * Tilts slightly upward like a gentle takeoff when the user hovers the link.
 */
function MiniPlaneBullet() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:scale-110"
    >
      {/* Cute swept gold wings */}
      <path
        d="M13 10.6L8.8 3.6C8.4 3 7.5 3.1 7.3 3.8L6.9 5L9.2 10.7H13Z"
        fill="#F2B72A"
      />
      <path
        d="M13 13.4L8.8 20.4C8.4 21 7.5 20.9 7.3 20.2L6.9 19L9.2 13.3H13Z"
        fill="#F2B72A"
      />
      {/* Cute Rani crimson tail */}
      <path
        d="M5.8 11L3.3 8.1C3 7.7 2.4 7.9 2.5 8.5L3.4 11.4H5.8Z"
        fill="#E0307A"
      />
      <path
        d="M5.8 13L3.3 15.9C3 16.3 2.4 16.1 2.5 15.5L3.4 12.6H5.8Z"
        fill="#E0307A"
      />
      {/* Rounded cream fuselage */}
      <path
        d="M3.2 12C3.2 10.8 4.4 10.2 7.2 10.1L16.8 10C19.6 10 21.6 10.9 21.6 12C21.6 13.1 19.6 14 16.8 14L7.2 13.9C4.4 13.8 3.2 13.2 3.2 12Z"
        fill="#FFF6EC"
      />
      {/* Tiny cockpit window */}
      <path
        d="M16.7 10.9C18.1 11 19.1 11.4 19.1 12C19.1 12.6 18.1 13 16.7 13.1C17.2 12.5 17.2 11.5 16.7 10.9Z"
        fill="#3A0A1E"
      />
    </svg>
  );
}

const FOOTER_SERVICE_LINKS: Array<{
  label: string;
  sectionId?: string;
  externalHref?: string;
}> = [
  { label: 'Private Jet Charter', sectionId: 'offer-private-jet' },
  { label: 'Weddings, Chardham & Politicians', sectionId: 'special-services' },
  { label: 'Helicopter Charter', externalHref: '/helicopter-charter/' },
  { label: 'Air Ambulance (24/7)', sectionId: 'offer-air-ambulance' },
  { label: 'All 12 Aviation Services', sectionId: 'what-we-offer' },
];

const FOOTER_EXPLORE_LINKS: Array<{
  label: string;
  page: ActivePage;
  sectionId?: string;
}> = [
  { label: 'Home', page: 'home', sectionId: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Who We Fly', page: 'home', sectionId: 'who-we-fly' },
  { label: 'Fleet', page: 'home', sectionId: 'fleet' },
  { label: 'Photo Gallery', page: 'home', sectionId: 'gallery' },
  { label: 'FAQs', page: 'home', sectionId: 'faq' },
];

export function FooterAndFloating({ onNavigate }: FooterAndFloatingProps) {
  const defaultWaUrl = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );

  return (
    <>
      {/* BLOCK 14: Deepest Plum Footer with Cute Airplane Bullets */}
      <footer className="bg-[#240512] text-[#F0C5D6] border-t border-white/10 pt-14 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home', 'home');
                }}
                aria-label="Airlogic Aviation Home"
                className="inline-block"
              >
                <BrandLogo dark />
              </a>
              <p className="text-sm text-[#F9E8EF]/85 leading-relaxed max-w-sm">
                {BRAND.tagline} Private jet charter, helicopter charter, air ambulance, and aircraft leasing &amp; sales across India.
              </p>
              <div className="flex items-start gap-2.5 text-sm text-[#F0C5D6]">
                <MapPin
                  className="w-4 h-4 text-[#F2B72A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  <strong className="text-white font-semibold block">
                    {BRAND.legalName}
                  </strong>
                  {BRAND.address}
                </address>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-heading text-sm font-extrabold text-white tracking-wide">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_SERVICE_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.externalHref ? (
                      <a
                        href={item.externalHref}
                        className="group inline-flex items-center gap-2.5 hover:text-[#F2B72A] transition-colors py-0.5"
                      >
                        <MiniPlaneBullet />
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('home', item.sectionId)}
                        className="group inline-flex items-center gap-2.5 hover:text-[#F2B72A] transition-colors py-0.5 text-left cursor-pointer"
                      >
                        <MiniPlaneBullet />
                        <span>{item.label}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-heading text-sm font-extrabold text-white tracking-wide">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_EXPLORE_LINKS.map((item) => {
                  const href =
                    item.page === 'about'
                      ? '/about-us/'
                      : item.sectionId && item.sectionId !== 'home'
                      ? `/#${item.sectionId}`
                      : '/';
                  return (
                    <li key={item.label}>
                      <a
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.page, item.sectionId);
                        }}
                        className="group inline-flex items-center gap-2.5 hover:text-[#F2B72A] transition-colors py-0.5 text-left"
                      >
                        <MiniPlaneBullet />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-heading text-sm font-extrabold text-white tracking-wide">
                Contact Desk
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={BRAND.phoneHref}
                    className="group inline-flex items-center gap-2.5 text-white hover:text-[#F2B72A] transition-colors py-0.5"
                  >
                    <MiniPlaneBullet />
                    <Phone className="w-3.5 h-3.5 text-[#F2B72A] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">Call: {BRAND.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={defaultWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-white hover:text-[#F2B72A] transition-colors py-0.5"
                  >
                    <MiniPlaneBullet />
                    <MessageCircle
                      className="w-3.5 h-3.5 text-[#F2B72A] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      WhatsApp: {BRAND.whatsappDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-white hover:text-[#F2B72A] transition-colors py-0.5"
                  >
                    <MiniPlaneBullet />
                    <Instagram
                      className="w-3.5 h-3.5 text-[#F2B72A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F0C5D6]/70">
            <p>© 2026 {BRAND.legalName}. All rights reserved.</p>
            <p>{BRAND.domain} · All flights operated by DGCA-licensed operators.</p>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={defaultWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Airlogic Aviation"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 min-h-[50px] px-5 py-3 rounded-full bg-[#178545] text-white text-sm font-bold shadow-xl shadow-black/30 hover:bg-[#136E39] transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp Trip</span>
      </a>

      {/* Mobile Bottom Bar (Call + WhatsApp) */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#3A0A1E] border-t border-white/15 shadow-2xl grid grid-cols-2"
      >
        <a
          href={BRAND.phoneHref}
          className="flex items-center justify-center gap-2 min-h-[54px] text-sm font-bold text-[#FFF6EC] border-r border-white/15 active:bg-[#6B0D32]"
        >
          <Phone className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={defaultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 min-h-[54px] text-sm font-bold bg-[#178545] text-white active:bg-[#136E39]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
