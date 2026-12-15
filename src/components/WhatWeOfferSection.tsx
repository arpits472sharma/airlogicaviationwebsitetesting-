import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  FileCheck2,
  Globe2,
  Handshake,
  HeartPulse,
  MessageCircle,
  Package,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  BRAND,
  OFFERED_SERVICES,
  buildWhatsAppUrl,
  type OfferedService,
  type OfferedServiceIcon,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';

/**
 * Crisp thematic aviation icons rendered inside each card's circular badge.
 * Automatically invert color smoothly from Deep Plum to Cream/Gold when the parent card is hovered.
 */
function ServiceCircleIcon({ icon }: { icon: OfferedServiceIcon }) {
  switch (icon) {
    case 'jet':
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
          <path
            d="M23.5 14L15.2 11.4L10.6 4.5H8.5L10.5 11.4L5.6 12.2L3.8 9.6H2.4L3.5 14L2.4 18.4H3.8L5.6 15.8L10.5 16.6L8.5 23.5H10.6L15.2 16.6L23.5 14Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'helicopter':
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
          <path d="M5 7.5H23" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M14 7.5V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M11 11H18.5C21.2 11 23 12.8 23 15.2C23 17.2 21.5 18.5 19.2 18.5H12.5C10.5 18.5 9.4 17.2 9.4 15.2L4.2 14.5V12.5L9.4 13.3C9.6 12 10.2 11 11 11Z"
            fill="currentColor"
          />
          <path d="M4.2 11V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10.5 21.5H21.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 18.5V21.5M18.5 18.5V21.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'pilgrimage':
      return <Sparkles className="w-6 h-6" aria-hidden="true" />;
    case 'ambulance':
      return <HeartPulse className="w-6 h-6" aria-hidden="true" />;
    case 'cargo':
      return <Package className="w-6 h-6" aria-hidden="true" />;
    case 'ground':
      return <Wrench className="w-6 h-6" aria-hidden="true" />;
    case 'management':
      return <ShieldCheck className="w-6 h-6" aria-hidden="true" />;
    case 'permits':
      return <Globe2 className="w-6 h-6" aria-hidden="true" />;
    case 'consultancy':
      return <Compass className="w-6 h-6" aria-hidden="true" />;
    case 'sales':
      return <Handshake className="w-6 h-6" aria-hidden="true" />;
    case 'leasing':
      return <FileCheck2 className="w-6 h-6" aria-hidden="true" />;
    case 'inspection':
      return <SearchCheck className="w-6 h-6" aria-hidden="true" />;
    default:
      return <Briefcase className="w-6 h-6" aria-hidden="true" />;
  }
}

export function WhatWeOfferSection() {
  const [selectedService, setSelectedService] = useState<OfferedService | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const moreServiceWa = buildWhatsAppUrl(
    'Hi Airlogic, I would like to enquire about your aviation services. Requirement:'
  );

  return (
    <section
      id="what-we-offer"
      className="scroll-mt-20 py-16 sm:py-24 bg-[#F9E8EF] border-y border-[#F0D6E0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar matching reference layout in Airlogic Royal Plum + Rani Crimson theme */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            {/* Chamfered Slanted Kicker Tag */}
            <div className="inline-block -skew-x-12 bg-[#C2185B] px-4 py-1.5 shadow-sm">
              <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                What We Offer
              </span>
            </div>

            <h2 className="mt-4 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
              Premium Aviation Services Tailored for Every Need.
            </h2>
          </div>

          <a
            href={moreServiceWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#3A0A1E] text-[#FFF6EC] text-sm font-extrabold hover:bg-[#C2185B] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-md shadow-[#3A0A1E]/15"
          >
            <span>More Service</span>
            <ArrowRight className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
          </a>
        </div>

        {/* 12-Service 4-Column Responsive Card Grid with Hover Logo Color Flip Animation */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFERED_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 group flex flex-col rounded-2xl bg-[#FFF6EC] border border-[#F0D6E0] overflow-hidden shadow-xs hover:-translate-y-1.5 hover:border-[#C2185B]/55 hover:shadow-2xl hover:shadow-[#3A0A1E]/14 transition-all duration-300"
            >
              {/* Top Row: Title + Circular Aviation Logo Badge that flips color smoothly on hover */}
              <div className="px-5 pt-5 pb-4 flex items-center justify-between gap-3 min-h-[96px]">
                <h3 className="font-heading text-base sm:text-[17px] font-extrabold text-[#3A0A1E] leading-snug group-hover:text-[#C2185B] transition-colors duration-200">
                  {service.title}
                </h3>

                {/* Circular Icon Badge: White/Plum outline at rest -> Filled Rani Crimson with Cream/Gold icon on hover */}
                <div
                  className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center border-[1.5px] border-[#3A0A1E]/35 bg-white text-[#3A0A1E] shadow-xs transition-all duration-300 group-hover:bg-[#C2185B] group-hover:border-[#C2185B] group-hover:text-[#FFF6EC] group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-[#C2185B]/35"
                  aria-hidden="true"
                >
                  <ServiceCircleIcon icon={service.icon} />
                </div>
              </div>

              {/* Rounded Real Aviation Photo */}
              <div className="px-5">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#F0D6E0]/80 bg-[#3A0A1E]">
                  <RealPhoto
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fallbackType={service.fallbackType}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Concise Service Description */}
              <div className="px-5 py-4 flex-1">
                <p className="text-sm text-[#5B3A47] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Full-Width Bottom Action Bar matching screenshot */}
              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="w-full min-h-[48px] px-5 py-3 bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold flex items-center justify-center gap-2 group-hover:bg-[#C2185B] transition-colors duration-300 cursor-pointer"
              >
                <span>Read More</span>
                <ArrowRight
                  className="w-4 h-4 text-[#F2B72A] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Quick-View Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="offered-service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#240512]/75 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-[#FFF6EC] border border-[#F0D6E0] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-56 w-full bg-[#3A0A1E]">
              <RealPhoto
                src={selectedService.imageUrl}
                alt={selectedService.imageAlt}
                fallbackType={selectedService.fallbackType}
                className="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#3A0A1E]/95 via-[#3A0A1E]/40 to-transparent"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#240512]/80 text-[#FFF6EC] border border-white/20 hover:bg-[#C2185B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#C2185B] text-[#FFF6EC] border border-[#F2B72A]/60 flex items-center justify-center shrink-0 shadow-lg">
                  <ServiceCircleIcon icon={selectedService.icon} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                    Airlogic Aviation Service
                  </p>
                  <h3
                    id="offered-service-modal-title"
                    className="font-display-caps text-2xl sm:text-3xl text-white leading-tight"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm sm:text-base text-[#5B3A47] leading-relaxed">
                {selectedService.description}
              </p>

              <ul className="space-y-2.5">
                {selectedService.highlights.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-[#3A0A1E]"
                  >
                    <Check
                      className="w-4 h-4 text-[#C2185B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(selectedService.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp for Quote</span>
                </a>
                {selectedService.dedicatedHref ? (
                  <a
                    href={selectedService.dedicatedHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold hover:bg-[#6B0D32] transition-colors"
                  >
                    <span>Visit Charter Page</span>
                    <ArrowRight className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={BRAND.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold hover:bg-[#6B0D32] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
