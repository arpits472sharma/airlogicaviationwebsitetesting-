import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/airlogicData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

// General New Delhi metro viewport center used strictly before Places API (New) resolves the exact building location
const NEW_DELHI_VIEWPORT = { lat: 28.6139, lng: 77.209 };

interface ResolvedOfficePlace {
  position: { lat: number; lng: number };
  formattedAddress?: string;
}

function OfficeLocationPin() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const hasQueriedRef = useRef(false);

  const [officePlace, setOfficePlace] = useState<ResolvedOfficePlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!placesLib || hasQueriedRef.current) return;
    hasQueriedRef.current = true;

    let cancelled = false;

    const locateOffice = async () => {
      try {
        const PlaceClass = (placesLib as unknown as {
          Place?: {
            searchByText?: (req: Record<string, unknown>) => Promise<{
              places?: Array<{
                location?: { lat: () => number; lng: () => number };
                formattedAddress?: string;
              }>;
            }>;
          };
        }).Place;

        if (!PlaceClass?.searchByText) return;

        // Places API (New) Text Search (replaces deprecated PlacesService)
        // Doc: https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        const response = await PlaceClass.searchByText({
          textQuery: 'North Ex Mall, Rohini, New Delhi 110085',
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
          maxResultCount: 1,
          region: 'IN',
        });

        const firstPlace = response?.places?.[0];
        if (!cancelled && firstPlace?.location) {
          const coords = {
            lat: firstPlace.location.lat(),
            lng: firstPlace.location.lng(),
          };
          setOfficePlace({
            position: coords,
            formattedAddress: firstPlace.formattedAddress,
          });
          if (map) {
            map.panTo(coords);
            map.setZoom(15);
          }
        }
      } catch (err) {
        const msg = String(err ?? '');
        if (
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('QuotaExceeded') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void locateOffice();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  if (!officePlace) return null;

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND.legalName}, ${BRAND.address}`
  )}`;

  return (
    <>
      <AdvancedMarker
        position={officePlace.position}
        title={BRAND.legalName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#C2185B"
          borderColor="#3A0A1E"
          glyphColor="#F2B72A"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && (
        <InfoWindow
          position={officePlace.position}
          onCloseClick={() => setInfoOpen(false)}
          pixelOffset={[0, -34]}
        >
          <div className="p-1 max-w-[230px] text-[#3A0A1E]">
            <p className="font-bold text-sm leading-snug">{BRAND.name}</p>
            <p className="text-xs text-[#5B3A47] mt-1 leading-snug">
              {BRAND.address}
            </p>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#C2185B] hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ContactAndMap() {
  const defaultWaUrl = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND.legalName}, ${BRAND.address}`
  )}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 relative py-16 sm:py-24 airlogic-plum-stage text-[#FFF6EC] overflow-hidden"
    >
      <div
        className="absolute inset-0 airlogic-hud-grid opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#F2B72A]">
              Contact &amp; Office Map
            </p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#FFF6EC] leading-[1.05]">
              Speak directly with our New Delhi flight desk
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F9E8EF] max-w-md leading-relaxed">
            Tell us where you are going—we will check licensed aircraft availability and share one clear written quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Direct Contact Details & Instant Actions */}
          <div className="lg:col-span-5 rounded-3xl bg-[#240512]/88 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-extrabold text-[#F2B72A] uppercase tracking-wider">
                  {BRAND.tagline}
                </p>
                <h3 className="mt-1.5 font-heading text-xl sm:text-2xl font-extrabold text-white">
                  {BRAND.legalName}
                </h3>
              </div>

              <ul className="space-y-4 text-sm text-[#F9E8EF]">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#F2B72A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#F0C5D6]">
                      Registered Office
                    </p>
                    <address className="not-italic text-white font-medium mt-0.5 leading-relaxed">
                      {BRAND.address}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#F2B72A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#F0C5D6]">
                      24/7 Flight &amp; Air Ambulance Desk
                    </p>
                    <a
                      href={BRAND.phoneHref}
                      className="text-white font-bold hover:text-[#FFD25A] transition-colors tabular-nums block mt-0.5"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-[#F2B72A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#F0C5D6]">
                      WhatsApp Charter Desk
                    </p>
                    <a
                      href={defaultWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-bold hover:text-[#FFD25A] transition-colors tabular-nums block mt-0.5"
                    >
                      {BRAND.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Instagram
                    className="w-5 h-5 text-[#F2B72A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#F0C5D6]">
                      Instagram
                    </p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-bold hover:text-[#FFD25A] transition-colors block mt-0.5"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#F2B72A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#F0C5D6]">
                      Availability
                    </p>
                    <p className="text-white font-medium mt-0.5">
                      24 hours · 7 days a week for charters &amp; urgent medical flights
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-white/12 flex flex-col sm:flex-row gap-3">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Your Trip</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm font-extrabold hover:bg-[#FFD25A] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Google Map for Airlogic New Delhi Office */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/15 bg-[#240512] shadow-2xl flex flex-col">
            <div className="px-5 py-3.5 bg-[#2C0716] border-b border-white/12 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#FFF6EC] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F2B72A]" aria-hidden="true" />
                <span>North Ex, New Delhi 110085</span>
              </span>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#FFD25A] hover:text-white transition-colors"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative h-[360px] sm:h-[440px] w-full">
              {MAPS_API_KEY ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  language="en"
                  region="IN"
                  libraries={['marker', 'places']}
                >
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={NEW_DELHI_VIEWPORT}
                    defaultZoom={11}
                    gestureHandling="cooperative"
                    streetViewControl={false}
                    mapTypeControl={false}
                    fullscreenControl={true}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    className="w-full h-full"
                  >
                    <OfficeLocationPin />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#2C0716]">
                  <MapPin
                    className="w-8 h-8 text-[#F2B72A] mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-heading text-base font-bold text-white">
                    {BRAND.legalName}
                  </p>
                  <p className="mt-1 text-sm text-[#F0C5D6] max-w-sm">
                    {BRAND.address}
                  </p>
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F2B72A] text-[#3A0A1E] text-sm font-extrabold hover:bg-[#FFD25A] transition-colors"
                  >
                    <span>View Location on Google Maps</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
