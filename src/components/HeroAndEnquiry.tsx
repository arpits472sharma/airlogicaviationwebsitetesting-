import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Check,
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Copy,
  ExternalLink,
  Info,
} from 'lucide-react';
import {
  BRAND,
  HERO_SLIDES,
  REAL_PHOTOS,
  SERVICE_OPTIONS,
  buildWhatsAppUrl,
  type ServiceOption,
} from '../data/airlogicData';

export interface QuickEnquiryState {
  from: string;
  to: string;
  date: string;
  passengers: string;
  service: ServiceOption;
}

interface HeroAndEnquiryProps {
  enquiry: QuickEnquiryState;
  onChangeEnquiry: (next: QuickEnquiryState) => void;
  fromInputRef: React.RefObject<HTMLInputElement | null>;
}

const BACKGROUND_SLIDES = [
  ...HERO_SLIDES,
  {
    id: 'wedding-helicopter',
    label: 'Wedding Helicopters',
    caption: 'Bell 407 baraat arrival, vidaai & Chardham charters',
    imageUrl: REAL_PHOTOS.weddingBell407,
    imageAlt: 'Airlogic Bell 407 wedding helicopter on open helipad',
    objectPosition: 'center 42%',
  },
];

export function HeroAndEnquiry({
  enquiry,
  onChangeEnquiry,
  fromInputRef,
}: HeroAndEnquiryProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const hiddenLinkRef = useRef<HTMLAnchorElement>(null);

  // Automatic smooth cinematic background slideshow (respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setSubmittedMessage(null);
    setErrorMsg(null);
  }, [enquiry.from, enquiry.to, enquiry.date, enquiry.passengers, enquiry.service]);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );

  const composeMessage = () => {
    const cleanFrom = enquiry.from.trim() || '[Origin City]';
    const cleanTo = enquiry.to.trim() || '[Destination]';
    const cleanDate = enquiry.date || '[Travel Date]';
    const cleanPax = enquiry.passengers || '2';
    return `Hi Airlogic, CHARTER (${enquiry.service}). Date: ${cleanDate} · From: ${cleanFrom} · To: ${cleanTo} · Flyers: ${cleanPax}`;
  };

  const currentWaUrl = buildWhatsAppUrl(composeMessage());

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!enquiry.from.trim() || !enquiry.to.trim()) {
      setErrorMsg('Please enter both your departure city (From) and destination (To).');
      return;
    }

    const message = composeMessage();
    setErrorMsg(null);
    setSubmittedMessage(message);

    if (hiddenLinkRef.current) {
      hiddenLinkRef.current.href = buildWhatsAppUrl(message);
      hiddenLinkRef.current.click();
    }
  };

  const handleCopy = async () => {
    if (!submittedMessage || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const activeSlide = BACKGROUND_SLIDES[activeSlideIdx];

  return (
    <section id="home" className="relative">
      {/* 2. Full-Bleed Automatic Background Slideshow Hero (Royal Plum + Rani + Gold) */}
      <div className="relative bg-[#3A0A1E] text-[#FFF6EC] overflow-hidden min-h-[580px] sm:min-h-[640px] flex items-center">
        {/* Background Crossfade Slideshow Layers */}
        <div className="absolute inset-0" aria-hidden="true">
          {BACKGROUND_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeSlideIdx;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt=""
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: slide.objectPosition || 'center center' }}
                  className={`w-full h-full object-cover ${
                    isCurrent ? 'animate-ken-burns' : ''
                  }`}
                />
              </div>
            );
          })}

          {/* Rich Royal Plum + Rani directional scrim for effortless legibility */}
          <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#240512]/96 via-[#3A0A1E]/80 to-[#6B0D32]/35" />
          <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#3A0A1E] via-transparent to-[#240512]/50" />

          {/* Subtle Futuristic HUD Flight-Deck Horizon Grid & Orbital Arc */}
          <div className="absolute inset-0 z-[3] airlogic-hud-grid opacity-40 pointer-events-none" />
          <svg
            viewBox="0 0 1200 600"
            className="absolute inset-0 z-[3] w-full h-full object-cover pointer-events-none opacity-35"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle
              cx="980"
              cy="280"
              r="260"
              fill="none"
              stroke="#F2B72A"
              strokeWidth="1"
              strokeDasharray="6 10"
              className="origin-[980px_280px] animate-slow-orbit"
            />
            <circle
              cx="980"
              cy="280"
              r="185"
              fill="none"
              stroke="#C2185B"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <path
              d="M 520 510 Q 760 340 1080 140"
              fill="none"
              stroke="#F2B72A"
              strokeWidth="1.5"
              strokeDasharray="7 7"
              className="animate-flight-dash"
            />
          </svg>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-32 sm:pt-20 sm:pb-40 lg:pt-24 lg:pb-44">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm sm:text-base font-semibold italic text-[#FFD25A]">
              {BRAND.tagline}
            </p>

            {/* Single H1 on the entire page — Bold Anton Display matching airlogicaviation.com/helicopter-charter */}
            <h1 className="font-display-caps text-[44px] sm:text-[62px] lg:text-[74px] leading-[1.01] text-[#FFF6EC]">
              Skip the highway.{' '}
              <span className="text-[#F2B72A]">Fly private across India.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#F9E8EF] leading-relaxed max-w-xl">
              Private jets, helicopters, 24/7 ICU air ambulances, and aircraft leasing—planned honestly with one clear written quote on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] font-extrabold text-base hover:bg-[#FFD25A] transition-colors whitespace-nowrap shadow-xl shadow-black/30"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp your trip</span>
              </a>

              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-xl border border-white/30 bg-[#3A0A1E]/60 backdrop-blur-md text-[#FFF6EC] font-bold text-base hover:bg-[#C2185B]/45 hover:border-[#C2185B] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#FFD25A] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
              </a>
            </div>

            {/* Clean Trust Signals + Discreet Background Slideshow Indicators */}
            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#FFF6EC]/90">
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  <span>24/7 support</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  <span>One written quote</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  <span>Licensed operators</span>
                </li>
              </ul>

              {/* Minimalist Futuristic Slideshow Progress Indicators */}
              <div className="flex items-center gap-2" aria-label="Background photo controls">
                {BACKGROUND_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Show ${slide.label} background`}
                    aria-pressed={idx === activeSlideIdx}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeSlideIdx
                        ? 'w-9 bg-[#F2B72A]'
                        : 'w-3 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs font-semibold text-[#FFD25A] whitespace-nowrap">
                  {activeSlide.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Overlapping Glass-Crisp Quick Trip Enquiry Card */}
      <div
        id="quick-enquiry"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20"
      >
        <div className="bg-white rounded-3xl border border-[#F0D6E0] shadow-2xl shadow-[#3A0A1E]/15 p-5 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display-caps text-2xl sm:text-3xl text-[#3A0A1E]">
                Quick Trip Enquiry
              </h2>
              <p className="text-sm text-[#5B3A47] mt-0.5">
                Enter your route to open WhatsApp with a ready-to-quote message for our desk.
              </p>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#A3124A] inline-flex items-center gap-1.5 shrink-0">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Helicopter charters: {BRAND.helicopterNotice}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
              <div className="lg:col-span-2">
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs font-bold text-[#3A0A1E] mb-1.5"
                >
                  Service type
                </label>
                <select
                  id="enquiry-service"
                  value={enquiry.service}
                  onChange={(e) =>
                    onChangeEnquiry({
                      ...enquiry,
                      service: e.target.value as ServiceOption,
                    })
                  }
                  className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 px-3.5 text-sm font-semibold text-[#3A0A1E] focus:bg-white focus:border-[#C2185B]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-from"
                  className="block text-xs font-bold text-[#3A0A1E] mb-1.5"
                >
                  From
                </label>
                <div className="relative">
                  <MapPin
                    className="w-4 h-4 text-[#C2185B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={fromInputRef}
                    id="enquiry-from"
                    type="text"
                    placeholder="e.g. New Delhi"
                    value={enquiry.from}
                    onChange={(e) =>
                      onChangeEnquiry({ ...enquiry, from: e.target.value })
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] placeholder:text-[#5B3A47]/65 focus:bg-white focus:border-[#C2185B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-to"
                  className="block text-xs font-bold text-[#3A0A1E] mb-1.5"
                >
                  To
                </label>
                <div className="relative">
                  <MapPin
                    className="w-4 h-4 text-[#C2185B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="enquiry-to"
                    type="text"
                    placeholder="e.g. Mumbai / Kedarnath"
                    value={enquiry.to}
                    onChange={(e) =>
                      onChangeEnquiry({ ...enquiry, to: e.target.value })
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] placeholder:text-[#5B3A47]/65 focus:bg-white focus:border-[#C2185B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-date"
                  className="block text-xs font-bold text-[#3A0A1E] mb-1.5"
                >
                  Date
                </label>
                <div className="relative">
                  <Calendar
                    className="w-4 h-4 text-[#C2185B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="enquiry-date"
                    type="date"
                    value={enquiry.date}
                    onChange={(e) =>
                      onChangeEnquiry({ ...enquiry, date: e.target.value })
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] focus:bg-white focus:border-[#C2185B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-passengers"
                  className="block text-xs font-bold text-[#3A0A1E] mb-1.5"
                >
                  Passengers
                </label>
                <div className="relative">
                  <Users
                    className="w-4 h-4 text-[#C2185B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="enquiry-passengers"
                    type="number"
                    min={1}
                    max={50}
                    value={enquiry.passengers}
                    onChange={(e) =>
                      onChangeEnquiry({ ...enquiry, passengers: e.target.value })
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] tabular-nums focus:bg-white focus:border-[#C2185B]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#F0D6E0] flex flex-col md:flex-row md:items-center justify-between gap-3">
              <p className="text-xs text-[#5B3A47]">
                Helicopter note:{' '}
                <strong className="font-bold text-[#3A0A1E]">
                  {BRAND.helicopterNotice}
                </strong>{' '}
                We reply with one clear written quote on WhatsApp.
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md shadow-[#178545]/20"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send Trip on WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <a
              ref={hiddenLinkRef}
              href={currentWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
            >
              Open WhatsApp
            </a>

            {errorMsg && (
              <p
                role="alert"
                className="mt-3 text-sm font-medium text-[#A3124A] bg-[#F9E8EF] border border-[#F0C5D6] rounded-xl px-4 py-2.5"
              >
                {errorMsg}
              </p>
            )}

            {submittedMessage && (
              <div
                role="status"
                className="mt-4 rounded-xl bg-[#F9E8EF] border border-[#F0C5D6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#3A0A1E]">
                    WhatsApp message ready for {BRAND.whatsappDisplay}:
                  </p>
                  <p className="text-sm text-[#5B3A47] mt-1 break-words">
                    {submittedMessage}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#F0C5D6] bg-white text-xs font-bold text-[#3A0A1E] hover:bg-[#FFF6EC] cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy text'}</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-xs font-extrabold hover:bg-[#FFD25A] whitespace-nowrap"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
