import { type FormEvent, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileText,
  Handshake,
  HeartPulse,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Send,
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

const TEAM_PLACEHOLDERS = [
  {
    id: 'team-1',
    seatCode: 'SEAT 01A',
    slotLabel: '[TEAM PHOTO SLOT 01]',
    name: '[Team Member Name]',
    role: '[Founder / Flight Operations]',
    bio: '[ADD VERIFIED BIO] — Replace with a short 1–2 line summary covering aviation experience and operational role.',
  },
  {
    id: 'team-2',
    seatCode: 'SEAT 02A',
    slotLabel: '[TEAM PHOTO SLOT 02]',
    name: '[Team Member Name]',
    role: '[Charter & Client Desk Lead]',
    bio: '[ADD VERIFIED BIO] — Replace with a short 1–2 line summary covering charter quoting, scheduling, and client care.',
  },
  {
    id: 'team-3',
    seatCode: 'SEAT 03A',
    slotLabel: '[TEAM PHOTO SLOT 03]',
    name: '[Team Member Name]',
    role: '[Air Ambulance / Permits Desk]',
    bio: '[ADD VERIFIED BIO] — Replace with a short 1–2 line summary covering ICU transfers, clearances, and ground handling.',
  },
];

const ABOUT_GALLERY_SLOTS = [
  {
    slot: 'GALLERY SLOT 01',
    caption: 'Private Jet Blue-Hour Apron',
    src: REAL_PHOTOS.heroApronBlueHour,
    alt: 'Airlogic private charter aircraft on apron at dusk',
    featured: true,
  },
  {
    slot: 'GALLERY SLOT 02',
    caption: 'Bell 407 Wedding Entry',
    src: REAL_PHOTOS.weddingBell407,
    alt: 'Airlogic Bell 407 wedding helicopter on helipad',
    featured: false,
  },
  {
    slot: 'GALLERY SLOT 03',
    caption: 'Chardham & Temple Flights',
    src: REAL_PHOTOS.chardhamTempleHeli,
    alt: 'Airlogic helicopter flying along Himalayan pilgrimage corridor',
    featured: false,
  },
  {
    slot: 'GALLERY SLOT 04',
    caption: '24/7 ICU Air Ambulance',
    src: REAL_PHOTOS.icuInterior,
    alt: 'Inside Airlogic ICU air ambulance cabin with medical setup',
    featured: false,
  },
];

function MiniServiceIcon({ type }: { type: 'jet' | 'helicopter' | 'ambulance' | 'leasing' }) {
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
  }
  if (type === 'ambulance') {
    return <HeartPulse className="w-6 h-6" aria-hidden="true" />;
  }
  return <Handshake className="w-6 h-6" aria-hidden="true" />;
}

export function AboutUsPage({ onNavigateHome }: AboutUsPageProps) {
  const [formState, setFormState] = useState<{
    name: string;
    phone: string;
    service: ServiceOption;
    from: string;
    to: string;
    date: string;
    passengers: string;
    notes: string;
  }>({
    name: '',
    phone: '',
    service: 'Private Jet Charter',
    from: '',
    to: '',
    date: '',
    passengers: '4',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState('');
  const [copied, setCopied] = useState(false);

  const defaultWaUrl = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );

  const handleAboutFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) {
      setFormError('Please enter your name and phone / WhatsApp number so our desk can respond.');
      return;
    }
    setFormError('');

    const message = [
      `Hi Airlogic, ABOUT US ENQUIRY (${formState.service}).`,
      `Name: ${formState.name.trim()}`,
      `Phone: ${formState.phone.trim()}`,
      `Route: ${formState.from.trim() || 'TBD'} → ${formState.to.trim() || 'TBD'}`,
      `Date: ${formState.date || 'Flexible'}`,
      `Flyers: ${formState.passengers || 'TBD'}`,
      formState.notes.trim() ? `Notes: ${formState.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' · ');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedText(message);
    setSubmittedUrl(waUrl);
    setCopied(false);

    // Open WhatsApp cleanly via synthetic anchor click (no window.open)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyBrief = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div id="about-us-page" className="bg-[#FFF6EC] text-[#3A0A1E]">
      {/* BLOCK 1: Creative Flight-Arc Banner — "About Us" (Sole H1) + Breadcrumb */}
      <section className="relative airlogic-plum-stage text-[#FFF6EC] overflow-hidden">
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />

        {/* Ultra-lightweight inline SVG horizon flight arc */}
        <svg
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-44 sm:h-56 pointer-events-none opacity-65"
          aria-hidden="true"
        >
          <path
            d="M -20 220 Q 340 60 660 140 T 1220 40"
            fill="none"
            stroke="#C2185B"
            strokeWidth="3"
            strokeOpacity="0.35"
          />
          <path
            d="M -20 220 Q 340 60 660 140 T 1220 40"
            fill="none"
            stroke="#F2B72A"
            strokeWidth="1.8"
            strokeDasharray="7 9"
            className="animate-flight-dash"
          />
          <circle cx="340" cy="116" r="4" fill="#F2B72A" />
          <circle cx="880" cy="116" r="4" fill="#F2B72A" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-18">
          <nav aria-label="Breadcrumb" className="mb-5">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-block -skew-x-12 bg-[#C2185B] px-4 py-1 mb-3 shadow-md">
                <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                  {BRAND.legalName}
                </span>
              </div>

              <h1 className="font-display-caps text-4xl sm:text-6xl lg:text-[66px] text-[#FFF6EC] leading-[1.01]">
                About Us
              </h1>

              <p className="mt-3 text-base sm:text-lg text-[#F9E8EF] leading-relaxed max-w-2xl">
                {BRAND.tagline} Private jet charters, helicopters, 24/7 ICU air ambulances, and aircraft leasing &amp; sales—planned transparently from our New Delhi desk.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#about-enquiry-form"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm font-extrabold hover:bg-[#FFD25A] transition-colors shadow-lg shadow-black/25 whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Quick Enquiry Form</span>
                </a>
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl border border-white/25 bg-white/8 text-[#FFF6EC] text-sm font-bold hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
                  <span>WhatsApp Flight Desk</span>
                </a>
              </div>
            </div>

            {/* Creative Miniature Aircraft-Window Portal */}
            <div className="hidden lg:flex lg:col-span-4 justify-end">
              <div className="relative w-56 h-72 rounded-[999px] p-2.5 bg-gradient-to-b from-[#F2B72A]/65 via-[#C2185B]/60 to-white/20 shadow-2xl">
                <div className="w-full h-full rounded-[999px] overflow-hidden bg-[#240512] border-4 border-[#240512] relative">
                  <RealPhoto
                    src={REAL_PHOTOS.heroApronBlueHour}
                    alt="Airlogic private aircraft seen through a cabin window silhouette"
                    className="w-full h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#240512]/90 via-[#240512]/30 to-transparent px-4 pb-5 pt-10 text-center">
                    <p className="text-[11px] font-extrabold text-[#FFD25A] tracking-widest uppercase">
                      DEL · INDIA
                    </p>
                    <p className="text-xs text-white font-semibold mt-0.5">
                      24/7 Flight Desk
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 2: Creative Boarding-Pass Frame Intro — Photo Slot + Heading + 2 Short Paragraphs */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

            {/* Heading + Exactly 2 Short Paragraphs + Clean Ticket Metadata Line */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3 text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                <Compass className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                <span>Who We Are</span>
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
                arranges private jets, helicopters, 24/7 ICU air ambulances, and aircraft leasing &amp; sales across India. Every charter is matched directly with DGCA-licensed operators so you get accurate availability rather than vague promises.
              </p>

              <p className="text-base text-[#5B3A47] leading-relaxed">
                Whether you are planning a multi-city corporate day, a wedding helicopter arrival, a Chardham pilgrimage, or an urgent hospital transfer, our desk keeps communication simple—honest route guidance, one clear written quote, and calm ground-to-air coordination from start to finish.
              </p>

              {/* Lightweight Boarding-Pass Micro Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dashed border-[#C2185B]/30 text-xs sm:text-sm font-semibold text-[#3A0A1E]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                  <span>New Delhi Base</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                  <span>DGCA-Licensed Operators</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </span>
              </div>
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

                  {/* Subtle dashed ticket perforation divider */}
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

      {/* BLOCK 4: Creative "Our Promise" — 3 High-Contrast Aviation Commitment Cards */}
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

          {/* Creative Asymmetric 6-Col Grid: 2 Wide Cards on Top, 3 Cards Below */}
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

      {/* BLOCK 8: Team — 3 Creative Cabin-Window Placeholder Cards (Zero Invented Bios) */}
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
              Replace these three placeholder cards with verified team portraits, names, and designations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_PLACEHOLDERS.map((member) => (
              <article
                key={member.id}
                className="group rounded-3xl bg-white border border-[#F0D6E0] p-6 flex flex-col items-center text-center hover:-translate-y-1 hover:border-[#C2185B]/45 hover:shadow-xl transition-all duration-300"
              >
                {/* Cabin-Window Portrait Frame Placeholder */}
                <div className="relative w-36 h-44 rounded-[999px] p-1.5 bg-gradient-to-b from-[#F2B72A]/60 via-[#C2185B]/50 to-[#3A0A1E]/40">
                  <div className="w-full h-full rounded-[999px] bg-[#3A0A1E] flex flex-col items-center justify-center p-4 text-[#F0C5D6]">
                    <UserRound
                      className="w-10 h-10 text-[#F2B72A] group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                    <span className="mt-2 text-[10px] font-extrabold text-[#FFD25A] tracking-wider uppercase leading-tight">
                      {member.slotLabel}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-[11px] font-extrabold text-[#C2185B]/75 tracking-widest uppercase tabular-nums">
                  {member.seatCode}
                </p>
                <h3 className="mt-1 font-heading text-lg font-extrabold text-[#3A0A1E]">
                  {member.name}
                </h3>
                <p className="text-xs font-bold text-[#C2185B] mt-0.5">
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

      {/* BLOCK 9: Google Rating Badge (Placeholder) + Creative Asymmetric Gallery Slots */}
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

          {/* Asymmetric 12-Col Gallery Mosaic (1 Featured + 3 Balanced Slots) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
            {ABOUT_GALLERY_SLOTS.map((item, idx) => (
              <figure
                key={item.slot}
                className={`group relative rounded-3xl overflow-hidden border border-[#F0D6E0] bg-[#3A0A1E] shadow-xs ${
                  idx === 0
                    ? 'md:col-span-6 aspect-[16/10]'
                    : idx === 1
                    ? 'md:col-span-6 aspect-[16/10]'
                    : 'md:col-span-6 aspect-[16/10]'
                }`}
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

      {/* BLOCK 10: Dark CTA Banner with Boarding-Pass Enquiry Form + WhatsApp & Call Buttons */}
      <section
        id="about-enquiry-form"
        className="scroll-mt-24 py-14 sm:py-22 bg-[#FFF6EC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl airlogic-plum-stage text-[#FFF6EC] p-6 sm:p-10 lg:p-12 overflow-hidden border border-[#6B0D32] shadow-2xl">
            <div
              className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Dark CTA Banner Copy + Instant WhatsApp & Call Buttons */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="inline-block -skew-x-12 bg-[#C2185B] px-3.5 py-1">
                    <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                      24/7 Flight Desk
                    </span>
                  </div>
                  <h2 className="mt-4 font-display-caps text-3xl sm:text-5xl text-white leading-[1.04]">
                    Tell us your route. Get one clear written quote.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                    Fill the quick boarding-pass form beside this—or reach our New Delhi team right now on WhatsApp or phone. For helicopter charters,{' '}
                    {BRAND.helicopterNotice.toLowerCase()}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={defaultWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-xl bg-[#178545] text-white font-bold text-sm sm:text-base hover:bg-[#136E39] transition-colors shadow-lg whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp {BRAND.whatsappDisplay}</span>
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] font-extrabold text-sm sm:text-base hover:bg-[#FFD25A] transition-colors shadow-lg whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 text-xs text-[#F0C5D6] space-y-1.5">
                  <p className="font-bold text-white">{BRAND.legalName}</p>
                  <p>{BRAND.address}</p>
                </div>
              </div>

              {/* Right: Creative Lightweight Boarding-Pass Enquiry Form */}
              <div className="lg:col-span-7 rounded-3xl bg-[#FFF6EC] text-[#3A0A1E] border border-[#F0D6E0] shadow-2xl overflow-hidden">
                {/* Boarding Pass Header Strip */}
                <div className="bg-[#3A0A1E] text-[#FFF6EC] px-6 py-4 flex items-center justify-between gap-3 border-b border-dashed border-[#F2B72A]/45">
                  <div className="flex items-center gap-2.5">
                    <Plane className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
                    <span className="font-heading text-sm font-extrabold tracking-wide">
                      Quick Charter &amp; Enquiry Form
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#FFD25A] uppercase tracking-wider">
                    Written Quote Desk
                  </span>
                </div>

                <form
                  onSubmit={handleAboutFormSubmit}
                  noValidate
                  className="p-5 sm:p-7 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="about-name"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="about-name"
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] placeholder:text-[#5B3A47]/60 focus:border-[#C2185B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="about-phone"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="about-phone"
                        type="text"
                        inputMode="tel"
                        required
                        placeholder="e.g. +91 98XXX XXXXX"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] placeholder:text-[#5B3A47]/60 focus:border-[#C2185B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="about-from"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        From City / Airport
                      </label>
                      <input
                        id="about-from"
                        type="text"
                        placeholder="e.g. New Delhi"
                        value={formState.from}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, from: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] placeholder:text-[#5B3A47]/60 focus:border-[#C2185B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="about-to"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        To City / Venue / Shrine
                      </label>
                      <input
                        id="about-to"
                        type="text"
                        placeholder="e.g. Udaipur / Chardham"
                        value={formState.to}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, to: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] placeholder:text-[#5B3A47]/60 focus:border-[#C2185B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="about-service"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        Service Type
                      </label>
                      <select
                        id="about-service"
                        value={formState.service}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            service: e.target.value as ServiceOption,
                          }))
                        }
                        className="w-full min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] focus:border-[#C2185B]"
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
                        htmlFor="about-date"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#C2185B]" aria-hidden="true" />
                          <span>Travel Date</span>
                        </span>
                      </label>
                      <input
                        id="about-date"
                        type="date"
                        value={formState.date}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, date: e.target.value }))
                        }
                        className="w-full min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] focus:border-[#C2185B] tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="about-passengers"
                        className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#C2185B]" aria-hidden="true" />
                          <span>Passengers</span>
                        </span>
                      </label>
                      <input
                        id="about-passengers"
                        type="number"
                        min={1}
                        max={50}
                        value={formState.passengers}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            passengers: e.target.value,
                          }))
                        }
                        className="w-full min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] focus:border-[#C2185B] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="about-notes"
                      className="block text-xs font-extrabold text-[#3A0A1E] mb-1.5"
                    >
                      Trip Details (Optional)
                    </label>
                    <textarea
                      id="about-notes"
                      rows={2}
                      placeholder="Same-day return, wedding entry, patient transfer, or aircraft leasing requirement..."
                      value={formState.notes}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#F0D6E0] text-sm text-[#3A0A1E] placeholder:text-[#5B3A47]/60 focus:border-[#C2185B] resize-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-bold text-[#C2185B] bg-[#F9E8EF] border border-[#C2185B]/30 rounded-xl px-3.5 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-[#5B3A47]">
                      Opens WhatsApp pre-filled with your trip for a written quote.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#C2185B] text-white text-sm font-extrabold hover:bg-[#3A0A1E] transition-colors shadow-md cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#FFD25A]" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                    </button>
                  </div>

                  {/* Inline Confirmation Preview (accessible fallback if popup blocked) */}
                  {submittedUrl && (
                    <div className="mt-3 rounded-2xl bg-[#F9E8EF] border border-[#C2185B]/30 p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#3A0A1E]">
                        <CheckCircle2
                          className="w-4 h-4 text-[#178545] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Enquiry prepared for Airlogic WhatsApp Desk</span>
                      </div>
                      <p className="text-xs text-[#5B3A47] break-words leading-relaxed">
                        {submittedText}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#178545] text-white text-xs font-bold hover:bg-[#136E39] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Open WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white border border-[#F0D6E0] text-[#3A0A1E] text-xs font-bold hover:bg-[#FFF6EC] transition-colors cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5 text-[#C2185B]" aria-hidden="true" />
                          <span>{copied ? 'Copied!' : 'Copy Details'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
