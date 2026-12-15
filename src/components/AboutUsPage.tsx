import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Eye,
  HeartPulse,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  BRAND,
  PLACEHOLDER_STATS,
  REAL_PHOTOS,
  buildWhatsAppUrl,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';
import { AnimatedStatDisplay, AnimatedStepNumber } from './AnimatedNumbers';

interface AboutUsPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const SAFETY_STANDARDS = [
  {
    number: '01',
    title: 'DGCA-Licensed NSOP Operators Only',
    description:
      'Every jet, turboprop, and helicopter is sourced exclusively through verified DGCA-approved Indian non-scheduled operators with current airworthiness release.',
  },
  {
    number: '02',
    title: 'Captain-First Weather Discipline',
    description:
      'On Himalayan pilgrimage corridors like Chardham and temporary wedding helipads, safety minimums and ATC advisories always override commercial pressure.',
  },
  {
    number: '03',
    title: 'Pre-Flight Helipad & Slot Verification',
    description:
      'Before you confirm, our flight desk checks aircraft tail availability, runway length, watch-hour extensions, and local district helipad clearances.',
  },
  {
    number: '04',
    title: 'Direct 24/7 Human Flight Following',
    description:
      'No call-centre queues. From initial WhatsApp enquiry to tarmac handover and post-flight debrief, you stay in direct touch with our New Delhi operations desk.',
  },
];

const OPERATIONAL_PROMISES = [
  {
    step: '01',
    title: 'Honest Feasibility First',
    description:
      'We verify real aircraft positioning, realistic departure windows, and permit timelines before quoting—never promising slots that cannot be cleared.',
  },
  {
    step: '02',
    title: 'One Clear Written Quote',
    description:
      'Every estimate lists aircraft type, flying hours, positioning legs, airport or helipad handling, crew standby terms, and GST in plain writing.',
  },
  {
    step: '03',
    title: 'End-to-End Ground Coordination',
    description:
      'From VIP tarmac cars and hotel transfers to hospital-to-hospital ground ambulances for ICU transfers, every ground leg is aligned with your flight.',
  },
  {
    step: '04',
    title: 'Discreet, Calm Execution',
    description:
      'Whether hosting corporate boards, multi-generational wedding families, or high-security election campaign tours, passenger privacy is protected throughout.',
  },
];

const CAPABILITY_PILLARS = [
  {
    title: 'Private Charters & Special Missions',
    subtitle: 'Jets, Helicopters & Pilgrimage',
    points: [
      'Private Jet Charter for corporate, family & multi-city travel',
      'Helicopter Service for weddings, baraat entries, vidaai & site visits',
      'Pilgrimage Charter for Chardham Yatra & sacred temples',
      'Private jets & helicopters for political campaign tours',
    ],
  },
  {
    title: 'Critical Care & Urgent Logistics',
    subtitle: '24/7 Medical & Cargo Readiness',
    points: [
      'ICU-equipped Air Ambulance with doctor & paramedic crew',
      'Bed-to-bed hospital handover and ground ambulance coordination',
      'Time-critical Air Cargo charters for urgent equipment & pharma',
      '24/7 rapid-response dispatch directly from New Delhi',
    ],
  },
  {
    title: 'Operations, Permits & Fleet Advisory',
    subtitle: 'Complete Aviation Lifecycle Support',
    points: [
      'Ground Handling & Landing / Overfly Permits across India',
      'Turnkey Aircraft Management & Aviation Consultancy',
      'Sales & Purchase Of Aircraft & Pre-Purchase Inspections',
      'Leasing Of Jet & Charter Services (dry, wet & block-hour)',
    ],
  },
];

function TinyPlaneBullet() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="w-4 h-4 shrink-0 mt-0.5 text-[#C2185B]"
    >
      <path
        d="M21 12L13.6 9.7L9.5 3.6H7.6L9.4 9.7L5 10.4L3.4 8.1H2.2L3.2 12L2.2 15.9H3.4L5 13.6L9.4 14.3L7.6 20.4H9.5L13.6 14.3L21 12Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AboutUsPage({ onNavigateHome }: AboutUsPageProps) {
  const aboutWhatsAppUrl = buildWhatsAppUrl(
    'Hi Airlogic, I read about Airlogic Aviation and would like to discuss a charter or aviation requirement.'
  );

  return (
    <div id="about-page-top" className="bg-[#FFF6EC] text-[#3A0A1E]">
      {/* 1. Cinematic Royal Plum Hero */}
      <section className="relative airlogic-plum-stage text-[#FFF6EC] overflow-hidden">
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />

        {/* Subtle dusk apron backdrop blended into plum */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          aria-hidden="true"
        >
          <img
            src={REAL_PHOTOS.heroApronBlueHour}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#240512] via-[#3A0A1E]/90 to-[#240512]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
          {/* Breadcrumb Return Bar */}
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F0C5D6] mb-8">
            <button
              type="button"
              onClick={() => onNavigateHome('home')}
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[#F2B72A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#FFD25A] font-bold">About Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Editorial Brand Proposition */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block -skew-x-12 bg-[#C2185B] px-4 py-1.5 shadow-md">
                <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                  About Airlogic Aviation
                </span>
              </div>

              <h1 className="font-display-caps text-4xl sm:text-6xl lg:text-[64px] text-[#FFF6EC] leading-[1.01] tracking-wide">
                Flown with care.{' '}
                <span className="text-[#F2B72A]">Planned with honesty.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#F9E8EF] leading-relaxed max-w-2xl">
                Headquartered in New Delhi,{' '}
                <strong className="text-white font-bold">{BRAND.legalName}</strong>{' '}
                brings pilot-led operational discipline to private jet charters, helicopter services, 24/7 ICU air ambulances, flight permits, aircraft management, and fleet advisory across India.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#F0C5D6] font-medium">
                <span>DGCA-Licensed Operators</span>
                <span aria-hidden="true" className="text-[#F2B72A]">
                  ·
                </span>
                <span>One Written All-In Quote</span>
                <span aria-hidden="true" className="text-[#F2B72A]">
                  ·
                </span>
                <span>24/7 Direct New Delhi Desk</span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={aboutWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] font-extrabold text-sm sm:text-base hover:bg-[#FFD25A] transition-colors shadow-xl shadow-black/25 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Our Flight Desk</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigateHome('quick-enquiry')}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-xl border border-white/25 bg-white/8 text-[#FFF6EC] font-bold text-sm sm:text-base hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Request a Quick Quote</span>
                  <ArrowRight className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Asymmetric Real Operations Photo Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#240512] shadow-2xl">
                <div className="aspect-[4/3] w-full">
                  <RealPhoto
                    src={REAL_PHOTOS.teamAndAircraft}
                    alt="Airlogic Aviation operations team standing beside charter aircraft on tarmac"
                    className="w-full h-full"
                  />
                </div>
                <div className="p-5 bg-[#240512]/95 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                      New Delhi Flight Desk
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Real aircraft · Verified crew · Direct coordination
                    </p>
                  </div>
                  <ShieldCheck
                    className="w-7 h-7 text-[#F2B72A] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated Key Numbers Band (Honest Placeholders Preserved) */}
      <section className="bg-[#F9E8EF] border-b border-[#F0D6E0] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PLACEHOLDER_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white border border-[#F0D6E0] p-5 sm:p-6 shadow-xs hover:border-[#C2185B]/45 transition-all"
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

      {/* 3. Our Story & Founder Leadership — Capt. Manish Dhiman */}
      <section className="py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Founder Portrait Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#3A0A1E] text-[#FFF6EC] border border-[#6B0D32] overflow-hidden shadow-2xl">
                <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#240512]">
                  <RealPhoto
                    src={REAL_PHOTOS.founderPortrait}
                    alt="Capt. Manish Dhiman, Founder and Director of Airlogic Aviation"
                    objectPosition="center top"
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div>
                    <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                      Founder &amp; Director
                    </p>
                    <h2 className="font-display-caps text-3xl text-white mt-0.5">
                      Capt. Manish Dhiman
                    </h2>
                  </div>
                  <blockquote className="text-sm text-[#F9E8EF] leading-relaxed">
                    “Private aviation should never feel uncertain or opaque. Whether a family is planning a Chardham pilgrimage, a wedding helicopter entry, a multi-city board tour, or an urgent ICU air ambulance, they deserve straight answers, verified safety, and one clear written quote.”
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Right: Authentic Brand Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-block -skew-x-12 bg-[#C2185B] px-3.5 py-1">
                  <span className="block skew-x-12 text-xs font-extrabold tracking-widest text-[#FFF6EC] uppercase">
                    Our Story
                  </span>
                </div>
                <h2 className="mt-4 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                  Built by aviators to make private flying clear and trustworthy
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#5B3A47] leading-relaxed">
                <p>
                  Chartering a private aircraft in India often comes with unnecessary friction—vague verbal estimates, unclear positioning costs, unrealistic weather promises on Himalayan routes, or frantic last-minute scrambling when every minute counts.
                </p>
                <p>
                  <strong className="text-[#3A0A1E] font-bold">{BRAND.legalName}</strong>{' '}
                  was founded to replace guesswork with real aviation clarity. Operating directly from our New Delhi desk, we work alongside DGCA-licensed operators, flight crews, airport handling teams, and critical-care doctors so every leg of your trip is verified before departure.
                </p>
                <p>
                  From intimate wedding baraat helicopter arrivals and elder-friendly Chardham itineraries to discreet election campaign schedules, air cargo, landing permits, and pre-purchase aircraft inspections, our rule stays the same:{' '}
                  <strong className="text-[#3A0A1E] font-bold">
                    say what is genuinely possible, put every number in writing, and never compromise on safety.
                  </strong>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#F9E8EF] border border-[#F0D6E0] p-5">
                  <p className="text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                    Headquarters
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#3A0A1E] leading-snug">
                    {BRAND.address}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F9E8EF] border border-[#F0D6E0] p-5">
                  <p className="text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                    Direct Flight Desk
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#3A0A1E] tabular-nums">
                    Call {BRAND.phoneDisplay} · WhatsApp {BRAND.whatsappDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Mission, Vision & Safety Pillars (Royal Plum Stage with Hover Icon Color-Flip) */}
      <section className="relative py-16 sm:py-24 airlogic-plum-stage text-[#FFF6EC] overflow-hidden">
        <div
          className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="group rounded-3xl bg-[#240512]/85 backdrop-blur-md border border-white/15 p-7 sm:p-9 hover:border-[#F2B72A]/55 transition-all duration-300">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                    Our Mission
                  </p>
                  <h2 className="mt-1 font-display-caps text-3xl text-white">
                    Calm, verifiable private flying
                  </h2>
                </div>
                <div
                  className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center border border-[#F2B72A]/45 bg-white/8 text-[#F2B72A] transition-all duration-300 group-hover:bg-[#C2185B] group-hover:border-[#C2185B] group-hover:text-white group-hover:scale-110 group-hover:rotate-6"
                  aria-hidden="true"
                >
                  <Target className="w-6 h-6" />
                </div>
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                To deliver safe, punctual, and honestly quoted private aviation solutions across India—combining licensed aircraft access, careful route planning, and attentive human support for every passenger, family, and medical team we serve.
              </p>
            </article>

            <article className="group rounded-3xl bg-[#240512]/85 backdrop-blur-md border border-white/15 p-7 sm:p-9 hover:border-[#F2B72A]/55 transition-all duration-300">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                    Our Vision
                  </p>
                  <h2 className="mt-1 font-display-caps text-3xl text-white">
                    India’s most trusted aviation partner
                  </h2>
                </div>
                <div
                  className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center border border-[#F2B72A]/45 bg-white/8 text-[#F2B72A] transition-all duration-300 group-hover:bg-[#C2185B] group-hover:border-[#C2185B] group-hover:text-white group-hover:scale-110 group-hover:rotate-6"
                  aria-hidden="true"
                >
                  <Eye className="w-6 h-6" />
                </div>
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#F9E8EF] leading-relaxed">
                To set the standard for transparency and operational reliability in Indian general aviation—spanning on-demand charters, pilgrimage helicopters, 24/7 air ambulances, aircraft management, permits, leasing, and acquisitions.
              </p>
            </article>
          </div>

          {/* 4 Numbered Safety Standards */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-extrabold text-[#F2B72A]">
                Non-Negotiable Safety Standards
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.05]">
                How we protect every flight
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SAFETY_STANDARDS.map((item, idx) => (
                <div
                  key={item.number}
                  className="group rounded-2xl bg-white/6 backdrop-blur-md border border-white/12 p-6 hover:bg-white/10 hover:border-[#F2B72A]/50 transition-all"
                >
                  <AnimatedStepNumber
                    value={item.number}
                    delayMs={idx * 95}
                    variant="rani"
                  />
                  <h3 className="mt-4 font-heading text-lg font-extrabold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#F0C5D6] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Inside Every Airlogic Mission (Operational Process + Real Photos) */}
      <section className="py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-extrabold text-[#C2185B]">
                  The Airlogic Way
                </p>
                <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                  How every charter is planned from start to touchdown
                </h2>
                <p className="mt-3 text-base text-[#5B3A47] leading-relaxed">
                  Whether it is a 45-minute helicopter hop or a complex multi-sector corporate tour, our team follows a disciplined four-part operating checklist.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-[#F0D6E0] aspect-[4/3] bg-[#3A0A1E]">
                  <RealPhoto
                    src={REAL_PHOTOS.aircraftCrewVerified}
                    alt="Airlogic verified crew and aircraft on ramp"
                    className="w-full h-full"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#F0D6E0] aspect-[4/3] bg-[#3A0A1E]">
                  <RealPhoto
                    src={REAL_PHOTOS.icuInterior}
                    alt="Airlogic ICU air ambulance cabin with critical-care team"
                    className="w-full h-full"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#F9E8EF] border border-[#F0D6E0] p-5 flex items-start gap-3.5">
                <HeartPulse
                  className="w-6 h-6 text-[#C2185B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-extrabold text-[#3A0A1E]">
                    24/7 Urgent Air Ambulance &amp; Charter Desk
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#5B3A47] leading-relaxed">
                    For helicopter weddings and Chardham Yatra, {BRAND.helicopterNotice.toLowerCase()} For urgent medical transfers, call us anytime day or night.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {OPERATIONAL_PROMISES.map((item, idx) => (
                <div
                  key={item.step}
                  className="group rounded-2xl bg-white border border-[#F0D6E0] p-5 sm:p-6 flex items-start gap-4 hover:border-[#C2185B]/45 hover:shadow-lg transition-all"
                >
                  <AnimatedStepNumber
                    value={item.step}
                    delayMs={idx * 95}
                    variant="plum"
                  />
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#3A0A1E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5B3A47] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full Spectrum of Aviation Capabilities (Linking cleanly to the 12 Services) */}
      <section className="py-16 sm:py-24 bg-[#F9E8EF] border-y border-[#F0D6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">
                End-to-End Aviation Desk
              </p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Twelve specialized services under one roof
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateHome('what-we-offer')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[#3A0A1E] text-[#FFF6EC] text-sm font-extrabold hover:bg-[#C2185B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore All 12 Services</span>
              <ArrowRight className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="group rounded-2xl bg-white border border-[#F0D6E0] p-6 sm:p-7 flex flex-col justify-between hover:border-[#C2185B]/45 hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                      {pillar.subtitle}
                    </p>
                    <div
                      className="w-10 h-10 rounded-full border border-[#3A0A1E]/25 bg-[#FFF6EC] text-[#3A0A1E] flex items-center justify-center transition-all duration-300 group-hover:bg-[#C2185B] group-hover:border-[#C2185B] group-hover:text-white group-hover:scale-110"
                      aria-hidden="true"
                    >
                      <Compass className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="mt-2.5 font-display-caps text-2xl text-[#3A0A1E]">
                    {pillar.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {pillar.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[#5B3A47] leading-snug"
                      >
                        <TinyPlaneBullet />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0D6E0]">
                  <button
                    type="button"
                    onClick={() => onNavigateHome('what-we-offer')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3A0A1E] hover:text-[#C2185B] transition-colors cursor-pointer"
                  >
                    <span>View service details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Banner — Connect with New Delhi Desk */}
      <section className="py-16 sm:py-20 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl airlogic-plum-stage text-[#FFF6EC] p-7 sm:p-10 lg:p-12 overflow-hidden border border-[#6B0D32] shadow-2xl">
            <div
              className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm font-extrabold text-[#F2B72A]">
                  Ready When You Are
                </p>
                <h2 className="font-display-caps text-3xl sm:text-5xl text-white leading-[1.05]">
                  Talk directly with the team planning your flight
                </h2>
                <p className="text-sm sm:text-base text-[#F9E8EF] leading-relaxed max-w-xl">
                  Visit our registered office in New Delhi or send your route and date on WhatsApp for one honest, all-inclusive written quote.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#F0C5D6] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
                    <span>{BRAND.address}</span>
                  </span>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FFD25A] hover:text-white transition-colors font-semibold"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={aboutWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-xl bg-[#178545] text-white text-sm sm:text-base font-bold hover:bg-[#136E39] transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {BRAND.whatsappDisplay}</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm sm:text-base font-extrabold hover:bg-[#FFD25A] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border border-white/25 text-[#FFF6EC] text-sm font-bold hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4 text-[#F2B72A]" aria-hidden="true" />
                  <span>View Interactive Office Map</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
