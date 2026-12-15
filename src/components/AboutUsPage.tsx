import {
  ArrowRight,
  Check,
  FileText,
  Handshake,
  HeartPulse,
  Image as ImageIcon,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  UserRound,
} from 'lucide-react';
import {
  BRAND,
  GOOGLE_RATING_PLACEHOLDER,
  HOW_IT_WORKS_STEPS,
  REAL_PHOTOS,
  buildWhatsAppUrl,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';
import { AnimatedStatDisplay, AnimatedStepNumber } from './AnimatedNumbers';

interface AboutUsPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const WHAT_WE_DO_CARDS = [
  {
    id: 'jet',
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
    title: 'One Clear Written Quote',
    description:
      'No vague verbal estimates or surprise add-ons. Every quote spells out aircraft category, flying hours, positioning, airport or helipad fees, standby terms, and GST before you confirm.',
    icon: FileText,
  },
  {
    title: 'Safety First, Every Flight',
    description:
      'We work exclusively with DGCA-licensed operators and back the captain’s weather and operational judgement on every metro strip, mountain corridor, and temporary helipad.',
    icon: ShieldCheck,
  },
  {
    title: 'Direct 24/7 WhatsApp Support',
    description:
      'Skip call-centre scripts. Message or call our New Delhi flight desk directly for route checks, timing changes, ground cars, wedding slots, or urgent medical transfers.',
    icon: MessageCircle,
  },
];

const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'DGCA-Licensed Operators Only',
    description:
      'Every jet, turboprop, and helicopter is arranged through verified Indian non-scheduled operators with current maintenance release.',
  },
  {
    number: '02',
    title: 'Honest Route & Timing Advice',
    description:
      'We check real aircraft position, airport watch hours, and helipad feasibility upfront—never promising slots that cannot be cleared.',
  },
  {
    number: '03',
    title: 'Transparent Written Breakdown',
    description:
      'Flying hours, handling fees, crew standby, and applicable taxes are itemized clearly in writing before any payment is requested.',
  },
  {
    number: '04',
    title: 'Pan-India & Regional Reach',
    description:
      'Access major metros, smaller regional airstrips, Himalayan pilgrimage pads, and hospital transfers from one responsive flight desk.',
  },
  {
    number: '05',
    title: 'Discreet End-to-End Handling',
    description:
      'Private terminal boarding, calm ground coordination, and respectful privacy for families, executives, political tours, and medical transfers.',
  },
];

const SAFETY_POINTS = [
  'All flights are operated by DGCA-licensed Indian Non-Scheduled Operator Permit (NSOP) holders.',
  'Aircraft maintenance status, crew duty-time limits, and insurance documentation are verified prior to dispatch.',
  'Weather go/no-go decisions rest strictly with the Pilot-in-Command and Air Traffic Control—especially on mountain and Chardham corridors.',
  'Temporary wedding, resort, and event helipads require advance site feasibility checks and local district clearances (please share dates at least 15 days ahead).',
  'Clear written rescheduling and refund terms are shared upfront in every quote before booking confirmation.',
];

const TEAM_PLACEHOLDERS = [
  {
    id: 'team-1',
    slotLabel: '[TEAM PHOTO SLOT 01]',
    name: '[Team Member Name]',
    role: '[Founder / Flight Operations]',
    bio: '[ADD VERIFIED BIO] — Replace with a short 1–2 line summary covering aviation background and operational responsibilities.',
  },
  {
    id: 'team-2',
    slotLabel: '[TEAM PHOTO SLOT 02]',
    name: '[Team Member Name]',
    role: '[Charter & Client Desk Lead]',
    bio: '[ADD VERIFIED BIO] — Replace with a short 1–2 line summary covering charter quoting, scheduling, and client coordination.',
  },
  {
    id: 'team-3',
    slotLabel: '[TEAM PHOTO SLOT 03]',
    name: '[Team Member Name]',
    role: '[Air Ambulance / Permits Coordinator]',
    bio: '[ADD VERIFIED BIO] — Replace with a short 1–2 line summary covering medical transfers, helipad permissions, and ground handling.',
  },
];

const ABOUT_GALLERY_SLOTS = [
  {
    slot: 'Gallery Slot 01',
    caption: 'Private Jet Apron Operations',
    src: REAL_PHOTOS.heroApronBlueHour,
    alt: 'Airlogic private charter aircraft on apron at dusk',
  },
  {
    slot: 'Gallery Slot 02',
    caption: 'Bell 407 Wedding Helicopter',
    src: REAL_PHOTOS.weddingBell407,
    alt: 'Airlogic Bell 407 wedding helicopter on helipad',
  },
  {
    slot: 'Gallery Slot 03',
    caption: 'Chardham & Temple Charter',
    src: REAL_PHOTOS.chardhamTempleHeli,
    alt: 'Airlogic helicopter flying along Himalayan pilgrimage corridor',
  },
  {
    slot: 'Gallery Slot 04',
    caption: '24/7 ICU Air Ambulance',
    src: REAL_PHOTOS.icuInterior,
    alt: 'Inside Airlogic ICU air ambulance cabin with medical setup',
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
  const defaultWaUrl = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );

  return (
    <div id="about-us-page" className="bg-[#FFF6EC] text-[#3A0A1E]">
      {/* BLOCK 1: Banner — "About Us" (Sole H1) + Breadcrumb */}
      <section className="relative airlogic-plum-stage text-[#FFF6EC] overflow-hidden">
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-18">
          <nav aria-label="Breadcrumb" className="mb-4">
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

          <div className="max-w-3xl">
            <div className="inline-block -skew-x-12 bg-[#C2185B] px-3.5 py-1 mb-3">
              <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                {BRAND.name} · New Delhi
              </span>
            </div>
            <h1 className="font-display-caps text-4xl sm:text-6xl text-[#FFF6EC] leading-[1.02]">
              About Us
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#F9E8EF] leading-relaxed max-w-2xl">
              {BRAND.tagline} Private jet charters, helicopter charters, 24/7 air ambulances, and aircraft leasing &amp; sales coordinated with honesty across India.
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 2: Intro — Photo Slot + Heading + 2 Short Paragraphs */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Clearly marked Photo Slot (pre-populated with verified Airlogic team/aircraft photo) */}
            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-[#F0D6E0] bg-[#3A0A1E] shadow-xl">
                <RealPhoto
                  src={REAL_PHOTOS.teamAndAircraft}
                  alt="Airlogic Aviation operations team beside private charter aircraft"
                  className="w-full h-full"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A0A1E]/95 via-[#3A0A1E]/55 to-transparent px-4 pb-3 pt-8 flex items-center justify-between gap-2 text-xs text-[#FFF6EC]">
                  <span className="font-bold">Airlogic Operations · New Delhi</span>
                  <span className="text-[#FFD25A] font-medium">[INTRO PHOTO SLOT]</span>
                </figcaption>
              </div>
            </figure>

            {/* Heading + Exactly 2 Short Paragraphs */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-extrabold text-[#C2185B]">Who We Are</p>
              <h2 className="font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Practical private aviation planned without guesswork
              </h2>

              <p className="text-base text-[#5B3A47] leading-relaxed">
                Headquartered in New Delhi, <strong className="text-[#3A0A1E] font-bold">{BRAND.legalName}</strong> arranges private jets, helicopters, 24/7 ICU air ambulances, and aircraft leasing &amp; sales across India. Every charter is matched directly with DGCA-licensed operators so you get accurate availability rather than vague promises.
              </p>

              <p className="text-base text-[#5B3A47] leading-relaxed">
                Whether you are planning a multi-city corporate day, a wedding helicopter arrival, a Chardham pilgrimage, or an urgent hospital transfer, our desk keeps communication simple—honest route guidance, one clear written quote, and calm ground-to-air coordination from start to finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 3: What We Do — 4 Service Cards (Jet, Helicopter, Air Ambulance, Leasing & Sales) */}
      <section className="py-14 sm:py-20 bg-[#F9E8EF] border-y border-[#F0D6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#C2185B]">What We Do</p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
              Four core aviation services across India
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO_CARDS.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl bg-white border border-[#F0D6E0] p-6 hover:-translate-y-1 hover:border-[#C2185B]/50 hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading text-lg font-extrabold text-[#3A0A1E] group-hover:text-[#C2185B] transition-colors">
                      {service.title}
                    </h3>
                    <div
                      className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center border border-[#3A0A1E]/30 bg-[#FFF6EC] text-[#3A0A1E] transition-all duration-300 group-hover:bg-[#C2185B] group-hover:border-[#C2185B] group-hover:text-[#FFF6EC] group-hover:scale-110 group-hover:rotate-6"
                      aria-hidden="true"
                    >
                      <MiniServiceIcon type={service.icon} />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#5B3A47] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0D6E0]">
                  <a
                    href={service.href}
                    target={service.external ? '_blank' : undefined}
                    rel={service.external ? 'noopener noreferrer' : undefined}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#3A0A1E] text-[#FFF6EC] text-sm font-bold group-hover:bg-[#C2185B] transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#F2B72A] shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 4: Our Promise — 3 Cards (Written Quote, Safety First, WhatsApp Support) */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#C2185B]">Our Promise</p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
              Three commitments on every trip
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {OUR_PROMISE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group rounded-2xl bg-white border border-[#F0D6E0] p-6 sm:p-7 hover:border-[#C2185B]/45 hover:shadow-lg transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-2xl bg-[#3A0A1E] text-[#F2B72A] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#C2185B] group-hover:text-white"
                    aria-hidden="true"
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-extrabold text-[#3A0A1E]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5B3A47] leading-relaxed">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOCK 5: Why Choose Us — 5 Numbered Cards */}
      <section className="relative py-14 sm:py-20 airlogic-plum-stage text-[#FFF6EC] overflow-hidden">
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#F2B72A]">Why Choose Us</p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.05]">
              Five reasons flyers trust Airlogic Aviation
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => (
              <article
                key={item.number}
                className={`group rounded-2xl bg-[#240512]/85 backdrop-blur-md border border-white/14 p-6 hover:border-[#F2B72A]/55 transition-all ${
                  idx === 3 ? 'lg:col-span-1' : ''
                }`}
              >
                <AnimatedStepNumber
                  value={item.number}
                  delayMs={idx * 90}
                  variant="rani"
                />
                <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#F0C5D6] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 6: How We Work — 5 WhatsApp Steps */}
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
              Keep your route check, written quote, passenger manifest, and crew details cleanly in one WhatsApp thread.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="group rounded-2xl bg-white border border-[#F0D6E0] p-5 flex flex-col justify-between hover:border-[#C2185B]/45 hover:shadow-md transition-all"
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

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F9E8EF] border border-[#F0D6E0] px-5 py-4">
            <p className="text-sm text-[#3A0A1E] font-medium">
              Planning a wedding or Chardham helicopter?{' '}
              <strong className="font-bold">{BRAND.helicopterNotice}</strong>
            </p>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Start on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* BLOCK 7: Safety and Compliance */}
      <section className="py-14 sm:py-20 bg-[#F9E8EF] border-y border-[#F0D6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-extrabold text-[#C2185B]">
                Safety &amp; Compliance
              </p>
              <h2 className="font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                No shortcuts on airworthiness, crew, or weather
              </h2>
              <p className="text-base text-[#5B3A47] leading-relaxed">
                Aviation safety is built on checklists and regulatory discipline—not marketing slogans. Here is what our flight desk verifies before every charter departs.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#F0D6E0] p-6 sm:p-8 shadow-xs">
              <ul className="space-y-4">
                {SAFETY_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#3A0A1E] leading-relaxed"
                  >
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F9E8EF] text-[#C2185B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Check className="w-4 h-4" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 8: Team — 3 Placeholder Cards (Zero Invented Bios) */}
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
                className="rounded-2xl bg-white border border-[#F0D6E0] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#3A0A1E] text-[#F0C5D6] flex flex-col items-center justify-center p-6 text-center border-b border-[#F0D6E0]">
                  <div className="w-16 h-16 rounded-full bg-white/10 border border-[#F2B72A]/45 flex items-center justify-center text-[#F2B72A]">
                    <UserRound className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-xs font-extrabold tracking-wider text-[#FFD25A] uppercase">
                    {member.slotLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#F0C5D6]/80">
                    Recommended portrait: 800 × 600 px
                  </p>
                </div>

                <div className="p-6 flex-1">
                  <h3 className="font-heading text-lg font-extrabold text-[#3A0A1E]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[#C2185B] mt-0.5">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-[#5B3A47] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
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
                Reviews &amp; Operations Gallery
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Verified Google rating &amp; flight snapshots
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
                    aria-label="Placeholder five star graphic"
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

          {/* 4 Structured Gallery Slots */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_GALLERY_SLOTS.map((item) => (
              <figure
                key={item.slot}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#F0D6E0] bg-[#3A0A1E]"
              >
                <RealPhoto
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A0A1E]/95 via-[#3A0A1E]/55 to-transparent px-3.5 pb-3 pt-8 text-xs text-[#FFF6EC]">
                  <p className="font-bold">{item.caption}</p>
                  <p className="text-[11px] text-[#FFD25A] inline-flex items-center gap-1 mt-0.5">
                    <ImageIcon className="w-3 h-3" aria-hidden="true" />
                    <span>[{item.slot.toUpperCase()}]</span>
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 10: Dark CTA Banner with WhatsApp and Call Buttons */}
      <section className="py-14 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl airlogic-plum-stage text-[#FFF6EC] p-7 sm:p-10 lg:p-12 overflow-hidden border border-[#6B0D32] shadow-2xl">
            <div
              className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-sm font-extrabold text-[#F2B72A]">
                  {BRAND.tagline}
                </p>
                <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-white leading-[1.05]">
                  Tell us your route. Get one clear written quote.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                  Message our New Delhi desk on WhatsApp or call directly for private jets, helicopters, air ambulances, or aircraft advisory. For helicopter charters, {BRAND.helicopterNotice.toLowerCase()}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-xl bg-[#178545] text-white font-bold text-sm sm:text-base hover:bg-[#136E39] transition-colors whitespace-nowrap shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Your Trip</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] font-extrabold text-sm sm:text-base hover:bg-[#FFD25A] transition-colors whitespace-nowrap shadow-lg"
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
