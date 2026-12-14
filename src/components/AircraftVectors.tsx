import { useState } from 'react';
import { BRAND } from '../data/airlogicData';

/**
 * Airlogic Aviation Brand Logo
 * Loads official WebP logo with automatic crisp inline SVG fallback.
 */
export function BrandLogo({ dark = false }: { dark?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="36" height="36" rx="10" fill={dark ? '#6B0D32' : '#3A0A1E'} />
          <path d="M8 23.5L26.5 11.5L19.5 25L16.5 19.5L8 23.5Z" fill="#F2B72A" />
          <path
            d="M16.5 19.5L26.5 11.5"
            stroke="#FFF6EC"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`font-heading text-lg font-extrabold tracking-tight ${
            dark ? 'text-[#FFF6EC]' : 'text-[#3A0A1E]'
          }`}
        >
          Airlogic <span className="text-[#F2B72A]">Aviation</span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={BRAND.logoUrl}
      alt="Airlogic Aviation"
      width={205}
      height={62}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`h-9 sm:h-11 w-auto object-contain shrink-0 ${
        dark ? 'brightness-0 invert' : ''
      }`}
    />
  );
}

/**
 * Clean Inline SVG Fallback for offline/restricted network edge cases
 */
export function AircraftProfileSvg({
  type,
  tone = 'dark',
}: {
  type: 'jet' | 'helicopter' | 'ambulance' | 'leasing';
  tone?: 'light' | 'dark';
}) {
  const strokeMain = tone === 'dark' ? '#FFF6EC' : '#3A0A1E';
  const fillSoft = tone === 'dark' ? 'rgba(255,246,236,0.08)' : 'rgba(58,10,30,0.06)';
  const accent = '#F2B72A';

  if (type === 'helicopter') {
    return (
      <svg viewBox="0 0 220 96" className="w-44 h-20" aria-hidden="true">
        <line x1="26" y1="20" x2="188" y2="20" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="108" y1="20" x2="108" y2="33" stroke={strokeMain} strokeWidth="3" />
        <path d="M 78 46 L 22 42 L 16 27 L 26 27 L 31 38 L 82 39 Z" fill={fillSoft} stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="21" cy="34" r="6" fill="none" stroke={accent} strokeWidth="1.8" />
        <path d="M 76 34 C 96 29 138 30 158 42 C 166 47 168 55 162 60 C 148 64 96 64 76 58 Z" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
        <line x1="80" y1="53" x2="156" y2="53" stroke={accent} strokeWidth="2" />
        <path d="M 94 62 L 94 74 M 136 62 L 136 74 M 78 74 L 156 74 C 161 74 164 71 166 69" stroke={strokeMain} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 96" className="w-44 h-20" aria-hidden="true">
      <path d="M 40 48 L 22 18 L 35 18 L 58 46 Z" fill={fillSoft} stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M 16 18 L 44 18 L 40 23 L 19 23 Z" fill={accent} />
      <path
        d="M 32 51 C 58 43 148 42 182 47 C 196 49 204 53 206 57 C 199 61 182 63 160 63 L 44 63 C 33 63 27 57 32 51 Z"
        fill={fillSoft}
        stroke={strokeMain}
        strokeWidth="2"
      />
      <line x1="42" y1="57" x2="194" y2="57" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <path d="M 96 58 L 136 75 L 150 74 L 126 58 Z" fill={fillSoft} stroke={strokeMain} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Resilient RealPhoto Component
 */
export function RealPhoto({
  src,
  alt,
  fallbackType = 'jet',
  priority = false,
  objectPosition = 'center center',
  className = '',
  imgClassName = '',
}: {
  src: string;
  alt: string;
  fallbackType?: 'jet' | 'helicopter' | 'ambulance' | 'leasing';
  priority?: boolean;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#3A0A1E] text-[#F9E8EF] p-6 ${className}`}
      >
        <AircraftProfileSvg type={fallbackType} tone="dark" />
        <span className="mt-2 text-xs text-[#F9E8EF]/80 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#3A0A1E] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
