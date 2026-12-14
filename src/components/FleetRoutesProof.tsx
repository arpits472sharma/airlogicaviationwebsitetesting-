import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MessageCircle,
  Navigation,
  Plane,
  Quote,
  Radar,
  Star,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  FLEET_CATEGORIES,
  GOOGLE_RATING_PLACEHOLDER,
  POPULAR_ROUTES,
  REAL_GALLERY,
  REAL_PHOTOS,
  TESTIMONIALS,
  buildWhatsAppUrl,
  type PopularRoute,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';
import { AnimatedStatDisplay } from './AnimatedNumbers';

interface FleetRoutesProofProps {
  onSelectRoute: (route: PopularRoute) => void;
}

const STAGE_MODES = [
  {
    id: 'jet',
    label: 'Private Jet / Turboprop',
    headline: 'King Air & Light-to-Heavy Jets',
    specs: [
      { k: 'Cabin Capacity', v: '[6–14] Flyers' },
      { k: 'Cruise Speed', v: '[500–870] km/h' },
      { k: 'Access', v: 'Metros & Short Regional Strips' },
      { k: 'Dispatch', v: 'Same-Day & Multi-City Tours' },
    ],
    whatsapp: 'Hi Airlogic, CHARTER (Private Jet). Date: · From: · To: · Flyers:',
  },
  {
    id: 'helicopter',
    label: 'Helicopter Fleet',
    headline: 'Bell 407 & Twin-Engine Rotorcraft',
    specs: [
      { k: 'Cabin Capacity', v: '[4–6] Flyers' },
      { k: 'Cruise Speed', v: '[210–260] km/h' },
      { k: 'Access', v: 'Helipads, Shrines & Wedding Venues' },
      { k: 'Notice', v: '15 Days Ahead Recommended' },
    ],
    whatsapp: 'Hi Airlogic, HELICOPTER CHARTER. Date: · From: · To: · Flyers:',
  },
  {
    id: 'ambulance',
    label: 'ICU Air Ambulance',
    headline: 'King Air B200 ICU Configuration',
    specs: [
      { k: 'Medical Setup', v: 'Ventilator, Monitor, Oxygen & Pumps' },
      { k: 'Onboard Team', v: 'Critical-Care Doctor + Paramedic' },
      { k: 'Transfer Scope', v: 'Bed-to-Bed Ground Coordination' },
      { k: 'Desk Status', v: '24/7 Immediate Dispatch' },
    ],
    whatsapp: 'Hi Airlogic, AIR AMBULANCE. Date: · From: · To: · Patient Details:',
  },
] as const;

const CITY_COORDS: Record<string, { x: number; y: number; code: string }> = {
  'New Delhi': { x: 175, y: 128, code: 'DEL' },
  Dehradun: { x: 192, y: 102, code: 'DED' },
  'Chardham (Kedarnath / Badrinath)': { x: 208, y: 80, code: 'KED' },
  Chandigarh: { x: 168, y: 98, code: 'IXC' },
  Jaipur: { x: 150, y: 156, code: 'JAI' },
  Udaipur: { x: 128, y: 192, code: 'UDR' },
  Lucknow: { x: 224, y: 152, code: 'LKO' },
  Varanasi: { x: 252, y: 170, code: 'VNS' },
  Mumbai: { x: 118, y: 266, code: 'BOM' },
  Shirdi: { x: 138, y: 256, code: 'SAG' },
  Goa: { x: 126, y: 312, code: 'GOI' },
  Hyderabad: { x: 194, y: 294, code: 'HYD' },
  Bengaluru: { x: 178, y: 354, code: 'BLR' },
  Chennai: { x: 224, y: 356, code: 'MAA' },
  Kolkata: { x: 304, y: 206, code: 'CCU' },
  Bagdogra: { x: 304, y: 146, code: 'IXB' },
};

const ROUTE_SAVINGS: Record<string, { airTime: string; roadTime: string }> = {
  'New Delhi-Mumbai': { airTime: '~2h 00m Jet', roadTime: '~22h Highway' },
  'Dehradun-Chardham (Kedarnath / Badrinath)': {
    airTime: '~45m Helicopter',
    roadTime: '~12h Mountain Road',
  },
  'Mumbai-Goa': { airTime: '~1h 00m Jet', roadTime: '~11h Highway' },
  'New Delhi-Jaipur': { airTime: '~45m Charter', roadTime: '~5h 30m Highway' },
  'New Delhi-Udaipur': { airTime: '~1h 10m Jet', roadTime: '~11h Highway' },
  'Bengaluru-Hyderabad': { airTime: '~1h 00m Jet', roadTime: '~9h Highway' },
  'New Delhi-Chandigarh': { airTime: '~45m Charter', roadTime: '~5h Highway' },
  'New Delhi-Lucknow': { airTime: '~1h 00m Jet', roadTime: '~8h Highway' },
  'Mumbai-Shirdi': { airTime: '~50m Helicopter', roadTime: '~5h 30m Highway' },
  'Chennai-Bengaluru': { airTime: '~50m Jet', roadTime: '~6h 30m Highway' },
  'Kolkata-Bagdogra': { airTime: '~1h 05m Jet', roadTime: '~12h Highway' },
  'New Delhi-Varanasi': { airTime: '~1h 20m Jet', roadTime: '~13h Highway' },
};

export function FleetRoutesProof({ onSelectRoute }: FleetRoutesProofProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [stageModeIdx, setStageModeIdx] = useState(0);
  const [selectedRouteIdx, setSelectedRouteIdx] = useState(1);

  const activeStage = STAGE_MODES[stageModeIdx];
  const activeRoute = POPULAR_ROUTES[selectedRouteIdx];
  const originPt = CITY_COORDS[activeRoute.from] ?? { x: 175, y: 128, code: 'DEL' };
  const destPt = CITY_COORDS[activeRoute.to] ?? { x: 118, y: 266, code: 'BOM' };
  const midX = (originPt.x + destPt.x) / 2 - 26;
  const midY = (originPt.y + destPt.y) / 2 - 22;
  const savings = ROUTE_SAVINGS[`${activeRoute.from}-${activeRoute.to}`] ?? {
    airTime: activeRoute.note,
    roadTime: '8–14h Road',
  };

  return (
    <>
      {/* BLOCK 8: Fleet (Futuristic Telemetry Spotlight + 3 Fleet Category Cards) */}
      <section id="fleet" className="scroll-mt-20 py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">Our Fleet</p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Jets, helicopters &amp; ICU medical aircraft
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5B3A47] max-w-md leading-relaxed">
              Every aircraft is sourced from vetted DGCA-licensed operators. Bracketed range and speed values are placeholders until you plug in your preferred tail specs.
            </p>
          </div>

          {/* Futuristic Royal Plum Telemetry Stage */}
          <div className="relative rounded-3xl airlogic-plum-stage text-[#FFF6EC] p-6 sm:p-10 lg:p-12 overflow-hidden mb-12 border border-[#6B0D32] shadow-2xl">
            <div
              className="absolute inset-0 airlogic-hud-grid opacity-35 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] tracking-wider uppercase">
                    Fleet Command · Live Category Preview
                  </p>
                  <h3 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.04]">
                    {activeStage.headline}
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Aircraft telemetry modes"
                  className="flex flex-wrap gap-2"
                >
                  {STAGE_MODES.map((mode, idx) => (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === stageModeIdx}
                      onClick={() => setStageModeIdx(idx)}
                      className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                        idx === stageModeIdx
                          ? 'bg-[#C2185B] text-white ring-1 ring-[#F2B72A]/70 shadow-lg shadow-[#C2185B]/30'
                          : 'bg-white/10 text-[#F9E8EF] hover:bg-white/15 border border-white/10'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStage.specs.map((spec) => (
                    <div
                      key={spec.k}
                      className="rounded-2xl bg-white/6 backdrop-blur-md border border-white/12 px-4 py-3.5"
                    >
                      <dt className="text-[11px] font-semibold text-[#F0C5D6]">
                        {spec.k}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-[#FFD25A] tabular-nums">
                        {spec.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-1">
                  <a
                    href={buildWhatsAppUrl(activeStage.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm font-extrabold hover:bg-[#FFD25A] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Request {activeStage.label} Quote</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative flex items-center justify-center py-6">
                <svg
                  viewBox="0 0 360 360"
                  className="w-72 h-72 sm:w-88 sm:h-88 pointer-events-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="180"
                    cy="180"
                    r="164"
                    fill="none"
                    stroke="#F2B72A"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                    strokeDasharray="6 10"
                    className="origin-center animate-slow-orbit"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="128"
                    fill="none"
                    stroke="#C2185B"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="86"
                    fill="#6B0D32"
                    fillOpacity="0.4"
                  />
                </svg>

                <img
                  src={REAL_PHOTOS.kingAirCutout}
                  alt="Airlogic King Air B200 twin-engine charter and air ambulance aircraft"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute w-full max-w-sm sm:max-w-md h-auto object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.55)] animate-aircraft-float"
                />
              </div>
            </div>
          </div>

          {/* 3 Fleet Category Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FLEET_CATEGORIES.map((fleet) => (
              <article
                key={fleet.id}
                className="group flex flex-col rounded-2xl bg-white border border-[#F0D6E0] overflow-hidden hover:border-[#C2185B]/45 hover:shadow-xl hover:shadow-[#3A0A1E]/10 transition-all"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <RealPhoto
                    src={fleet.imageUrl}
                    alt={fleet.imageAlt}
                    fallbackType={fleet.vectorType}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display-caps text-2xl text-[#3A0A1E]">
                    {fleet.category}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#C2185B]">
                    {fleet.subtitle}
                  </p>
                  <p className="mt-1.5 text-xs text-[#5B3A47]">{fleet.examples}</p>

                  <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-[#FFF6EC] p-3.5 text-center border border-[#F0D6E0]">
                    <div>
                      <dt className="text-[11px] text-[#5B3A47] font-medium">Seats</dt>
                      <dd className="mt-0.5 text-xs sm:text-sm font-bold text-[#3A0A1E] tabular-nums">
                        {fleet.seats}
                      </dd>
                    </div>
                    <div className="border-x border-[#F0D6E0] px-1">
                      <dt className="text-[11px] text-[#5B3A47] font-medium">Range</dt>
                      <dd className="mt-0.5 text-xs sm:text-sm font-bold text-[#3A0A1E] tabular-nums">
                        {fleet.range}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-[#5B3A47] font-medium">Speed</dt>
                      <dd className="mt-0.5 text-xs sm:text-sm font-bold text-[#3A0A1E] tabular-nums">
                        {fleet.speed}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm text-[#5B3A47] leading-relaxed flex-1">
                    <strong className="font-bold text-[#3A0A1E]">Best for:</strong>{' '}
                    {fleet.bestFor}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#F0D6E0]">
                    <a
                      href={buildWhatsAppUrl(fleet.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold hover:bg-[#6B0D32] transition-colors"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-[#F2B72A]"
                        aria-hidden="true"
                      />
                      <span>Check {fleet.category} Availability</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 9: Popular Routes (Futuristic India Airspace Route Radar + Clickable Chips) */}
      <section
        id="routes"
        className="scroll-mt-20 relative py-16 sm:py-24 airlogic-plum-stage text-[#FFF6EC] overflow-hidden"
      >
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#F2B72A] inline-flex items-center gap-2">
                <Radar className="w-4 h-4" aria-hidden="true" />
                <span>Popular Routes · Airspace Explorer</span>
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.05]">
                Compare private air time vs. highway
              </h2>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hi Airlogic, CHARTER (Custom Route). Date: · From: · To: · Flyers:'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFD25A] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Custom city pair? Ask on WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Stylized India Airspace Radar SVG (decorative comparison visual, not flight navigation) */}
            <div className="lg:col-span-5 rounded-3xl bg-[#240512]/90 border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#F0C5D6] mb-3">
                <span className="font-bold text-[#F2B72A] tabular-nums">
                  SECTOR: {originPt.code} → {destPt.code}
                </span>
                <span>{activeRoute.service}</span>
              </div>

              <svg
                viewBox="0 0 400 430"
                className="w-full max-w-[360px] mx-auto h-auto"
                role="img"
                aria-label={`Stylized India charter path from ${activeRoute.from} to ${activeRoute.to}`}
              >
                <circle
                  cx="195"
                  cy="215"
                  r="175"
                  fill="none"
                  stroke="#F2B72A"
                  strokeOpacity="0.14"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="195"
                  cy="215"
                  r="118"
                  fill="none"
                  stroke="#C2185B"
                  strokeOpacity="0.28"
                />
                <circle
                  cx="195"
                  cy="215"
                  r="62"
                  fill="none"
                  stroke="#F2B72A"
                  strokeOpacity="0.18"
                />

                <path
                  d="M 164 46 L 198 54 L 224 76 L 234 114 L 274 134 L 316 130 L 348 158 L 326 196 L 306 218 L 268 258 L 234 318 L 222 368 L 192 406 L 166 376 L 136 334 L 116 276 L 94 236 L 76 214 L 106 184 L 102 152 L 134 112 L 154 78 Z"
                  fill="#6B0D32"
                  fillOpacity="0.45"
                  stroke="#F2B72A"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />

                {Object.entries(CITY_COORDS).map(([city, pt]) => {
                  const isEndpoint =
                    city === activeRoute.from || city === activeRoute.to;
                  return (
                    <g key={city}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isEndpoint ? 5.5 : 2.5}
                        fill={isEndpoint ? '#F2B72A' : '#F9E8EF'}
                        fillOpacity={isEndpoint ? 1 : 0.45}
                      />
                      {isEndpoint && (
                        <>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="12"
                            fill="#F2B72A"
                            fillOpacity="0.22"
                          />
                          <text
                            x={pt.x + 11}
                            y={pt.y + 4}
                            fill="#FFF6EC"
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {pt.code}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}

                <path
                  d={`M ${originPt.x} ${originPt.y} Q ${midX} ${midY} ${destPt.x} ${destPt.y}`}
                  fill="none"
                  stroke="#C2185B"
                  strokeWidth="4"
                  strokeOpacity="0.35"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${originPt.x} ${originPt.y} Q ${midX} ${midY} ${destPt.x} ${destPt.y}`}
                  fill="none"
                  stroke="#F2B72A"
                  strokeWidth="2.4"
                  strokeDasharray="7 7"
                  strokeLinecap="round"
                  className="animate-flight-dash"
                />
              </svg>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#6B0D32]/65 border border-[#C2185B]/50 p-3.5">
                  <p className="text-[11px] text-[#F0C5D6] inline-flex items-center gap-1">
                    <Navigation
                      className="w-3.5 h-3.5 text-[#F2B72A]"
                      aria-hidden="true"
                    />
                    <span>Airlogic Charter</span>
                  </p>
                  <p className="mt-1 font-display-caps text-xl text-[#FFD25A] tabular-nums">
                    {savings.airTime}
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/12 p-3.5">
                  <p className="text-[11px] text-[#F0C5D6] inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                    <span>Highway / Mountain Road</span>
                  </p>
                  <p className="mt-1 font-display-caps text-xl text-white/80 tabular-nums">
                    {savings.roadTime}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-sm text-[#F9E8EF] mb-4">
                  Tap any route to preview flight time vs. road—or send it straight into the Quick Quote bar:
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {POPULAR_ROUTES.map((route, idx) => {
                    const isSelected = idx === selectedRouteIdx;
                    return (
                      <button
                        key={`${route.from}-${route.to}`}
                        type="button"
                        onClick={() => setSelectedRouteIdx(idx)}
                        className={`group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-left transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#C2185B] border-[#F2B72A] text-white shadow-lg shadow-[#C2185B]/35'
                            : 'bg-white/8 border-white/15 text-[#FFF6EC] hover:bg-white/14 hover:border-white/30'
                        }`}
                      >
                        <Plane
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-[#FFD25A]' : 'text-[#F2B72A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-bold">
                          {route.from} ↔ {route.to}
                        </span>
                        <span
                          className={`text-xs border-l pl-2 ${
                            isSelected
                              ? 'border-white/30 text-[#FFD25A]'
                              : 'border-white/15 text-[#F0C5D6]'
                          }`}
                        >
                          {route.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl bg-[#240512]/80 border border-white/15 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A]">
                    Selected Sector · {activeRoute.service}
                  </p>
                  <p className="font-display-caps text-2xl sm:text-3xl text-white mt-0.5">
                    {activeRoute.from} ↔ {activeRoute.to}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectRoute(activeRoute)}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm font-extrabold hover:bg-[#FFD25A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Pre-fill Quote Form</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Airlogic, CHARTER (${activeRoute.service}). Date: · From: ${activeRoute.from} · To: ${activeRoute.to} · Flyers:`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Route</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 10: Reviews + Google Rating (Placeholders clearly marked) */}
      <section id="testimonials" className="scroll-mt-20 py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">
                Reviews &amp; Google Rating
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Trusted by families, leaders &amp; corporate teams
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#5B3A47]">
                Placeholder rating and testimonial slots below—replace them with your verified Google Business Profile rating and real client reviews.
              </p>
            </div>

            {/* Google Rating Summary Card (Placeholder) */}
            <div className="rounded-2xl bg-[#3A0A1E] text-[#FFF6EC] border border-[#6B0D32] px-6 py-5 shadow-lg shrink-0 max-w-md">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                    Google Rating
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display-caps text-4xl text-white">
                      <AnimatedStatDisplay value={GOOGLE_RATING_PLACEHOLDER.score} />
                    </span>
                    <span className="text-sm text-[#F0C5D6]">
                      / {GOOGLE_RATING_PLACEHOLDER.outOf}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="flex items-center justify-end gap-0.5 text-[#F2B72A]"
                    aria-label="Placeholder five star rating graphic"
                  >
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F2B72A] text-[#F2B72A]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#F9E8EF] tabular-nums">
                    {GOOGLE_RATING_PLACEHOLDER.reviewCount}
                  </p>
                </div>
              </div>
              <p className="mt-3 pt-2.5 border-t border-white/12 text-[11px] text-[#F0C5D6] leading-snug">
                {GOOGLE_RATING_PLACEHOLDER.note}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <figure
                key={review.id}
                className="rounded-2xl bg-white border border-[#F0D6E0] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Quote
                      className="w-7 h-7 text-[#C2185B]"
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-0.5 text-[#F2B72A]" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#F2B72A] text-[#F2B72A]"
                        />
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-sm sm:text-base text-[#3A0A1E] leading-relaxed">
                    “{review.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 pt-4 border-t border-[#F0D6E0]">
                  <p className="font-heading text-sm font-extrabold text-[#3A0A1E]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#5B3A47] mt-0.5">{review.meta}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 11: Photo Gallery (Real Airlogic Operations Photography) */}
      <section
        id="gallery"
        className="scroll-mt-20 py-16 sm:py-24 bg-[#F9E8EF] border-y border-[#F0D6E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">Photo Gallery</p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Real Airlogic flights &amp; ground operations
              </h2>
            </div>
            <p className="text-sm text-[#5B3A47] max-w-md leading-relaxed">
              Direct photographs from Airlogic Aviation private jet departures, Bell 407 wedding entries, Chardham charters, and 24/7 ICU transfers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {REAL_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#F0D6E0] bg-[#3A0A1E] shadow-xs"
              >
                <RealPhoto
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A0A1E]/95 via-[#3A0A1E]/50 to-transparent px-3.5 pb-3 pt-8 text-xs font-bold text-[#FFF6EC]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 12: FAQ Accordion */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
            <p className="text-sm font-extrabold text-[#C2185B]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
              Eight questions to ask before you book any charter
            </h2>
            <p className="mt-3 text-base text-[#5B3A47]">
              Straight answers on booking, pricing, weather rules, luggage limits, air ambulances, political tours, and leasing.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#F0D6E0] border-y border-[#F0D6E0]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full min-h-[58px] py-4 flex items-center justify-between gap-4 text-left font-heading text-base sm:text-lg font-bold text-[#3A0A1E] hover:text-[#C2185B] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#C2185B] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#3A0A1E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-5 pr-6 text-sm sm:text-base text-[#5B3A47] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
