import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  Handshake,
  HeartPulse,
  Image as ImageIcon,
  Info,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Star,
  UserRound,
  Users,
} from 'lucide-react';
import {
  BRAND,
  GOOGLE_RATING_PLACEHOLDER,
  HOW_IT_WORKS_STEPS,
  REAL_PHOTOS,
  SERVICE_OPTIONS,
  buildWhatsAppUrl,
  type ServiceOption,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';
import { AnimatedStatDisplay, AnimatedStepNumber } from './AnimatedNumbers';

interface AboutUsPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const WHAT_WE_DO_CARDS = [
  {
    id: 'jet',
    code: 'JET · 01',
    title: 'Private Jet Charter',
    description:
      'On-demand business, family, multi-city, and discreet political campaign jets sourced from licensed operators across India.',
    ctaLabel: 'WhatsApp for Jet Quote',
    href: buildWhatsAppUrl(
      'Hi Airlogic, PRIVATE JET CHARTER. Date: · From: · To: · Flyers:'
    ),
    external: true,
    icon: 'jet' as const,
  },
  {
    id: 'helicopter',
    code: 'HELI · 02',
    title: 'Helicopter Charter',
    description:
      'Wedding entries & vidaai, Chardham Yatra, temple trips, weekend getaways, site visits, and aerial shoots.',
    ctaLabel: 'Helicopter Charter Page',
    href: '/helicopter-charter/',
    external: false,
    icon: 'helicopter' as const,
  },
  {
    id: 'ambulance',
    code: 'MED · 03',
    title: 'Air Ambulance',
    description:
      '24/7 ICU-equipped medical aircraft with onboard critical-care doctors, paramedics, and bed-to-bed hospital handover.',
    ctaLabel: '24/7 Medical Desk',
    href: buildWhatsAppUrl(
      'Hi Airlogic, AIR AMBULANCE (URGENT). Date: · From: · To: · Patient Details:'
    ),
    external: true,
    icon: 'ambulance' as const,
  },
  {
    id: 'leasing',
    code: 'FLEET · 04',
    title: 'Aircraft Leasing & Sales',
    description:
      'Grounded guidance for leasing, buying, or selling jets and helicopters with honest pricing, documentation, and delivery support.',
    ctaLabel: 'Discuss Leasing & Sales',
    href: buildWhatsAppUrl(
      'Hi Airlogic, AIRCRAFT LEASING & SALES. Requirement: · Aircraft Type:'
    ),
    external: true,
    icon: 'leasing' as const,
  },
];

const OUR_PROMISE_CARDS = [
  {
    kicker: 'Zero Hidden Add-Ons',
    title: 'One Clear Written Quote',
    description:
      'No vague verbal estimates. Every written quote breaks down aircraft type, flying hours, positioning, airport or helipad handling, crew standby, and GST before you confirm.',
    highlight: 'All-inclusive breakdown before payment',
    icon: FileText,
  },
  {
    kicker: 'Captain-First Decisions',
    title: 'Safety First, Every Flight',
    description:
      'We partner strictly with DGCA-licensed operators and back the Pilot-in-Command on weather minimums, maintenance release, and helipad suitability.',
    highlight: 'Verified NSOP operators & crew duty limits',
    icon: ShieldCheck,
  },
  {
    kicker: 'Direct Human Desk',
    title: '24/7 WhatsApp Support',
    description:
      'Skip call-centre scripts. Message or call our New Delhi flight desk directly for route checks, timing changes, ground cars, wedding slots, or urgent medical transfers.',
    highlight: `Direct desk · ${BRAND.whatsappDisplay}`,
    icon: MessageCircle,
  },
];

const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'DGCA-Licensed Operators Only',
    description:
      'Every jet, turboprop, and helicopter is sourced exclusively through verified Indian non-scheduled operators with current airworthiness release.',
  },
  {
    number: '02',
    title: 'Honest Route & Weather Advice',
    description:
      'We check real aircraft position, airport watch hours, and helipad feasibility upfront—never promising slots that cannot be safely cleared.',
  },
  {
    number: '03',
    title: 'Transparent Written Billing',
    description:
      'Flying hours, airport handling, standby rules, and GST are itemized clearly in one written quote before you confirm.',
  },
  {
    number: '04',
    title: 'Metro, Regional & Mountain Reach',
    description:
      'Reach major airports, regional airstrips, Himalayan pilgrimage pads, and hospital transfer hubs from one responsive desk.',
  },
  {
    number: '05',
    title: 'Discreet Ground-to-Air Care',
    description:
      'Calm terminal handling, tarmac coordination, and respectful privacy for families, boards, political tours, and medical teams.',
  },
];

const SAFETY_CHECKLIST = [
  {
    code: 'CHK-01',
    title: 'Licensed NSOP Verification',
    detail:
      'All flights are operated by DGCA-licensed Indian Non-Scheduled Operator Permit holders.',
  },
  {
    code: 'CHK-02',
    title: 'Airworthiness & Crew Duty Limits',
    detail:
      'Aircraft maintenance status, insurance coverage, and crew rest compliance are checked prior to dispatch.',
  },
  {
    code: 'CHK-03',
    title: 'Weather Authority Rests with Captain',
    detail:
      'Go/no-go decisions follow the Pilot-in-Command and ATC—especially across Chardham and mountain sectors.',
  },
  {
    code: 'CHK-04',
    title: 'Advance Helipad & District Clearances',
    detail:
      'Wedding, resort, and event helipads require site feasibility checks and permissions (share dates at least 15 days ahead).',
  },
  {
    code: 'CHK-05',
    title: 'Written Rescheduling & Refund Terms',
    detail:
      'Weather contingency and cancellation terms are clearly documented inside your written quote before confirmation.',
  },
];

const TEAM_MEMBERS = [
  {
    id: 'capt-manish-dhiman',
    seatCode: 'SEAT 01A',
    name: 'Capt. Manish Dhiman',
    role: 'Founder & Commercial Pilot',
    photo: REAL_PHOTOS.founderPortrait,
    photoAlt: 'Portrait of Capt. Manish Dhiman, Founder of Airlogic Aviation',
    objectPosition: '50% 18%',
    bio: 'Commercial pilot type-rated on King Air & Airbus A320. Leads Airlogic Aviation’s charter and medical flight operations from New Delhi with a safety-first approach.',
  },
  {
    id: 'dr-anand-kaler',
    seatCode: 'SEAT 02A',
    name: 'Dr. Anand Kaler',
    role: 'Critical Care Physician',
    photo: '/assets/team-dr-anand-kaler.webp',
    photoAlt: 'Portrait of Dr. Anand Kaler, Critical Care Physician at Airlogic Aviation',
    objectPosition: '76% 18%',
    bio: 'MBBS, ICU intensivist with 150+ air ambulance flights. Manages the patient’s ICU care through the whole journey.',
  },
  {
    id: 'ankur-emt',
    seatCode: 'SEAT 03A',
    name: 'Ankur',
    role: 'EMT-Paramedic',
    photo: '/assets/team-ankur.webp',
    photoAlt: 'Portrait of Ankur, EMT-Paramedic at Airlogic Aviation',
    objectPosition: '50% 18%',
    bio: 'Patient loading, monitoring, oxygen, and ventilator support throughout the flight.',
  },
];

const ABOUT_GALLERY_SLOTS = [
  {
    slot: 'GALLERY SLOT 01',
    caption: 'Private Jet Blue-Hour Apron',
    src: REAL_PHOTOS.heroApronBlueHour,
    alt: 'Airlogic private charter aircraft on apron at dusk',
  },
  {
    slot: 'GALLERY SLOT 02',
    caption: 'Bell 407 Wedding Entry',
    src: REAL_PHOTOS.weddingBell407,
    alt: 'Airlogic Bell 407 wedding helicopter on helipad',
  },
  {
    slot: 'GALLERY SLOT 03',
    caption: 'Chardham & Temple Flights',
    src: REAL_PHOTOS.chardhamTempleHeli,
    alt: 'Airlogic helicopter flying along Himalayan pilgrimage corridor',
  },
  {
    slot: 'GALLERY SLOT 04',
    caption: '24/7 ICU Air Ambulance',
    src: REAL_PHOTOS.icuInterior,
    alt: 'Inside Airlogic ICU air ambulance cabin with medical setup',
  },
];

const AIRLOGIC_COMPANY_FACTS = [
  {
    label: 'Registered Company',
    value: BRAND.legalName,
    detail: `Operating brand: ${BRAND.name} (${BRAND.domain})`,
    icon: Building2,
  },
  {
    label: 'Headquarters',
    value: 'North Ex, New Delhi',
    detail: BRAND.address,
    icon: MapPin,
  },
  {
    label: '24/7 Flight & ICU Desk',
    value: BRAND.phoneDisplay,
    detail: `WhatsApp Charter Desk: ${BRAND.whatsappDisplay}`,
    icon: Phone,
  },
  {
    label: 'Helicopter & Visual Log',
    value: BRAND.instagramHandle,
    detail: 'Weddings, Chardham Yatra & private aviation missions',
    icon: Instagram,
  },
];

const AIRLOGIC_CAPABILITIES = [
  'Private Jets (Business, Family, Multi-City & Political Campaign Tours)',
  'Helicopter Charters (Weddings, Vidaai, Chardham Yatra, Temples & Site Visits)',
  '24/7 ICU Air Ambulance (Onboard Doctor, Paramedic & Bed-to-Bed Handover)',
  'Air Cargo, Ground Handling & Landing / Overfly Permits',
  'Aircraft Management, Aviation Consultancy & Pre-Purchase Inspections',
  'Dry / Wet Aircraft Leasing, Acquisitions & Sales Advisory',
];

function MiniServiceIcon({
  type,
}: {
  type: 'jet' | 'helicopter' | 'ambulance' | 'leasing';
}) {
  if (type === 'jet') {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M23.5 14L15.2 11.4L10.6 4.5H8.5L10.5 11.4L5.6 12.2L3.8 9.6H2.4L3.5 14L2.4 18.4H3.8L5.6 15.8L10.5 16.6L8.5 23.5H10.6L15.2 16.6L23.5 14Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (type === 'helicopter') {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M5 7.5H23"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M14 7.5V11"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M11 11H18.5C21.2 11 23 12.8 23 15.2C23 17.2 21.5 18.5 19.2 18.5H12.5C10.5 18.5 9.4 17.2 9.4 15.2L4.2 14.5V12.5L9.4 13.3C9.6 12 10.2 11 11 11Z"
          fill="currentColor"
        />
        <path
          d="M4.2 11V16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M10.5 21.5H21.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M13 18.5V21.5M18.5 18.5V21.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    );
  }
  if (type === 'ambulance') {
    return <HeartPulse className="w-6 h-6" aria-hidden="true" />;
  }
  return <Handshake className="w-6 h-6" aria-hidden="true" />;
}

export function AboutUsPage({ onNavigateHome }: AboutUsPageProps) {
  const [enquiry, setEnquiry] = useState<{
    service: ServiceOption;
    from: string;
    to: string;
    date: string;
    passengers: string;
  }>({
    service: 'Private Jet Charter',
    from: '',
    to: '',
    date: '',
    passengers: '4',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const hiddenLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setSubmittedMessage(null);
    setErrorMsg(null);
  }, [enquiry.from, enquiry.to, enquiry.date, enquiry.passengers, enquiry.service]);

  const defaultWaUrl = buildWhatsAppUrl(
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

  const handleEnquirySubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!enquiry.from.trim() || !enquiry.to.trim()) {
      setErrorMsg(
        'Please enter both your departure city (From) and destination (To).'
      );
      return;
    }

    const message = composeMessage();
    setErrorMsg(null);
    setSubmittedMessage(message);
    setCopied(false);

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
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div id="about-us-page" className="bg-[#FFF6EC] text-[#3A0A1E]">
      {/* BLOCK 1: Creative Lightweight Hero — "About Us" (Sole H1) + Breadcrumb + Orbiting Aircraft Stage */}
      <section className="relative bg-[#3A0A1E] text-[#FFF6EC] overflow-hidden">
        {/* Blended real aviation photography backdrop + Royal Plum atmospheric scrims */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src={REAL_PHOTOS.heroApronBlueHour}
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#240512]/96 via-[#3A0A1E]/88 to-[#6B0D32]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#240512] via-transparent to-[#240512]/55" />
          <div className="absolute inset-0 airlogic-hud-grid opacity-35" />

          {/* Lightweight animated horizon flight path SVG */}
          <svg
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 w-full h-64 sm:h-80 opacity-60"
          >
            <path
              d="M -30 340 Q 320 120 650 220 T 1240 70"
              fill="none"
              stroke="#C2185B"
              strokeWidth="2.5"
              strokeOpacity="0.4"
            />
            <path
              d="M -30 340 Q 320 120 650 220 T 1240 70"
              fill="none"
              stroke="#F2B72A"
              strokeWidth="1.8"
              strokeDasharray="7 9"
              className="animate-flight-dash"
            />
            <circle cx="320" cy="192" r="4" fill="#F2B72A" />
            <circle cx="905" cy="184" r="4" fill="#F2B72A" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 sm:pt-14 sm:pb-32 lg:pt-16 lg:pb-36">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-[#F0C5D6]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('home');
                  }}
                  className="hover:text-[#F2B72A] transition-colors font-semibold"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-[#F2B72A]">
                /
              </li>
              <li aria-current="page" className="text-[#FFD25A] font-bold">
                About Us
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-block -skew-x-12 bg-[#C2185B] px-4 py-1 shadow-md">
                <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                  {BRAND.legalName}
                </span>
              </div>

              <div>
                <h1 className="font-display-caps text-[48px] sm:text-[66px] lg:text-[78px] text-[#FFF6EC] leading-[0.98]">
                  About Us
                </h1>
                <p className="mt-2.5 text-base sm:text-xl font-semibold italic text-[#FFD25A]">
                  {BRAND.tagline}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#F9E8EF] leading-relaxed max-w-2xl">
                Based in New Delhi, Airlogic Aviation arranges private jets, wedding and Chardham helicopters, 24/7 ICU air ambulances, and aircraft leasing &amp; sales across India—strictly with DGCA-licensed operators and one clear written quote.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm sm:text-base font-extrabold hover:bg-[#FFD25A] transition-colors shadow-xl shadow-black/30 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Flight Desk</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-xl border border-white/30 bg-[#3A0A1E]/60 backdrop-blur-md text-[#FFF6EC] text-sm sm:text-base font-bold hover:bg-[#C2185B]/45 hover:border-[#C2185B] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#FFD25A] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
                </a>
              </div>

              {/* Clean Unboxed Trust Signals */}
              <ul className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FFF6EC]/90">
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  <span>New Delhi HQ</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  <span>DGCA-Licensed Operators</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  <span>One Clear Written Quote</span>
                </li>
              </ul>
            </div>

            {/* Right Creative Orbiting Telemetry Stage + Levitating King Air Cutout (Zero Heavy JS) */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              <div className="relative w-full max-w-[430px] aspect-[4/3] flex items-center justify-center">
                {/* Lightweight SVG Orbital Radar Rings */}
                <svg
                  viewBox="0 0 360 360"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="aboutStageGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C2185B" stopOpacity="0.48" />
                      <stop offset="55%" stopColor="#6B0D32" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#240512" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="180" cy="175" r="158" fill="url(#aboutStageGlow)" />
                  <circle
                    cx="180"
                    cy="175"
                    r="142"
                    fill="none"
                    stroke="#F2B72A"
                    strokeWidth="1.2"
                    strokeDasharray="6 9"
                    strokeOpacity="0.6"
                    className="origin-[180px_175px] animate-slow-orbit"
                  />
                  <circle
                    cx="180"
                    cy="175"
                    r="104"
                    fill="none"
                    stroke="#C2185B"
                    strokeWidth="1.2"
                    strokeOpacity="0.55"
                  />
                  {/* Cardinal aviation ticks */}
                  <line x1="180" y1="22" x2="180" y2="38" stroke="#F2B72A" strokeWidth="1.5" />
                  <line x1="180" y1="312" x2="180" y2="328" stroke="#F2B72A" strokeWidth="1.5" />
                  <line x1="27" y1="175" x2="43" y2="175" stroke="#F2B72A" strokeWidth="1.5" />
                  <line x1="317" y1="175" x2="333" y2="175" stroke="#F2B72A" strokeWidth="1.5" />
                </svg>

                {/* Levitating King Air Aircraft Cutout */}
                <img
                  src={REAL_PHOTOS.kingAirCutout}
                  alt="Airlogic Aviation private turboprop charter aircraft"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-[92%] max-w-[375px] h-auto object-contain animate-aircraft-float drop-shadow-[0_22px_28px_rgba(0,0,0,0.55)]"
                />
              </div>

              {/* Compact Flight-Desk Readout Card (100% factual Airlogic metadata) */}
              <div className="relative z-10 -mt-3 w-full max-w-[420px] rounded-2xl bg-[#240512]/85 backdrop-blur-md border border-white/15 px-4 py-3.5 grid grid-cols-3 divide-x divide-white/12 text-center shadow-xl">
                <div className="px-2">
                  <p className="text-[10px] font-extrabold text-[#F2B72A] tracking-widest uppercase">
                    Base
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                    DEL · India
                  </p>
                </div>
                <div className="px-2">
                  <p className="text-[10px] font-extrabold text-[#F2B72A] tracking-widest uppercase">
                    Desk
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                    24/7 Direct
                  </p>
                </div>
                <div className="px-2">
                  <p className="text-[10px] font-extrabold text-[#F2B72A] tracking-widest uppercase">
                    Scope
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                    12 Services
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERLAPPING QUICK TRIP ENQUIRY FORM (Matching Home Page Quick Trip Enquiry Card) */}
      <div
        id="about-quick-enquiry"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-20"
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

          <form onSubmit={handleEnquirySubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
              <div className="lg:col-span-2">
                <label
                  htmlFor="about-enquiry-service"
                  className="block text-xs font-bold text-[#3A0A1E] mb-1.5"
                >
                  Service type
                </label>
                <select
                  id="about-enquiry-service"
                  value={enquiry.service}
                  onChange={(e) =>
                    setEnquiry((prev) => ({
                      ...prev,
                      service: e.target.value as ServiceOption,
                    }))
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
                  htmlFor="about-enquiry-from"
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
                    id="about-enquiry-from"
                    type="text"
                    placeholder="e.g. New Delhi"
                    value={enquiry.from}
                    onChange={(e) =>
                      setEnquiry((prev) => ({ ...prev, from: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] placeholder:text-[#5B3A47]/65 focus:bg-white focus:border-[#C2185B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="about-enquiry-to"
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
                    id="about-enquiry-to"
                    type="text"
                    placeholder="e.g. Mumbai / Kedarnath"
                    value={enquiry.to}
                    onChange={(e) =>
                      setEnquiry((prev) => ({ ...prev, to: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] placeholder:text-[#5B3A47]/65 focus:bg-white focus:border-[#C2185B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="about-enquiry-date"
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
                    id="about-enquiry-date"
                    type="date"
                    value={enquiry.date}
                    onChange={(e) =>
                      setEnquiry((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full min-h-[48px] rounded-xl border border-[#F0D6E0] bg-[#FFF6EC]/70 pl-9 pr-3 text-sm font-medium text-[#3A0A1E] focus:bg-white focus:border-[#C2185B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="about-enquiry-passengers"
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
                    id="about-enquiry-passengers"
                    type="number"
                    min={1}
                    max={50}
                    value={enquiry.passengers}
                    onChange={(e) =>
                      setEnquiry((prev) => ({
                        ...prev,
                        passengers: e.target.value,
                      }))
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

      {/* BLOCK 2: Intro + Authentic Airlogic Aviation Company Details */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Layered Aviation Photo Slot Frame */}
            <figure className="lg:col-span-5 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 rounded-[28px] border border-dashed border-[#C2185B]/35 pointer-events-none"
              />
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[#F0D6E0] bg-[#3A0A1E] shadow-xl">
                <RealPhoto
                  src={REAL_PHOTOS.teamAndAircraft}
                  alt="Airlogic Aviation operations team beside private charter aircraft"
                  className="w-full h-full"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A0A1E]/95 via-[#3A0A1E]/55 to-transparent px-4 pb-3.5 pt-8 flex items-center justify-between gap-2 text-xs text-[#FFF6EC]">
                  <span className="font-bold">Airlogic Operations · New Delhi</span>
                  <span className="text-[#FFD25A] font-medium">[INTRO PHOTO SLOT]</span>
                </figcaption>
              </div>
            </figure>

            {/* Heading + 2 Short Paragraphs */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3 text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                <Compass className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                <span>About Airlogic Aviation</span>
                <span aria-hidden="true" className="text-[#3A0A1E]/25">
                  ·
                </span>
                <span className="text-[#5B3A47] normal-case font-semibold">
                  North Ex, New Delhi
                </span>
              </div>

              <h2 className="font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Practical private aviation planned without guesswork
              </h2>

              <p className="text-base text-[#5B3A47] leading-relaxed">
                Headquartered in New Delhi,{' '}
                <strong className="text-[#3A0A1E] font-bold">{BRAND.legalName}</strong>{' '}
                arranges private jets, helicopters, 24/7 ICU air ambulances, and aircraft leasing &amp; sales across India. Every charter is matched directly with DGCA-licensed operators so you get accurate availability, verified crew, and realistic schedules rather than vague promises.
              </p>

              <p className="text-base text-[#5B3A47] leading-relaxed">
                Whether you are planning a multi-city corporate day, a royal wedding helicopter entry, a Chardham Yatra pilgrimage, a discreet political campaign tour, or an urgent hospital-to-hospital transfer, our flight desk keeps everything transparent—honest route guidance, one clear written quote, and calm ground-to-air coordination from start to finish.
              </p>
            </div>
          </div>

          {/* Authentic Airlogic Aviation Company Profile & Operational Scope */}
          <div className="rounded-3xl bg-white border border-[#F0D6E0] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-dashed border-[#C2185B]/25">
              <div>
                <p className="text-xs font-extrabold text-[#C2185B] uppercase tracking-widest">
                  Company Profile &amp; Operations Desk
                </p>
                <h3 className="mt-1.5 font-display-caps text-2xl sm:text-3xl text-[#3A0A1E]">
                  Airlogic Aviation at a glance
                </h3>
              </div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#C2185B] hover:text-[#3A0A1E] transition-colors whitespace-nowrap"
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BRAND.domain} · {BRAND.instagramHandle}</span>
              </a>
            </div>

            {/* 4 Factual Company Detail Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AIRLOGIC_COMPANY_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="rounded-2xl bg-[#FFF6EC] border border-[#F0D6E0] p-4 flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#3A0A1E] text-[#F2B72A] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-extrabold text-[#C2185B] uppercase tracking-wider">
                        {fact.label}
                      </span>
                    </div>
                    <p className="mt-3 font-heading text-sm sm:text-base font-extrabold text-[#3A0A1E]">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-xs text-[#5B3A47] leading-relaxed">
                      {fact.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Operational Coverage List */}
            <div className="mt-6 pt-6 border-t border-[#F0D6E0] grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-4">
                <p className="text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                  Pan-India Flight &amp; Advisory Scope
                </p>
                <p className="mt-1.5 text-sm text-[#5B3A47] leading-relaxed">
                  From metro FBOs and short regional airstrips to Himalayan temple helipads and hospital transfer corridors, one New Delhi desk coordinates your complete mission.
                </p>
              </div>
              <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {AIRLOGIC_CAPABILITIES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#3A0A1E]"
                  >
                    <Check
                      className="w-4 h-4 text-[#C2185B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 3: What We Do — 4 Ticket-Styled Service Cards with Hover Logo Color-Flip */}
      <section className="py-14 sm:py-20 bg-[#F9E8EF] border-y border-[#F0D6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-block -skew-x-12 bg-[#C2185B] px-3.5 py-1">
                <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                  What We Do
                </span>
              </div>
              <h2 className="mt-3 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Four core aviation services across India
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateHome('what-we-offer')}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C2185B] hover:text-[#3A0A1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>See all 12 services on Home</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO_CARDS.map((service) => (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between rounded-2xl bg-[#FFF6EC] border border-[#F0D6E0] overflow-hidden shadow-xs hover:-translate-y-1.5 hover:border-[#C2185B]/55 hover:shadow-2xl hover:shadow-[#3A0A1E]/12 transition-all duration-300"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-extrabold text-[#C2185B] tracking-widest uppercase tabular-nums">
                        {service.code}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-extrabold text-[#3A0A1E] group-hover:text-[#C2185B] transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    {/* Hover color-flipping circular aviation badge */}
                    <div
                      className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center border border-[#3A0A1E]/30 bg-white text-[#3A0A1E] transition-all duration-300 group-hover:bg-[#C2185B] group-hover:border-[#C2185B] group-hover:text-[#FFF6EC] group-hover:scale-110 group-hover:rotate-6 shadow-xs"
                      aria-hidden="true"
                    >
                      <MiniServiceIcon type={service.icon} />
                    </div>
                  </div>

                  <div
                    className="my-4 border-t border-dashed border-[#C2185B]/25"
                    aria-hidden="true"
                  />

                  <p className="text-sm text-[#5B3A47] leading-relaxed flex-1">
                    {service.description}
                  </p>
                </div>

                <a
                  href={service.href}
                  target={service.external ? '_blank' : undefined}
                  rel={service.external ? 'noopener noreferrer' : undefined}
                  className="w-full min-h-[48px] px-5 py-3 bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold flex items-center justify-center gap-2 group-hover:bg-[#C2185B] transition-colors duration-300"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#F2B72A] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 4: Our Promise — 3 High-Contrast Aviation Commitment Cards */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#C2185B]">Our Promise</p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
              Three commitments on every trip
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {OUR_PROMISE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isCenterFeatured = idx === 1;
              return (
                <article
                  key={card.title}
                  className={`group rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                    isCenterFeatured
                      ? 'bg-[#3A0A1E] text-[#FFF6EC] border border-[#6B0D32] shadow-xl'
                      : 'bg-white text-[#3A0A1E] border border-[#F0D6E0] hover:border-[#C2185B]/45 hover:shadow-lg'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-extrabold uppercase tracking-wider ${
                          isCenterFeatured ? 'text-[#F2B72A]' : 'text-[#C2185B]'
                        }`}
                      >
                        {card.kicker}
                      </span>
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
                          isCenterFeatured
                            ? 'bg-[#C2185B] text-[#FFD25A]'
                            : 'bg-[#3A0A1E] text-[#F2B72A] group-hover:bg-[#C2185B] group-hover:text-white'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <h3
                      className={`mt-5 font-display-caps text-2xl sm:text-3xl leading-tight ${
                        isCenterFeatured ? 'text-white' : 'text-[#3A0A1E]'
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isCenterFeatured ? 'text-[#F9E8EF]' : 'text-[#5B3A47]'
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  <p
                    className={`mt-6 pt-4 border-t border-dashed text-xs font-bold flex items-center gap-2 ${
                      isCenterFeatured
                        ? 'border-white/20 text-[#FFD25A]'
                        : 'border-[#F0D6E0] text-[#3A0A1E]'
                    }`}
                  >
                    <Check
                      className={`w-4 h-4 shrink-0 ${
                        isCenterFeatured ? 'text-[#F2B72A]' : 'text-[#C2185B]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{card.highlight}</span>
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOCK 5: Why Choose Us — Asymmetric 5-Numbered Bento Deck */}
      <section className="relative py-14 sm:py-20 airlogic-plum-stage text-[#FFF6EC] overflow-hidden">
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#F2B72A]">Why Choose Us</p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.05]">
                Five reasons flyers trust Airlogic Aviation
              </h2>
            </div>
            <p className="text-sm text-[#F0C5D6] max-w-md">
              Built around transparent quotes, licensed operators, and direct communication—never hype.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => {
              const isTopWide = idx < 2;
              return (
                <article
                  key={item.number}
                  className={`group rounded-3xl bg-[#240512]/85 backdrop-blur-md border border-white/14 p-6 sm:p-7 hover:border-[#F2B72A]/60 hover:-translate-y-1 transition-all duration-300 ${
                    isTopWide ? 'md:col-span-3' : 'md:col-span-2'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <AnimatedStepNumber
                      value={item.number}
                      delayMs={idx * 90}
                      variant="rani"
                    />
                    <span
                      className="text-[11px] font-bold text-[#F2B72A]/70 tracking-widest uppercase"
                      aria-hidden="true"
                    >
                      STANDARD {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F0C5D6] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOCK 6: How We Work — Animated Flight-Corridor 5 WhatsApp Steps */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">How We Work</p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Five simple steps on WhatsApp
              </h2>
            </div>
            <p className="text-sm text-[#5B3A47] max-w-md">
              From your first route message to boarding instructions—everything stays clean in one thread.
            </p>
          </div>

          {/* Lightweight Pure-CSS Cruising Flight Track on Desktop */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="hidden lg:block relative h-8 mb-3 overflow-hidden"
            >
              <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#C2185B]/35" />
              <div className="absolute inset-x-10 top-1/2 -translate-y-1/2">
                <div className="w-full animate-glide-track">
                  <Plane className="w-5 h-5 text-[#C2185B] rotate-45 drop-shadow-xs" />
                </div>
              </div>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="group rounded-2xl bg-white border border-[#F0D6E0] p-5 flex flex-col justify-between hover:-translate-y-1 hover:border-[#C2185B]/50 hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <AnimatedStepNumber
                      value={item.step}
                      delayMs={idx * 90}
                      variant="plum"
                    />
                    <h3 className="mt-4 font-heading text-base font-extrabold text-[#3A0A1E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5B3A47] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* BLOCK 7: Safety & Compliance — Cockpit Pre-Flight Checklist */}
      <section className="py-14 sm:py-20 bg-[#F9E8EF] border-y border-[#F0D6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-sm font-extrabold text-[#C2185B]">
                  Safety &amp; Compliance
                </p>
                <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                  Pre-flight checklist before every departure
                </h2>
                <p className="mt-3 text-base text-[#5B3A47] leading-relaxed">
                  Real aviation safety lives in checklists, licensed maintenance release, and conservative weather judgement—never in marketing badges.
                </p>
              </div>

              <div className="rounded-2xl bg-[#3A0A1E] text-[#FFF6EC] p-5 border border-[#6B0D32] flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C2185B] text-[#FFD25A] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                    Helicopter Advance Notice
                  </p>
                  <p className="text-sm text-white font-semibold mt-0.5">
                    {BRAND.helicopterNotice}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {SAFETY_CHECKLIST.map((row) => (
                <div
                  key={row.code}
                  className="group rounded-2xl bg-white border border-[#F0D6E0] px-5 py-4 flex items-start gap-4 hover:border-[#C2185B]/50 hover:shadow-md transition-all"
                >
                  <span className="mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F9E8EF] text-[#C2185B] group-hover:bg-[#C2185B] group-hover:text-white transition-colors shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-base font-extrabold text-[#3A0A1E]">
                        {row.title}
                      </h3>
                      <span className="text-[11px] font-bold text-[#C2185B]/75 tabular-nums">
                        {row.code}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#5B3A47] leading-relaxed">
                      {row.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 8: Team — Leadership & Air Ambulance Medical Crew */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">Our Team</p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                The people behind your flight desk
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5B3A47] max-w-md">
              Pilot-led leadership paired with experienced ICU physicians and paramedics on medical flights.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="group rounded-3xl bg-white border border-[#F0D6E0] p-6 sm:p-7 flex flex-col items-center text-center hover:-translate-y-1 hover:border-[#C2185B]/45 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative w-40 h-48 rounded-[999px] p-1.5 bg-gradient-to-b from-[#F2B72A]/80 via-[#C2185B]/65 to-[#3A0A1E]/50 shadow-md">
                  <div className="w-full h-full rounded-[999px] bg-[#3A0A1E] overflow-hidden relative flex items-center justify-center">
                    <UserRound
                      className="w-10 h-10 text-[#F2B72A]/60 absolute"
                      aria-hidden="true"
                    />
                    <img
                      src={member.photo}
                      alt={member.photoAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: member.objectPosition }}
                      className="relative z-10 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                <p className="mt-4 text-[11px] font-extrabold text-[#C2185B]/75 tracking-widest uppercase tabular-nums">
                  {member.seatCode}
                </p>
                <h3 className="mt-1 font-heading text-xl font-extrabold text-[#3A0A1E]">
                  {member.name}
                </h3>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C2185B] mt-1">
                  {member.role}
                </p>
                <p className="mt-3 text-sm text-[#5B3A47] leading-relaxed">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 9: Google Rating Badge (Placeholder) + Gallery Slots */}
      <section className="py-14 sm:py-20 bg-[#F9E8EF] border-y border-[#F0D6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">
                Google Rating &amp; Operations Gallery
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Verified rating badge &amp; flight log snapshots
              </h2>
            </div>

            {/* Placeholder Google Rating Badge */}
            <div className="rounded-2xl bg-[#3A0A1E] text-[#FFF6EC] border border-[#6B0D32] px-6 py-4 shadow-lg shrink-0 max-w-md">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                    Google Rating
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display-caps text-3xl sm:text-4xl text-white">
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
              <p className="mt-2.5 pt-2 border-t border-white/12 text-[11px] text-[#F0C5D6] leading-snug">
                {GOOGLE_RATING_PLACEHOLDER.note}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
            {ABOUT_GALLERY_SLOTS.map((item) => (
              <figure
                key={item.slot}
                className="group relative md:col-span-6 aspect-[16/10] rounded-3xl overflow-hidden border border-[#F0D6E0] bg-[#3A0A1E] shadow-xs"
              >
                <RealPhoto
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A0A1E]/95 via-[#3A0A1E]/55 to-transparent px-4 pb-3.5 pt-10 flex items-end justify-between gap-2 text-xs text-[#FFF6EC]">
                  <span className="font-bold text-sm">{item.caption}</span>
                  <span className="text-[11px] text-[#FFD25A] inline-flex items-center gap-1 shrink-0 font-semibold">
                    <ImageIcon className="w-3 h-3" aria-hidden="true" />
                    <span>[{item.slot}]</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 10: Dark CTA Banner with WhatsApp & Call Buttons */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl airlogic-plum-stage text-[#FFF6EC] px-6 py-10 sm:px-12 sm:py-14 overflow-hidden border border-[#6B0D32] shadow-2xl">
            <div
              className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-block -skew-x-12 bg-[#C2185B] px-3.5 py-1">
                  <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                    24/7 Flight Desk · New Delhi
                  </span>
                </div>
                <h2 className="mt-4 font-display-caps text-3xl sm:text-5xl text-white leading-[1.04]">
                  Ready to plan your next flight?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                  Message your route, date, and passengers on WhatsApp or call our New Delhi desk directly for one clear written quote. For helicopter charters,{' '}
                  {BRAND.helicopterNotice.toLowerCase()}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-xl bg-[#178545] text-white font-bold text-sm sm:text-base hover:bg-[#136E39] transition-colors shadow-xl shadow-black/25 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {BRAND.whatsappDisplay}</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] font-extrabold text-sm sm:text-base hover:bg-[#FFD25A] transition-colors shadow-xl shadow-black/25 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
