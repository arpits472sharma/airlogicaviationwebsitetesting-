import { ArrowRight, CheckCheck, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  HOW_IT_WORKS_STEPS,
  REAL_PHOTOS,
  WHO_WE_FLY,
  WHY_AIRLOGIC,
  buildWhatsAppUrl,
} from '../data/airlogicData';
import { RealPhoto } from './AircraftVectors';
import { AnimatedStepNumber } from './AnimatedNumbers';

export function TrustAndProcess() {
  const processWhatsApp = buildWhatsAppUrl(
    'Hi Airlogic, CHARTER. Date: · From: · To: · Flyers:'
  );

  return (
    <>
      {/* BLOCK 5: Who We Fly */}
      <section
        id="who-we-fly"
        className="scroll-mt-20 py-16 sm:py-24 bg-[#F9E8EF] border-b border-[#F0D6E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-[#C2185B]">Who We Fly</p>
              <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                Built for travellers who cannot afford delays
              </h2>
            </div>
            <p className="text-base text-[#5B3A47] leading-relaxed max-w-md">
              From boardrooms and destination weddings to critical hospital transfers and campaign tours, every flight is planned around the people onboard.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHO_WE_FLY.map((profile, idx) => (
              <article
                key={profile.id}
                className="group rounded-2xl bg-white border border-[#F0D6E0] p-6 flex flex-col justify-between hover:border-[#C2185B]/45 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#C2185B] uppercase tracking-wider">
                      {profile.tag}
                    </span>
                    <AnimatedStepNumber
                      value={`0${idx + 1}`}
                      delayMs={idx * 80}
                      variant="subtle"
                    />
                  </div>
                  <h3 className="mt-2.5 font-heading text-xl font-extrabold text-[#3A0A1E]">
                    {profile.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5B3A47] leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F0D6E0]">
                  <a
                    href={buildWhatsAppUrl(profile.whatsappPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3A0A1E] hover:text-[#C2185B] transition-colors"
                  >
                    <span>Plan this trip on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 6: Why Us + Safety (About Us + Founder Portrait) */}
      <section id="about" className="scroll-mt-20 py-16 sm:py-24 bg-[#FFF6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-extrabold text-[#C2185B]">
                  Why Us &amp; Safety
                </p>
                <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
                  The road costs you a day. The wrong operator costs more.
                </h2>
                <p className="mt-4 text-base text-[#5B3A47] leading-relaxed">
                  Private aviation in India should feel calm and honest. At {BRAND.legalName}, we verify aircraft availability directly with DGCA-licensed operators and put every safety, weather, and billing detail in writing before you confirm.
                </p>
              </div>

              {/* Real Founder Spotlight Card */}
              <div className="rounded-2xl bg-[#3A0A1E] text-[#FFF6EC] p-5 flex items-center gap-4 border border-[#6B0D32] shadow-lg">
                <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0 border border-[#F2B72A]/40">
                  <RealPhoto
                    src={REAL_PHOTOS.founderPortrait}
                    alt="Capt. Manish Dhiman, Founder and Director of Airlogic Aviation"
                    objectPosition="center top"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#F2B72A]">
                    Founder &amp; Director
                  </p>
                  <p className="font-heading text-lg font-extrabold text-white mt-0.5">
                    Capt. Manish Dhiman
                  </p>
                  <p className="text-xs text-[#F9E8EF] mt-1 leading-relaxed">
                    “Every charter—whether a wedding helicopter, corporate jet, or ICU transfer—starts with honest timing and verifiable safety.”
                  </p>
                </div>
              </div>

              {/* Safety Verification Commitment Strip */}
              <div className="rounded-2xl bg-[#F9E8EF] border border-[#F0D6E0] p-5 flex items-start gap-3.5">
                <ShieldCheck
                  className="w-6 h-6 text-[#C2185B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-[#3A0A1E]">
                  <p className="font-extrabold">DGCA-licensed operators only</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#5B3A47] leading-relaxed">
                    Captain weather minimums, aircraft maintenance release, and airport/helipad clearances are verified before every departure.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_AIRLOGIC.map((pillar, idx) => (
                <div
                  key={pillar.number}
                  className="group rounded-2xl bg-white border border-[#F0D6E0] p-6 sm:p-7 flex flex-col justify-between hover:border-[#C2185B]/45 hover:shadow-lg transition-all"
                >
                  <div>
                    <AnimatedStepNumber
                      value={pillar.number}
                      delayMs={idx * 100}
                      variant="plum"
                    />
                    <h3 className="mt-4 font-heading text-xl font-extrabold text-[#3A0A1E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5B3A47] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 7: How It Works (5 WhatsApp Steps + Chat Mockup) */}
      <section
        id="how-it-works"
        className="scroll-mt-20 py-16 sm:py-24 bg-[#F9E8EF] border-y border-[#F0D6E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#C2185B]">How it works</p>
            <h2 className="mt-2 font-display-caps text-3xl sm:text-5xl text-[#3A0A1E] leading-[1.05]">
              Five steps. All on WhatsApp.
            </h2>
            <p className="mt-3 text-base text-[#5B3A47] leading-relaxed">
              No long forms or call-centre transfers. Message our flight desk directly and keep your quote, schedule, and crew details in one thread.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <ol className="relative lg:col-span-7 space-y-3.5">
              {/* Subtle vertical dashed flight track behind step numbers */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-[43px] top-10 bottom-10 w-px border-l-2 border-dashed border-[#C2185B]/30 pointer-events-none"
              />
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="group relative flex items-start gap-4 rounded-2xl bg-white border border-[#F0D6E0] p-5 hover:border-[#C2185B]/45 hover:shadow-md transition-all"
                >
                  <AnimatedStepNumber
                    value={item.step}
                    delayMs={idx * 105}
                    variant="rani"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-extrabold text-[#3A0A1E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5B3A47] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* WhatsApp Thread Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#F0D6E0] bg-white shadow-xl shadow-[#3A0A1E]/10">
                <div className="bg-[#3A0A1E] text-white px-5 py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#F2B72A] text-[#3A0A1E] font-display-caps text-base flex items-center justify-center shrink-0">
                      AA
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold leading-tight">
                        Airlogic Flight Desk
                      </p>
                      <p className="text-xs text-[#F0C5D6] tabular-nums">
                        {BRAND.whatsappDisplay} · 24/7 Desk
                      </p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-[#F2B72A] shrink-0" aria-hidden="true" />
                </div>

                <div className="bg-[#ECE5DD] p-4 sm:p-5 space-y-3.5 text-sm">
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-none bg-[#DCF8C6] text-[#1D1D1D] p-3.5 shadow-xs">
                    <p className="leading-snug">
                      Hi Airlogic, CHARTER. Date: 18 Nov · From: Delhi · To: Udaipur (same-day return) · Flyers: 6
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-600 flex items-center justify-end gap-1 tabular-nums">
                      <span>10:12 AM</span>
                      <CheckCheck className="w-3.5 h-3.5 text-[#075E54]" aria-hidden="true" />
                    </p>
                  </div>

                  <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-none bg-white text-[#1D1D1D] p-3.5 shadow-xs">
                    <p className="font-bold text-[#3A0A1E] text-xs mb-1">
                      Airlogic Flight Desk
                    </p>
                    <p className="leading-snug text-[#4A2A37]">
                      Thank you. Checking licensed 6-seat light jet &amp; turboprop availability ex-Delhi now. Sending one written quote shortly.
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-500 text-right tabular-nums">
                      10:15 AM
                    </p>
                  </div>

                  <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-none bg-white text-[#1D1D1D] p-3.5 shadow-xs">
                    <p className="font-bold text-[#3A0A1E] text-xs mb-1">
                      Written Quote · Delhi ↔ Udaipur
                    </p>
                    <ul className="text-xs text-[#4A2A37] space-y-1">
                      <li>• Aircraft: 6-seat Light Jet (licensed operator)</li>
                      <li>• Flight time: ~1 hr 10 min each way</li>
                      <li>• Includes: Flying hrs, airport handling, standby &amp; GST</li>
                      <li>• Total all-in: Shared clearly in written PDF</li>
                    </ul>
                    <p className="mt-1.5 text-[11px] text-slate-500 text-right tabular-nums">
                      10:28 AM
                    </p>
                  </div>

                  <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-none bg-[#DCF8C6] text-[#1D1D1D] p-3 shadow-xs">
                    <p className="leading-snug">
                      Clear and honest. Confirmed—sharing passenger IDs now.
                    </p>
                    <p className="mt-1 text-[11px] text-slate-600 flex items-center justify-end gap-1 tabular-nums">
                      <span>10:34 AM</span>
                      <CheckCheck className="w-3.5 h-3.5 text-[#075E54]" aria-hidden="true" />
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white border-t border-[#F0D6E0]">
                  <a
                    href={processWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#178545] text-white text-sm font-bold hover:bg-[#136E39] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Message Airlogic on WhatsApp</span>
                  </a>
                  <p className="mt-2.5 text-xs text-[#5B3A47] text-center">
                    Helicopter charters: {BRAND.helicopterNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
