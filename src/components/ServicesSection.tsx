import { useState } from 'react';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND,
  PLACEHOLDER_STATS,
  REAL_PHOTOS,
  SERVICES_GRID,
  buildWhatsAppUrl,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';
import { AnimatedStatDisplay, AnimatedStepNumber } from './AnimatedNumbers';

interface SpecialServiceItem {
  id: string;
  anchorId: string;
  tabLabel: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  note?: string;
  imageUrl: string;
  imageAlt: string;
  fallbackType: 'jet' | 'helicopter';
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const SPECIAL_SERVICES: SpecialServiceItem[] = [
  {
    id: 'weddings-events',
    anchorId: 'special-weddings',
    tabLabel: 'Weddings & Events',
    kicker: 'Celebrations & VIP Transfers',
    title: 'Baraat arrival, bride-groom entry & royal vidaai',
    description:
      'Make a calm, unforgettable helicopter arrival or vidaai at heritage venues, resorts, and wedding grounds—with full helipad feasibility checks and local permission guidance.',
    highlights: [
      'Baraat arrival, bride-groom entry, flower shower, and royal vidaai departures',
      'VIP family and guest transfers between airports and resort venues',
      'Advance helipad inspection and district clearance checklist handled step by step',
      'Single and twin-engine helicopters from DGCA-licensed operators',
    ],
    note: `Advance planning: ${BRAND.helicopterNotice}`,
    imageUrl: REAL_PHOTOS.weddingBell407,
    imageAlt: 'Airlogic Bell 407 wedding helicopter prepared for baraat arrival and vidaai',
    fallbackType: 'helicopter',
    primaryCtaLabel: 'WhatsApp Wedding Helicopter Desk',
    primaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, WEDDING HELICOPTER. Date: · City/Venue: · Entry/Vidaai/Guest Transfer:'
    ),
    secondaryCtaLabel: 'Open Helicopter Charter Page',
    secondaryCtaHref: '/helicopter-charter/',
  },
  {
    id: 'chardham-temples',
    anchorId: 'special-chardham',
    tabLabel: 'Chardham Yatra',
    kicker: 'Himalayan & Temple Pilgrimage',
    title: 'Kedarnath, Badrinath, Gangotri & Yamunotri by helicopter',
    description:
      'Structured pilgrimage charters designed for comfort, elder-friendly pacing, and realistic Himalayan weather windows—plus same-day temple trips across India.',
    highlights: [
      'Complete Chardham Yatra itineraries and Do-Dham helicopter plans ex-Dehradun',
      'Same-day temple charters including Shirdi, Vaishno Devi, and regional shrines',
      'Clear soft-baggage weight guidance and transparent weather rescheduling rules',
      'Dedicated ground coordination from airport arrival through shrine darshan',
    ],
    note: `Advance planning: ${BRAND.helicopterNotice}`,
    imageUrl: REAL_PHOTOS.chardhamTempleHeli,
    imageAlt: 'Airlogic helicopter operating over Himalayan temple pilgrimage route',
    fallbackType: 'helicopter',
    primaryCtaLabel: 'WhatsApp for Chardham Plan',
    primaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, CHARDHAM / TEMPLE HELICOPTER. Date: · Shrines: · Flyers:'
    ),
    secondaryCtaLabel: 'Open Helicopter Charter Page',
    secondaryCtaHref: '/helicopter-charter/',
  },
  {
    id: 'politicians',
    anchorId: 'politicians-charter',
    tabLabel: 'Private Jet for Politicians',
    kicker: 'Election Campaigns & Rally Tours',
    title: 'Multi-city campaign jets & rally-to-rally helicopters',
    description:
      'Built for tight election schedules and shifting ground timings. We coordinate aircraft positioning, standby crew hours, and discreet terminal handling directly with your campaign office.',
    highlights: [
      'Multi-constituency campaign tours covering 3 to 5 rallies in a single day',
      'Seamless jet-to-helicopter links into regional airstrips and temporary helipads',
      'Flexible departure windows and rapid itinerary changes as rallies evolve',
      'Discreet passenger handling and one clear written contract for campaign teams',
    ],
    note: 'Direct campaign desk available 24/7 on phone and WhatsApp for urgent schedule updates.',
    imageUrl: REAL_PHOTOS.heroApronBlueHour,
    imageAlt: 'Airlogic private charter aircraft positioned on apron for campaign tour',
    fallbackType: 'jet',
    primaryCtaLabel: 'Plan Campaign Tour on WhatsApp',
    primaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, POLITICAL CAMPAIGN CHARTER. Dates: · Base City: · Route Plan: · Flyers:'
    ),
    secondaryCtaLabel: `Call ${BRAND.phoneDisplay}`,
    secondaryCtaHref: BRAND.phoneHref,
  },
];

export function ServicesSection() {
  const [activeSpecialIdx, setActiveSpecialIdx] = useState(0);
  const currentSpecial = SPECIAL_SERVICES[activeSpecialIdx];

  return (
    <>
      {/* BLOCK 2: Trust Numbers Strip (Placeholders clearly marked) */}
      <section
        id="trust-numbers"
        aria-label="Trust numbers and coverage"
        className="bg-[#F9E8EF] border-y border-[#F0D6E0] py-10 sm:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                At a Glance
              </p>
              <h2 className="font-display-caps text-2xl sm:text-3xl text-[#3A0A1E] mt-0.5">
                Pan-India private aviation coverage
              </h2>
            </div>
            <p className="text-xs text-[#5B3A47]">
              Replace bracketed placeholders [XX]+ with your verified operating figures
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PLACEHOLDER_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="group rounded-2xl bg-white border border-[#F0D6E0] p-5 sm:p-6 shadow-xs hover:border-[#C2185B]/45 hover:shadow-md transition-all"
              >
                <p className="font-display-caps text-3xl sm:text-4xl text-[#C2185B] leading-none">
                  <AnimatedStatDisplay value={stat.value} delayMs={idx * 100} />
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#5B3A47] leading-snug font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 3: Services Cards (Jet, Helicopter, Air Ambulance, Leasing & Sales) */}
      <section id="services" className="scroll-mt-20 py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B] tracking-wide">
                Our Services
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Four ways we help you fly across India
              </h2>
            </div>
            <p className="text-base text-[#5B3A47] leading-relaxed max-w-md">
              Direct access to licensed private jets, helicopters, ICU air ambulances, and aircraft leasing &amp; sales—always with one clear written quote.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_GRID.map((service, idx) => {
              const isHeliLink = service.href === '/helicopter-charter/';
              const cardHref = isHeliLink ? service.href : buildWhatsAppUrl(service.whatsappPrefill);
              const opensNewTab = !isHeliLink;

              return (
                <article
                  key={service.id}
                  id={service.anchorId}
                  className="scroll-mt-24 group flex flex-col rounded-2xl bg-white border border-[#F0D6E0] overflow-hidden hover:border-[#C2185B]/50 hover:shadow-2xl hover:shadow-[#3A0A1E]/12 transition-all"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <RealPhoto
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      fallbackType={service.vectorType}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#3A0A1E]/92 via-[#3A0A1E]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4">
                      <AnimatedStepNumber
                        value={service.number}
                        delayMs={idx * 95}
                        variant="overlay"
                      />
                      <h3 className="mt-1.5 font-display-caps text-2xl text-[#FFF6EC] leading-tight">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-sm text-[#5B3A47] leading-relaxed flex-1">
                      {service.shortDesc}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#F0D6E0] flex flex-col gap-2">
                      <a
                        href={cardHref}
                        target={opensNewTab ? '_blank' : undefined}
                        rel={opensNewTab ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold hover:bg-[#6B0D32] transition-colors text-center"
                      >
                        <span>{isHeliLink ? service.ctaLabel : 'Get Quote on WhatsApp'}</span>
                        <ArrowRight className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                      </a>
                      {isHeliLink ? (
                        <a
                          href={buildWhatsAppUrl(service.whatsappPrefill)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl text-sm font-bold text-[#3A0A1E] hover:bg-[#F9E8EF] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-[#178545]" aria-hidden="true" />
                          <span>WhatsApp enquiry</span>
                        </a>
                      ) : (
                        <a
                          href={BRAND.phoneHref}
                          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl text-sm font-bold text-[#3A0A1E] hover:bg-[#F9E8EF] transition-colors"
                        >
                          <Phone className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                          <span>Call {BRAND.phoneDisplay}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOCK 4: Special Services (Wedding/Events, Chardham Yatra, Private Jet for Politicians) */}
      <section
        id="special-services"
        className="scroll-mt-20 relative py-16 sm:py-24 airlogic-plum-stage text-[#FFF6EC] overflow-hidden"
      >
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#F2B72A] tracking-wide">
                Special Services
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.05]">
                Weddings, Chardham Yatra &amp; political campaigns
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#F9E8EF] max-w-md leading-relaxed">
              High-coordination missions where local clearances, flexible timings, and honest planning make all the difference.
            </p>
          </div>

          {/* Interactive Special Service Tabs */}
          <div
            role="tablist"
            aria-label="Special aviation services"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {SPECIAL_SERVICES.map((item, idx) => {
              const active = idx === activeSpecialIdx;
              return (
                <button
                  key={item.id}
                  id={item.anchorId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSpecialIdx(idx)}
                  className={`min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C2185B] text-white shadow-lg shadow-[#C2185B]/35 ring-1 ring-[#F2B72A]/70'
                      : 'bg-white/10 text-[#F9E8EF] hover:bg-white/15 border border-white/15'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Featured Spotlight Card */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch rounded-3xl bg-[#2C0716]/88 backdrop-blur-md border border-white/15 overflow-hidden shadow-2xl">
            <div className="lg:col-span-6 min-h-[260px] sm:min-h-[380px]">
              <RealPhoto
                key={currentSpecial.id}
                src={currentSpecial.imageUrl}
                alt={currentSpecial.imageAlt}
                fallbackType={currentSpecial.fallbackType}
                className="w-full h-full min-h-[260px] sm:min-h-[380px]"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-extrabold text-[#F2B72A] tracking-wide uppercase">
                  {currentSpecial.kicker}
                </p>
                <h3 className="mt-2 font-display-caps text-3xl sm:text-4xl text-[#FFF6EC] leading-[1.06]">
                  {currentSpecial.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                  {currentSpecial.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {currentSpecial.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-[#FFF6EC]"
                    >
                      <Check
                        className="w-4 h-4 text-[#F2B72A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {currentSpecial.note && (
                  <p className="mt-5 text-xs text-[#FFD25A] bg-[#6B0D32]/65 border border-[#C2185B]/50 rounded-xl px-4 py-3">
                    {currentSpecial.note}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={currentSpecial.primaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{currentSpecial.primaryCtaLabel}</span>
                </a>
                {currentSpecial.secondaryCtaLabel && currentSpecial.secondaryCtaHref && (
                  <a
                    href={currentSpecial.secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-white/25 text-[#FFF6EC] text-sm font-bold hover:bg-white/10 transition-colors"
                  >
                    <span>{currentSpecial.secondaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* 3 Quick Summary Cards Below so all three special services stay scannable at once */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {SPECIAL_SERVICES.map((item, idx) => {
              const selected = idx === activeSpecialIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSpecialIdx(idx)}
                  className={`text-left rounded-2xl p-5 transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#6B0D32]/75 border-[#F2B72A]/70 shadow-lg'
                      : 'bg-white/6 border-white/12 hover:bg-white/10'
                  }`}
                >
                  <p className="text-xs font-extrabold text-[#F2B72A]">{item.kicker}</p>
                  <p className="mt-1 font-heading text-base font-extrabold text-white">
                    {item.tabLabel}
                  </p>
                  <p className="mt-1.5 text-xs text-[#F0C5D6] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
