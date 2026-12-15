/**
 * Airlogic Aviation — Centralized Content, Verified Real Photography & WhatsApp Helpers
 * Real photography sourced directly from https://airlogicaviation.com/ and https://airlogic.in/
 */

export const BRAND = {
  name: 'Airlogic Aviation',
  legalName: 'Airlogic Aviation Solutions Pvt Ltd',
  tagline: 'Flown with care. Planned with honesty.',
  address: 'B-207, 2nd Floor, North Ex, New Delhi 110085',
  phoneDisplay: '+91 94038 93712',
  phoneHref: 'tel:+919403893712',
  whatsappDisplay: '+91 96543 19329',
  whatsappNumber: '919654319329',
  instagramHandle: '@helicopter.airlogic',
  instagramUrl: 'https://instagram.com/helicopter.airlogic',
  logoUrl: 'https://airlogic.in/wp-content/uploads/2026/11/10-1-205x62-1.webp',
  domain: 'airlogicaviation.com',
  helicopterNotice: 'Please share your date at least 15 days ahead.',
} as const;

/**
 * Verified real photographs from airlogicaviation.com & airlogic.in
 */
export const REAL_PHOTOS = {
  heroApronBlueHour:
    'https://airlogic.in/wp-content/uploads/2026/11/airlogic-04-blue-hour-apron.webp',
  heroHelicopter:
    'https://airlogic.in/wp-content/uploads/2026/12/hf_20260827_024515_d3da6a84-2bbc-48ea-a6f1-ff01236460bc.webp',
  heroAirAmbulanceDusk:
    'https://airlogic.in/wp-content/uploads/2026/11/Air-Ambulance-Transfer-at-Dusk.webp',
  weddingBell407:
    'https://airlogicaviation.com/wp-content/uploads/2026/12/B407-Wedding-100kb_1-120kb_upscaled-60kb.webp',
  chardhamTempleHeli:
    'https://airlogic.in/wp-content/uploads/2026/12/Screenshot-2026-12-10-175325.webp',
  heliWeekends:
    'https://airlogicaviation.com/wp-content/uploads/2026/12/DSC_0169-100kb.webp',
  heliSiteVisits:
    'https://airlogicaviation.com/wp-content/uploads/2026/12/DSC_0158-60kb.webp',
  heliShoots:
    'https://airlogicaviation.com/wp-content/uploads/2026/12/DSC_0633-60kb.webp',
  heliWeddingArrival:
    'https://airlogicaviation.com/wp-content/uploads/2026/12/2025-09-03-1-120kb_upscaled-60kb.webp',
  heliEventPad:
    'https://airlogicaviation.com/wp-content/uploads/2026/12/2025-09-03-6-100kb-1-120kb_upscaled-60kb.webp',
  aircraftRamp:
    'https://airlogic.in/wp-content/uploads/2026/11/2026-10-21-at-2.28.09-PM.webp',
  aircraftCrewVerified:
    'https://airlogic.in/wp-content/uploads/2026/11/2026-10-23-at-2.48.30-PM.webp',
  teamAndAircraft:
    'https://airlogic.in/wp-content/uploads/2026/11/2026-10-20-4.webp',
  kingAirCutout:
    'https://airlogic.in/wp-content/uploads/2026/11/Gemini_Generated_Image_lry4yclry4yclry4-Photoroom.webp',
  icuInterior:
    'https://airlogic.in/wp-content/uploads/2026/11/B200-Med-Interior-With-Paitent-and-DOc1-1-scaled.webp',
  medicalMission:
    'https://airlogic.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-10-at-1.56.32-PM.webp',
  medicalHandover:
    'https://airlogic.in/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-10-at-1.56.43-PM.webp',
  founderPortrait:
    'https://airlogic.in/wp-content/uploads/2026/10/capt-manish-dhiman-portrait.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_OPTIONS = [
  'Private Jet Charter',
  'Private Jet for Politicians',
  'Helicopter Charter',
  'Air Ambulance',
  'Aircraft Leasing & Sales',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export interface HeroSlide {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'private-jets',
    label: 'Private Jets',
    caption: 'Direct metro & regional charters across India',
    imageUrl: REAL_PHOTOS.heroApronBlueHour,
    imageAlt: 'Airlogic Aviation private aircraft on airport apron at blue hour',
    objectPosition: 'center 55%',
  },
  {
    id: 'helicopters',
    label: 'Helicopters',
    caption: 'Weddings, Chardham Yatra, temple trips & site visits',
    imageUrl: REAL_PHOTOS.heroHelicopter,
    imageAlt: 'Airlogic private helicopter charter in flight',
    objectPosition: '62% center',
  },
  {
    id: 'air-ambulance',
    label: 'Air Ambulance',
    caption: '24/7 ICU medical transfers with doctor & paramedic crew',
    imageUrl: REAL_PHOTOS.heroAirAmbulanceDusk,
    imageAlt: 'Airlogic Air Ambulance aircraft prepared on tarmac at dusk',
    objectPosition: 'center 45%',
  },
];

export interface ServiceSummary {
  id: string;
  anchorId: string;
  number: string;
  title: string;
  shortDesc: string;
  ctaLabel: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  vectorType: 'jet' | 'helicopter' | 'ambulance' | 'leasing';
  whatsappPrefill: string;
}

export const SERVICES_GRID: ServiceSummary[] = [
  {
    id: 'private-jet',
    anchorId: 'service-private-jet',
    number: '01',
    title: 'Private Jet Charter',
    shortDesc:
      'Direct business, family, and last-minute trips across India—including multi-city same-day travel and discreet election campaign tours.',
    ctaLabel: 'Explore Private Jets',
    href: '#service-private-jet',
    imageUrl: REAL_PHOTOS.aircraftRamp,
    imageAlt: 'Airlogic private charter aircraft parked on ramp for departure',
    vectorType: 'jet',
    whatsappPrefill: 'Hi Airlogic, PRIVATE JET CHARTER. Date: · From: · To: · Flyers:',
  },
  {
    id: 'helicopter',
    anchorId: 'service-helicopter',
    number: '02',
    title: 'Helicopter Charter',
    shortDesc:
      'Wedding entries & vidaai, Chardham Yatra (Kedarnath, Badrinath, Gangotri, Yamunotri), temple visits, weekends, site visits, and shoots.',
    ctaLabel: 'Helicopter Charter Page',
    href: '/helicopter-charter/',
    imageUrl: REAL_PHOTOS.weddingBell407,
    imageAlt: 'Airlogic Bell 407 wedding helicopter ready for arrival and vidaai',
    vectorType: 'helicopter',
    whatsappPrefill: 'Hi Airlogic, HELICOPTER CHARTER. Date: · From: · To: · Flyers:',
  },
  {
    id: 'air-ambulance',
    anchorId: 'service-air-ambulance',
    number: '03',
    title: 'Air Ambulance',
    shortDesc:
      'ICU-equipped medical aircraft with onboard doctors, paramedics, and full bed-to-bed hospital coordination 24 hours a day.',
    ctaLabel: 'Urgent Medical Desk',
    href: '#service-air-ambulance',
    imageUrl: REAL_PHOTOS.heroAirAmbulanceDusk,
    imageAlt: 'Airlogic ICU Air Ambulance transfer on airport apron at dusk',
    vectorType: 'ambulance',
    whatsappPrefill: 'Hi Airlogic, AIR AMBULANCE (URGENT). Date: · From: · To: · Patient Details:',
  },
  {
    id: 'leasing-sales',
    anchorId: 'service-leasing-sales',
    number: '04',
    title: 'Aircraft Leasing & Sales',
    shortDesc:
      'Practical support for leasing, buying, or selling jets and helicopters with honest price guidance, documentation, and delivery planning.',
    ctaLabel: 'Leasing & Sales Support',
    href: '#service-leasing-sales',
    imageUrl: REAL_PHOTOS.teamAndAircraft,
    imageAlt: 'Airlogic aviation crew and aircraft during operations handover',
    vectorType: 'leasing',
    whatsappPrefill:
      'Hi Airlogic, AIRCRAFT LEASING & SALES. Requirement (Lease/Buy/Sell): · Aircraft Type:',
  },
];

export interface HelicopterUseCase {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  whatsappPrefill: string;
}

/**
 * Interactive Helicopter Trip Showcase (matching airlogicaviation.com/helicopter-charter/)
 */
export const HELICOPTER_SHOWCASE: HelicopterUseCase[] = [
  {
    id: 'weddings',
    tabLabel: 'Weddings & Vidaai',
    title: 'Baraat arrival, bride-groom entry & vidaai',
    description:
      'Make a calm, well-planned helicopter entry or royal vidaai with full helipad inspection, district clearance guidance, and guest transfers.',
    imageUrl: REAL_PHOTOS.weddingBell407,
    imageAlt: 'Airlogic Bell 407 helicopter decorated for an Indian wedding entry',
    whatsappPrefill:
      'Hi Airlogic, HELICOPTER WEDDING. Date: · City/Venue: · Entry/Vidaai/Flower Shower:',
  },
  {
    id: 'chardham',
    tabLabel: 'Chardham & Temples',
    title: 'Kedarnath, Badrinath, Gangotri & Yamunotri',
    description:
      'Structured pilgrimage itineraries and same-day temple charters planned around mountain weather windows and soft-baggage limits.',
    imageUrl: REAL_PHOTOS.chardhamTempleHeli,
    imageAlt: 'Airlogic helicopter flying over mountain temple pilgrimage route',
    whatsappPrefill:
      'Hi Airlogic, CHARDHAM / TEMPLE HELICOPTER. Date: · Shrine(s): · Flyers:',
  },
  {
    id: 'weekends',
    tabLabel: 'Weekends',
    title: 'Skip the 7-hour highway drive',
    description:
      'Reach hill retreats, heritage palaces, and weekend resorts in under an hour with private point-to-point rotorcraft charters.',
    imageUrl: REAL_PHOTOS.heliWeekends,
    imageAlt: 'Private helicopter parked at scenic weekend landing pad',
    whatsappPrefill:
      'Hi Airlogic, WEEKEND HELICOPTER. Date: · From: · To: · Flyers:',
  },
  {
    id: 'site-visits',
    tabLabel: 'Site Visits',
    title: 'Inspect multiple project sites in one day',
    description:
      'Built for infrastructure, solar, highway, and industrial leadership teams who need fast ground-to-site aerial inspection.',
    imageUrl: REAL_PHOTOS.heliSiteVisits,
    imageAlt: 'Airlogic helicopter ready for corporate industrial site visit',
    whatsappPrefill:
      'Hi Airlogic, SITE VISIT HELICOPTER. Date: · Base City: · Site Location(s): · Flyers:',
  },
  {
    id: 'shoots',
    tabLabel: 'Aerial Shoots',
    title: 'Film, documentary & commercial aerial shoots',
    description:
      'Coordinated low-altitude and scenic flight plans with experienced pilots and clear flight-permission timelines.',
    imageUrl: REAL_PHOTOS.heliShoots,
    imageAlt: 'Airlogic helicopter positioned for aerial cinematography shoot',
    whatsappPrefill:
      'Hi Airlogic, AERIAL SHOOT HELICOPTER. Date: · Location: · Shoot Hours:',
  },
];

export interface DetailedService {
  id: string;
  kicker: string;
  title: string;
  intro: string;
  highlights: string[];
  subBlock?: {
    title: string;
    description: string;
    points: string[];
    whatsappPrefill: string;
  };
  panelTitle: string;
  panelPoints: { label: string; value: string }[];
  panelNote?: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
  imageAlt: string;
  vectorType: 'jet' | 'helicopter' | 'ambulance' | 'leasing';
}

export const DETAILED_SERVICES: DetailedService[] = [
  {
    id: 'service-private-jet',
    kicker: '01 · Business, Family & Multi-City',
    title: 'Private Jet Charter',
    intro:
      'Fly directly between major metros and smaller regional airports on your own schedule. We arrange turboprops, light, midsize, and heavy jets for board meetings, family travel, and urgent last-minute departures.',
    highlights: [
      'Multi-city same-day itineraries so your team returns home the same evening',
      'Last-minute aircraft availability checked directly with licensed Indian operators',
      'Private terminal handling and quick boarding without commercial airline queues',
      'Transparent written quote showing flying hours, airport fees, and GST',
    ],
    subBlock: {
      title: 'Private jet for politicians',
      description:
        'Dedicated election campaign aviation built for tight rally schedules and changing ground plans.',
      points: [
        'Election campaign tours across multiple constituencies in one day',
        'Rally-to-rally jet and helicopter links with standby crew planning',
        'Flexible departure windows and rapid itinerary adjustments',
        'Discreet passenger handling in direct touch with your campaign office',
      ],
      whatsappPrefill:
        'Hi Airlogic, POLITICAL CAMPAIGN CHARTER. Dates: · Base City: · Route Plan: · Flyers:',
    },
    panelTitle: 'Private Jet Snapshot',
    panelPoints: [
      { label: 'Best for', value: 'Corporate teams, families, multi-city tours' },
      { label: 'Cabin range', value: 'Turboprops, Light, Midsize & Heavy Jets' },
      { label: 'Turnaround', value: 'Same-day & short-notice checks available' },
      { label: 'Quote format', value: 'Single all-inclusive written breakdown' },
    ],
    primaryCtaLabel: 'WhatsApp for Jet Quote',
    primaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, CHARTER (Private Jet). Date: · From: · To: · Flyers:'
    ),
    imageUrl: REAL_PHOTOS.heroApronBlueHour,
    imageAlt: 'Airlogic private charter aircraft parked on tarmac at dusk',
    vectorType: 'jet',
  },
  {
    id: 'service-helicopter',
    kicker: '02 · Weddings, Pilgrimage & Regional Transfers',
    title: 'Helicopter Charter',
    intro:
      'Skip long highway drives and reach hill shrines, wedding venues, resorts, and project sites directly. We arrange vetted single and twin-engine helicopters with clear permission timelines.',
    highlights: [
      'Weddings & events: baraat arrival, bride-groom entry, vidaai, and VIP guest transfers',
      'Chardham Yatra: planned helicopter itineraries for Kedarnath, Badrinath, Gangotri, and Yamunotri',
      'Temple trips & weekend getaways to hill stations and heritage venues',
      'Industrial site visits, project inspections, and aerial shoots',
    ],
    panelTitle: 'Helicopter Charter Highlights',
    panelPoints: [
      { label: 'Popular uses', value: 'Weddings, Chardham, Temple Trips, Site Visits' },
      { label: 'Advance notice', value: 'Share your date at least 15 days ahead' },
      { label: 'Permissions', value: 'Helipad & local clearance guidance included' },
      { label: 'Dedicated page', value: '/helicopter-charter/' },
    ],
    panelNote:
      'Please share your date at least 15 days ahead for wedding and pilgrimage charters.',
    primaryCtaLabel: 'Visit Helicopter Charter Page',
    primaryCtaHref: '/helicopter-charter/',
    secondaryCtaLabel: 'WhatsApp Helicopter Enquiry',
    secondaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, HELICOPTER CHARTER. Occasion/Route: · Date: · From: · To: · Flyers:'
    ),
    imageUrl: REAL_PHOTOS.heroHelicopter,
    imageAlt: 'Airlogic private helicopter charter operated across India',
    vectorType: 'helicopter',
  },
  {
    id: 'service-air-ambulance',
    kicker: '03 · 24/7 Medical Evacuation',
    title: 'Air Ambulance',
    intro:
      'When a patient needs fast, calm medical transfer between cities, clear coordination matters most. Our 24/7 desk handles ICU aircraft readiness, doctor briefing, and ground ambulances at both hospitals.',
    highlights: [
      'ICU-equipped aircraft with ventilator, cardiac monitor, infusion pumps, and oxygen supply',
      'Critical-care doctor and paramedic team onboard throughout the transfer',
      '24/7 operations desk answering directly on phone and WhatsApp',
      'Complete bed-to-bed, hospital-to-hospital coordination with receiving doctors',
    ],
    panelTitle: 'Medical Flight Readiness',
    panelPoints: [
      { label: 'Desk availability', value: '24 hours · 7 days a week' },
      { label: 'Onboard team', value: 'Critical-care doctor & paramedic' },
      { label: 'Transfer scope', value: 'Bed-to-bed with ground ambulances' },
      { label: 'Immediate helpline', value: '+91 94038 93712' },
    ],
    primaryCtaLabel: 'WhatsApp 24/7 Medical Desk',
    primaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, AIR AMBULANCE. Date: · From Hospital/City: · To Hospital/City: · Patient Condition:'
    ),
    secondaryCtaLabel: 'Call +91 94038 93712',
    secondaryCtaHref: BRAND.phoneHref,
    imageUrl: REAL_PHOTOS.icuInterior,
    imageAlt: 'Inside Airlogic King Air B200 ICU Air Ambulance with doctor and medical monitoring',
    vectorType: 'ambulance',
  },
  {
    id: 'service-leasing-sales',
    kicker: '04 · Fleet Advisory & Transactions',
    title: 'Aircraft Leasing & Sales',
    intro:
      'Whether your organisation needs a long-term aircraft lease or plans to buy or sell a jet or helicopter, we provide grounded market advice and hands-on transaction coordination.',
    highlights: [
      'Dry and wet leasing options matched to your annual flying hours and routes',
      'Buying and selling support with practical aircraft comparison and shortlisting',
      'Honest market price guidance and realistic operating cost estimates',
      'Documentation, regulatory compliance, inspection, and delivery coordination',
    ],
    panelTitle: 'Advisory Scope',
    panelPoints: [
      { label: 'Transactions', value: 'Leasing, Pre-Owned & New Acquisitions' },
      { label: 'Valuation', value: 'Unbiased market price & cost guidance' },
      { label: 'Compliance', value: 'Documentation & inspection coordination' },
      { label: 'Handover', value: 'Entry-into-service & delivery planning' },
    ],
    primaryCtaLabel: 'Discuss Leasing or Sales',
    primaryCtaHref: buildWhatsAppUrl(
      'Hi Airlogic, AIRCRAFT LEASING & SALES. Requirement: · Aircraft Category: · Timeline:'
    ),
    imageUrl: REAL_PHOTOS.aircraftCrewVerified,
    imageAlt: 'Airlogic verified operator aircraft and flight crew on tarmac',
    vectorType: 'leasing',
  },
];

export const WHY_AIRLOGIC = [
  {
    number: '01',
    title: 'Safety first, every flight',
    description:
      'We work strictly with DGCA-licensed Indian non-scheduled operators who follow strict maintenance schedules, crew duty limits, and conservative weather minimums.',
  },
  {
    number: '02',
    title: 'Experienced crew & leadership',
    description:
      'Led by aviation professionals with verified captains and engineers experienced across Indian metros, short regional airstrips, and high-altitude helipads.',
  },
  {
    number: '03',
    title: '24/7 direct human desk',
    description:
      'Speak directly with our flight desk on phone or WhatsApp—day or night—for route changes, ground cars, wedding timings, or urgent medical transfers.',
  },
  {
    number: '04',
    title: 'One clear written quote',
    description:
      'No vague verbal estimates or hidden add-ons. Every quote lists aircraft type, flying hours, airport charges, standby terms, and GST in plain writing.',
  },
];

export const PLACEHOLDER_STATS = [
  { value: '[XX]+', label: 'Cities & regional strips covered across India' },
  { value: '[XX]+', label: 'Vetted jets & helicopters via licensed operators' },
  { value: '24/7', label: 'Direct flight desk on Call & WhatsApp' },
  { value: '[XX]+', label: 'Completed charters & medical transfers' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Send your trip',
    description: 'Message your route, date, and number of flyers on WhatsApp—takes under a minute.',
  },
  {
    step: '02',
    title: 'We check availability',
    description: 'Our desk checks real aircraft position, crew readiness, and airport or helipad slots.',
  },
  {
    step: '03',
    title: 'One written quote',
    description: 'You receive a clear written quote with aircraft details, timing, and total cost.',
  },
  {
    step: '04',
    title: 'You confirm',
    description: 'Approve the quote, share passenger IDs, and complete booking payment.',
  },
  {
    step: '05',
    title: 'Arrive and fly',
    description: 'Receive crew contact, terminal gate details, and smooth boarding on departure day.',
  },
];

export interface FleetCategory {
  id: string;
  category: string;
  subtitle: string;
  examples: string;
  seats: string;
  range: string;
  speed: string;
  bestFor: string;
  imageUrl: string;
  imageAlt: string;
  vectorType: 'jet' | 'helicopter' | 'ambulance';
  whatsappPrefill: string;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'jets',
    category: 'Private Jets & Turboprops',
    subtitle: 'King Air, Light, Midsize & Heavy Jets',
    examples: 'e.g. [ADD VERIFIED MODELS: King Air B200 / Citation / Legacy]',
    seats: '[6–14] Seats',
    range: '[2,000–6,500] km',
    speed: '[500–870] km/h',
    bestFor: 'Metro hops, multi-city business days, family travel, political tours',
    imageUrl: REAL_PHOTOS.aircraftRamp,
    imageAlt: 'Airlogic private charter aircraft parked on airport ramp',
    vectorType: 'jet',
    whatsappPrefill: 'Hi Airlogic, CHARTER (Private Jet Fleet). Date: · From: · To: · Flyers:',
  },
  {
    id: 'helicopters',
    category: 'Helicopters',
    subtitle: 'Single-Engine & Twin-Engine Rotorcraft',
    examples: 'e.g. [ADD VERIFIED MODELS: Bell 407 / AW109 / H130]',
    seats: '[4–6] Seats',
    range: '[450–700] km',
    speed: '[210–260] km/h',
    bestFor: 'Weddings, Chardham Yatra, temple trips, site visits, aerial shoots',
    imageUrl: REAL_PHOTOS.heliWeddingArrival,
    imageAlt: 'Airlogic Bell 407 helicopter charter ready on helipad',
    vectorType: 'helicopter',
    whatsappPrefill: 'Hi Airlogic, HELICOPTER CHARTER. Date: · From: · To: · Flyers:',
  },
  {
    id: 'air-ambulance-fleet',
    category: 'Air Ambulance Aircraft',
    subtitle: 'Dedicated ICU-Configured Turboprops & Jets',
    examples: 'e.g. King Air B200 ICU · [ADD ADDITIONAL ICU MODELS]',
    seats: '1 Stretcher + [2–4] Medical & Attendants',
    range: '[2,200–3,500] km',
    speed: '[480–780] km/h',
    bestFor: 'Critical care hospital-to-hospital patient transfers across India',
    imageUrl: REAL_PHOTOS.medicalMission,
    imageAlt: 'Airlogic ICU Air Ambulance aircraft during medical transfer',
    vectorType: 'ambulance',
    whatsappPrefill: 'Hi Airlogic, AIR AMBULANCE. Date: · From: · To: · Patient Details:',
  },
];

export interface FlyerProfile {
  id: string;
  tag: string;
  title: string;
  description: string;
  whatsappPrefill: string;
}

export const WHO_WE_FLY: FlyerProfile[] = [
  {
    id: 'corporate',
    tag: 'Business',
    title: 'Corporate executives & boards',
    description:
      'Same-day multi-city trips, investor visits, and plant inspections timed around boardroom schedules—without commercial airline layovers.',
    whatsappPrefill:
      'Hi Airlogic, CORPORATE CHARTER. Date: · Route: · Flyers:',
  },
  {
    id: 'families',
    tag: 'Private Travel',
    title: 'Families, weddings & celebrations',
    description:
      'Comfortable private cabins for multi-generational family travel, destination weddings, royal baraat helicopter entries, and vidaai transfers.',
    whatsappPrefill:
      'Hi Airlogic, FAMILY / WEDDING CHARTER. Date: · Route/City: · Flyers:',
  },
  {
    id: 'politicians',
    tag: 'Campaign Tours',
    title: 'Political leaders & campaign desks',
    description:
      'Rally-to-rally jets and helicopters across regional airstrips and temporary helipads with flexible standby hours and discreet handling.',
    whatsappPrefill:
      'Hi Airlogic, POLITICAL CAMPAIGN CHARTER. Dates: · Base City: · Flyers:',
  },
  {
    id: 'pilgrims',
    tag: 'Pilgrimage',
    title: 'Chardham & temple pilgrims',
    description:
      'Structured helicopter itineraries for Kedarnath, Badrinath, Gangotri, Yamunotri, Shirdi, and regional shrines with elder-friendly assistance.',
    whatsappPrefill:
      'Hi Airlogic, CHARDHAM / TEMPLE CHARTER. Date: · Shrines: · Flyers:',
  },
  {
    id: 'medical',
    tag: '24/7 Critical Care',
    title: 'Hospitals & medical transfers',
    description:
      'Urgent ICU-equipped air ambulances with onboard doctors, paramedics, and full bed-to-bed hospital handover across India.',
    whatsappPrefill:
      'Hi Airlogic, AIR AMBULANCE (URGENT). From Hospital: · To Hospital: · Patient Condition:',
  },
  {
    id: 'owners',
    tag: 'Fleet Advisory',
    title: 'Aircraft buyers, sellers & lessees',
    description:
      'Corporates and aviation principals seeking dry/wet leasing, pre-owned acquisitions, honest price guidance, and delivery coordination.',
    whatsappPrefill:
      'Hi Airlogic, AIRCRAFT LEASING / SALES. Requirement: · Aircraft Type:',
  },
];

export const REAL_GALLERY = [
  {
    src: REAL_PHOTOS.heroApronBlueHour,
    alt: 'Airlogic private charter aircraft on tarmac at blue hour',
    caption: 'Blue-Hour Private Jet Departure',
  },
  {
    src: REAL_PHOTOS.weddingBell407,
    alt: 'Airlogic Bell 407 wedding helicopter ready for arrival',
    caption: 'Bell 407 Wedding Entry',
  },
  {
    src: REAL_PHOTOS.chardhamTempleHeli,
    alt: 'Airlogic helicopter operating on mountain temple pilgrimage route',
    caption: 'Chardham & Temple Flights',
  },
  {
    src: REAL_PHOTOS.heroAirAmbulanceDusk,
    alt: 'Airlogic Air Ambulance aircraft prepared on apron at dusk',
    caption: '24/7 Air Ambulance Dispatch',
  },
  {
    src: REAL_PHOTOS.icuInterior,
    alt: 'Inside Airlogic King Air B200 ICU Air Ambulance with medical crew',
    caption: 'ICU Cabin & Onboard Doctor',
  },
  {
    src: REAL_PHOTOS.heliWeddingArrival,
    alt: 'Bell 407 helicopter landing for private wedding celebration',
    caption: 'Helipad Arrival & Vidaai',
  },
  {
    src: REAL_PHOTOS.medicalHandover,
    alt: 'Airlogic medical flight patient airlift and ambulance handover',
    caption: 'Bed-to-Bed Hospital Handover',
  },
  {
    src: REAL_PHOTOS.teamAndAircraft,
    alt: 'Airlogic flight and medical operations team beside aircraft',
    caption: 'Vetted Crew & Aircraft',
  },
];

export const GOOGLE_RATING_PLACEHOLDER = {
  score: '[4.X]',
  outOf: '5',
  reviewCount: '[XX]+ Google reviews',
  note: 'Placeholder rating — replace with your live verified Google Business Profile rating & link.',
} as const;

export interface PopularRoute {
  from: string;
  to: string;
  service: ServiceOption;
  note: string;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  { from: 'New Delhi', to: 'Mumbai', service: 'Private Jet Charter', note: 'Jet · ~2h' },
  { from: 'Dehradun', to: 'Chardham (Kedarnath / Badrinath)', service: 'Helicopter Charter', note: 'Helicopter' },
  { from: 'Mumbai', to: 'Goa', service: 'Private Jet Charter', note: 'Jet · ~1h' },
  { from: 'New Delhi', to: 'Jaipur', service: 'Helicopter Charter', note: 'Jet / Heli' },
  { from: 'New Delhi', to: 'Udaipur', service: 'Private Jet Charter', note: 'Jet · ~1h 10m' },
  { from: 'Bengaluru', to: 'Hyderabad', service: 'Private Jet Charter', note: 'Jet · ~1h' },
  { from: 'New Delhi', to: 'Chandigarh', service: 'Helicopter Charter', note: 'Jet / Heli' },
  { from: 'New Delhi', to: 'Lucknow', service: 'Private Jet Charter', note: 'Jet · ~1h' },
  { from: 'Mumbai', to: 'Shirdi', service: 'Helicopter Charter', note: 'Helicopter' },
  { from: 'Chennai', to: 'Bengaluru', service: 'Private Jet Charter', note: 'Jet · ~50m' },
  { from: 'Kolkata', to: 'Bagdogra', service: 'Private Jet Charter', note: 'Jet · ~1h' },
  { from: 'New Delhi', to: 'Varanasi', service: 'Private Jet Charter', note: 'Jet · ~1h 20m' },
];

export const TESTIMONIALS = [
  {
    id: 'review-1',
    quote:
      '[ADD REAL REVIEW] — Replace this placeholder with a verified client quote about a private jet charter, punctuality, cabin readiness, and clear written billing.',
    author: '[Client Name]',
    meta: '[Corporate Charter · Delhi – Mumbai]',
  },
  {
    id: 'review-2',
    quote:
      '[ADD REAL REVIEW] — Replace this placeholder with a verified family or wedding review covering helicopter arrival, helipad planning, or Chardham Yatra coordination.',
    author: '[Client Name]',
    meta: '[Helicopter Charter · Wedding / Chardham]',
  },
  {
    id: 'review-3',
    quote:
      '[ADD REAL REVIEW] — Replace this placeholder with a verified review highlighting 24/7 response time for an Air Ambulance transfer or multi-city tour.',
    author: '[Client Name]',
    meta: '[Air Ambulance / Multi-City Charter]',
  },
];

export const CHARTER_GUIDES = [
  {
    id: 'guide-1',
    category: 'Helicopter Planning',
    title: 'How Wedding Helicopter Permissions Work in India',
    summary:
      'A plain checklist covering helipad dimensions, local district permissions, and why booking 15 days ahead prevents delays.',
    imageUrl: REAL_PHOTOS.weddingBell407,
    imageAlt: 'Bell 407 wedding helicopter on open helipad',
    whatsappPrefill:
      'Hi Airlogic, I would like guidance on Wedding Helicopter permissions. City: · Date:',
  },
  {
    id: 'guide-2',
    category: 'Pilgrimage',
    title: 'Chardham Yatra by Helicopter: Weather, Weight & Baggage Rules',
    summary:
      'What to pack in soft duffles, how mountain weather windows operate, and how Dehradun departure schedules are planned.',
    imageUrl: REAL_PHOTOS.chardhamTempleHeli,
    imageAlt: 'Helicopter approaching Himalayan shrine on Chardham route',
    whatsappPrefill:
      'Hi Airlogic, I would like the Chardham Yatra helicopter plan. Date: · Flyers:',
  },
  {
    id: 'guide-3',
    category: 'Private Jets',
    title: 'Understanding a Private Jet Quote in India Without Hidden Fees',
    summary:
      'Flying hours, positioning legs, airport handling, watch-hour extensions, and GST explained in simple language.',
    imageUrl: REAL_PHOTOS.heroApronBlueHour,
    imageAlt: 'Private charter aircraft parked on airport tarmac at dusk',
    whatsappPrefill:
      'Hi Airlogic, please share a sample private jet quote breakdown. Route: · Flyers:',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I book a private jet or helicopter with Airlogic?',
    answer:
      'Send your route, travel date, and number of passengers on WhatsApp (+91 96543 19329) or call +91 94038 93712. We check aircraft availability and airport or helipad clearances, then send one clear written quote. Once you confirm, we share crew details and boarding instructions.',
  },
  {
    question: 'How is charter pricing calculated and what is in the written quote?',
    answer:
      'Pricing is based on aircraft category, total flying hours, positioning legs (if the aircraft comes from another base), airport or helipad handling, crew standby, and applicable GST. Every cost item is written clearly in one quote before you confirm.',
  },
  {
    question: 'What happens if weather delays or cancels a flight?',
    answer:
      'Flight safety is always decided by the captain and air traffic control, especially on mountain routes such as Chardham. If weather prevents safe flying, our desk coordinates the next safe slot or follows the clear rescheduling and refund terms stated in your written quote.',
  },
  {
    question: 'What is the baggage limit on private jets and helicopters?',
    answer:
      'Limits depend on the aircraft and passenger count. Helicopters have strict total weight limits and require soft duffle bags rather than hard suitcases. Private jets offer generous luggage holds depending on light, midsize, or heavy cabin size. Exact luggage limits are confirmed in your quote.',
  },
  {
    question: 'How early should I book my charter?',
    answer:
      'For helicopter charters (weddings, Chardham Yatra, temple trips, and events), please share your date at least 15 days ahead so helipad clearances and permissions can be secured on time. For private jets, 2 to 5 days ahead is ideal, though last-minute same-day trips can also be checked.',
  },
  {
    question: 'How quickly can you arrange an Air Ambulance?',
    answer:
      'Our medical desk works 24/7. Call +91 94038 93712 or message us on WhatsApp with the departure city, destination hospital, and patient status. We immediately check ICU-equipped aircraft readiness, assign a doctor and paramedic team, and coordinate ground ambulances at both ends.',
  },
  {
    question: 'Can you arrange private jets for political campaigns and rallies?',
    answer:
      'Yes. We coordinate multi-city campaign itineraries, rally-to-rally flights across regional airstrips, flexible waiting schedules, and discreet ground handling in direct coordination with your campaign desk.',
  },
  {
    question: 'How does your Aircraft Leasing & Sales support work?',
    answer:
      'We guide buyers, sellers, and corporate lessees with honest market pricing, aircraft shortlisting, technical and regulatory documentation coordination, inspection scheduling, and smooth handover.',
  },
];

export type OfferedServiceIcon =
  | 'jet'
  | 'helicopter'
  | 'pilgrimage'
  | 'ambulance'
  | 'cargo'
  | 'ground'
  | 'management'
  | 'permits'
  | 'consultancy'
  | 'sales'
  | 'leasing'
  | 'inspection';

export interface OfferedService {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  icon: OfferedServiceIcon;
  fallbackType: 'jet' | 'helicopter' | 'ambulance' | 'leasing';
  whatsappPrefill: string;
  dedicatedHref?: string;
}

/**
 * Full 12-Service Catalog for the "What We Offer" Showcase
 */
export const OFFERED_SERVICES: OfferedService[] = [
  {
    id: 'offer-private-jet',
    title: 'Private Jet Charter',
    description:
      'On-demand light, midsize, and heavy private jets for business travel, family trips, and multi-city same-day itineraries across India.',
    highlights: [
      'Direct metro and regional airport access with private terminal handling',
      'Multi-city same-day tours, corporate boards, and last-minute departures',
      'One all-inclusive written quote with flying hours, airport fees, and GST',
    ],
    imageUrl: REAL_PHOTOS.heroApronBlueHour,
    imageAlt: 'Airlogic private jet charter aircraft parked on airport apron at dusk',
    icon: 'jet',
    fallbackType: 'jet',
    whatsappPrefill: 'Hi Airlogic, PRIVATE JET CHARTER. Date: · From: · To: · Flyers:',
  },
  {
    id: 'offer-helicopter-service',
    title: 'Helicopter Service',
    description:
      'Private single and twin-engine helicopter charters for weddings, baraat entries, weekend retreats, corporate site visits, and aerial shoots.',
    highlights: [
      'Wedding entries, vidaai, flower showers, and VIP guest transfers',
      'Industrial site visits, weekend escapes, and aerial cinematography',
      'Full helipad inspection and local district clearance guidance (share date 15 days ahead)',
    ],
    imageUrl: REAL_PHOTOS.weddingBell407,
    imageAlt: 'Airlogic Bell 407 helicopter ready for wedding and VIP charter service',
    icon: 'helicopter',
    fallbackType: 'helicopter',
    whatsappPrefill: 'Hi Airlogic, HELICOPTER SERVICE. Occasion: · Date: · City: · Flyers:',
    dedicatedHref: '/helicopter-charter/',
  },
  {
    id: 'offer-pilgrimage-charter',
    title: 'Pilgrimage Charter',
    description:
      'Well-planned helicopter and jet charters for Chardham Yatra (Kedarnath, Badrinath, Gangotri, Yamunotri), Shirdi, and sacred temples.',
    highlights: [
      'Structured Chardham & Do-Dham helicopter itineraries ex-Dehradun',
      'Elder-friendly ground assistance and realistic mountain weather planning',
      'Clear soft-baggage limits and transparent rescheduling terms',
    ],
    imageUrl: REAL_PHOTOS.chardhamTempleHeli,
    imageAlt: 'Airlogic helicopter operating over Himalayan temple pilgrimage route',
    icon: 'pilgrimage',
    fallbackType: 'helicopter',
    whatsappPrefill: 'Hi Airlogic, PILGRIMAGE CHARTER. Shrines: · Date: · Flyers:',
    dedicatedHref: '/helicopter-charter/',
  },
  {
    id: 'offer-air-ambulance',
    title: 'Air Ambulance',
    description:
      '24/7 emergency ICU-equipped medical aircraft with onboard critical-care doctors, paramedics, and bed-to-bed hospital coordination.',
    highlights: [
      'Ventilator, cardiac monitor, infusion pumps, and medical oxygen onboard',
      'Experienced ICU doctor and paramedic team accompanying the patient',
      'Complete bed-to-bed ground ambulance coordination at both hospitals',
    ],
    imageUrl: REAL_PHOTOS.heroAirAmbulanceDusk,
    imageAlt: 'Airlogic ICU Air Ambulance aircraft prepared for medical transfer',
    icon: 'ambulance',
    fallbackType: 'ambulance',
    whatsappPrefill: 'Hi Airlogic, AIR AMBULANCE (URGENT). From: · To: · Patient Details:',
  },
  {
    id: 'offer-air-cargo',
    title: 'Air Cargo',
    description:
      'Time-critical dedicated air cargo charters for urgent industrial equipment, pharma shipments, high-value goods, and AOG spares.',
    highlights: [
      'Rapid charter sourcing for urgent, fragile, or time-sensitive freight',
      'Dedicated airport ramp coordination and priority loading supervision',
      'Clear routing timelines across domestic and regional cargo hubs',
    ],
    imageUrl: REAL_PHOTOS.aircraftRamp,
    imageAlt: 'Airlogic charter aircraft positioned on ramp for urgent air cargo mission',
    icon: 'cargo',
    fallbackType: 'jet',
    whatsappPrefill: 'Hi Airlogic, AIR CARGO CHARTER. Route: · Weight/Dimensions: · Date:',
  },
  {
    id: 'offer-ground-handling',
    title: 'Ground Handling',
    description:
      'End-to-end ramp supervision, VIP passenger facilitation, crew support, fueling coordination, and tarmac transfers across Indian airports.',
    highlights: [
      'Seamless FBO and private terminal VIP passenger & baggage assistance',
      'Fueling, GPU, catering, and tarmac car coordination for visiting crews',
      'Reliable local airport liaison at metro and regional non-scheduled strips',
    ],
    imageUrl: REAL_PHOTOS.teamAndAircraft,
    imageAlt: 'Airlogic flight operations and ground handling team beside charter aircraft',
    icon: 'ground',
    fallbackType: 'leasing',
    whatsappPrefill: 'Hi Airlogic, GROUND HANDLING. Airport(s): · Aircraft Type: · Date:',
  },
  {
    id: 'offer-aircraft-management',
    title: 'Aircraft Management',
    description:
      'Turnkey operational management for private aircraft owners covering crew rostering, CAMO oversight, dispatch, and cost reporting.',
    highlights: [
      'Complete flight dispatch, crew recruitment, training, and scheduling',
      'Maintenance planning, hangerage coordination, and DGCA compliance tracking',
      'Transparent monthly operating statements with optional charter revenue offset',
    ],
    imageUrl: REAL_PHOTOS.aircraftCrewVerified,
    imageAlt: 'Airlogic managed aircraft and licensed flight crew on airport ramp',
    icon: 'management',
    fallbackType: 'leasing',
    whatsappPrefill: 'Hi Airlogic, AIRCRAFT MANAGEMENT. Aircraft Model: · Base City:',
  },
  {
    id: 'offer-landing-overfly-permits',
    title: 'Landing & Overfly Permits',
    description:
      'Fast, accurate flight clearances, airport slots, parking approvals, and domestic/international landing and overfly permits.',
    highlights: [
      'Prompt processing of DGCA non-scheduled landing and overfly clearances',
      'Airport slot allocation, watch-hour extensions, and temporary helipad permissions',
      '24/7 permit desk handling urgent route revisions and diplomatic clearances',
    ],
    imageUrl: REAL_PHOTOS.heliEventPad,
    imageAlt: 'Airlogic helicopter cleared for private landing site operations',
    icon: 'permits',
    fallbackType: 'helicopter',
    whatsappPrefill: 'Hi Airlogic, LANDING & OVERFLY PERMITS. Route/Sector: · Aircraft Reg: · Date:',
  },
  {
    id: 'offer-aviation-consultancy',
    title: 'Aviation Consultancy',
    description:
      'Practical, unbiased advisory for corporate flight departments, NSOP setup, helipad planning, fleet selection, and route feasibility.',
    highlights: [
      'Honest operating cost modeling, fleet sizing, and mission feasibility studies',
      'Guidance on helipad specifications, safety compliance, and regulatory filings',
      'Independent operator audits and charter program structuring for enterprises',
    ],
    imageUrl: REAL_PHOTOS.heliSiteVisits,
    imageAlt: 'Airlogic aviation consultancy and site feasibility helicopter visit',
    icon: 'consultancy',
    fallbackType: 'leasing',
    whatsappPrefill: 'Hi Airlogic, AVIATION CONSULTANCY. Topic/Requirement: · City:',
  },
  {
    id: 'offer-sales-purchase',
    title: 'Sales & Purchase Of Aircraft',
    description:
      'End-to-end transaction support for buying or selling private jets, turboprops, and helicopters with realistic valuation and closing.',
    highlights: [
      'Global and Indian off-market aircraft sourcing matched to your mission',
      'Honest market valuation, LOI structuring, and escrow/closing coordination',
      'Import/export documentation, deregistration, and smooth delivery handover',
    ],
    imageUrl: REAL_PHOTOS.heroHelicopter,
    imageAlt: 'Private helicopter and charter aircraft acquisition advisory by Airlogic',
    icon: 'sales',
    fallbackType: 'leasing',
    whatsappPrefill: 'Hi Airlogic, SALES & PURCHASE OF AIRCRAFT. Buy/Sell: · Aircraft Category:',
  },
  {
    id: 'offer-leasing-charter',
    title: 'Leasing Of Jet & Charter Services',
    description:
      'Flexible dry, wet, and damp leasing solutions alongside recurring corporate block-hour charter programs tailored to annual flying needs.',
    highlights: [
      'Dry and wet lease structuring for jets, turboprops, and helicopters',
      'Dedicated corporate block-hour charter agreements with predictable rates',
      'Regulatory lease approvals, crew provisioning, and entry-into-service support',
    ],
    imageUrl: REAL_PHOTOS.heliWeekends,
    imageAlt: 'Leased charter aircraft and helicopter ready on regional landing pad',
    icon: 'leasing',
    fallbackType: 'jet',
    whatsappPrefill:
      'Hi Airlogic, LEASING OF JET & CHARTER SERVICES. Lease Type: · Estimated Hours:',
  },
  {
    id: 'offer-pre-purchase-inspection',
    title: 'Pre-Purchase Inspection Of Aircraft',
    description:
      'Thorough technical pre-purchase inspections, logbook audits, borescope reviews, and physical airframe assessments before you commit.',
    highlights: [
      'Complete airframe, engine, avionics, and component status logbook verification',
      'Independent physical inspection oversight at approved MRO facilities',
      'Clear snag list, valuation adjustment inputs, and airworthiness readiness report',
    ],
    imageUrl: REAL_PHOTOS.icuInterior,
    imageAlt: 'Technical interior and airframe inspection of twin-engine aircraft',
    icon: 'inspection',
    fallbackType: 'leasing',
    whatsappPrefill:
      'Hi Airlogic, PRE-PURCHASE INSPECTION OF AIRCRAFT. Aircraft Model: · Location:',
  },
];

