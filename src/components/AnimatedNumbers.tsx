import { useEffect, useRef, useState } from 'react';

function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return { ref, inView };
}

interface AnimatedStepNumberProps {
  value: string;
  delayMs?: number;
  variant?: 'plum' | 'rani' | 'overlay' | 'subtle';
}

/**
 * Cool scroll-triggered rolling odometer & glowing aviation gate number badge.
 * Smoothly rolls from 00 up to the target step number (e.g. 01–06) when entering view,
 * with a golden sheen sweep and subtle orbiting dashed halo.
 */
export function AnimatedStepNumber({
  value,
  delayMs = 0,
  variant = 'plum',
}: AnimatedStepNumberProps) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>();
  const targetNum = Number.parseInt(value, 10);
  const isNumeric = !Number.isNaN(targetNum);
  const paddedLength = value.length;

  const [display, setDisplay] = useState(value);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!inView || !isNumeric) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      setSettled(true);
      return;
    }

    let timerId = 0;
    let rafId = 0;

    timerId = window.setTimeout(() => {
      const duration = 620;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        // Ease-out expo for crisp aviation counter settle
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.max(0, Math.round(eased * targetNum));
        setDisplay(String(current).padStart(paddedLength, '0'));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
          setSettled(true);
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      window.cancelAnimationFrame(rafId);
    };
  }, [inView, isNumeric, targetNum, paddedLength, value, delayMs]);

  if (variant === 'overlay') {
    return (
      <span
        ref={ref}
        className={`relative inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#3A0A1E]/85 border border-[#F2B72A]/55 text-xs font-extrabold text-[#FFD25A] tabular-nums overflow-hidden shadow-md ${
          inView ? 'animate-number-pop' : 'opacity-0'
        }`}
        style={{ animationDelay: `${delayMs}ms` }}
      >
        <span className="relative z-10">{display}</span>
        {settled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-gold-sheen"
          />
        )}
      </span>
    );
  }

  if (variant === 'subtle') {
    return (
      <span
        ref={ref}
        className={`relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFF6EC] border border-[#F0D6E0] text-[#C2185B] font-display-caps text-base tabular-nums overflow-hidden group-hover:bg-[#3A0A1E] group-hover:text-[#FFD25A] group-hover:border-[#F2B72A] group-hover:scale-110 transition-all duration-200 ${
          inView ? 'animate-number-pop' : 'opacity-0'
        }`}
        style={{ animationDelay: `${delayMs}ms` }}
      >
        <span className="relative z-10">{display}</span>
        {settled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F2B72A]/45 to-transparent animate-gold-sheen"
          />
        )}
      </span>
    );
  }

  const isRani = variant === 'rani';

  return (
    <span
      ref={ref}
      className={`relative inline-flex items-center justify-center w-12 h-12 rounded-2xl font-display-caps text-lg shrink-0 tabular-nums overflow-hidden shadow-md transition-transform duration-200 group-hover:scale-110 ${
        isRani
          ? 'bg-gradient-to-br from-[#C2185B] to-[#8E0E42] text-white shadow-[#C2185B]/25'
          : 'bg-gradient-to-br from-[#3A0A1E] to-[#6B0D32] text-[#F2B72A] shadow-[#3A0A1E]/25'
      } ${inView ? 'animate-number-pop' : 'opacity-0'}`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {/* Rotating subtle aviation radar ring inside badge */}
      <svg
        viewBox="0 0 48 48"
        className="absolute inset-0.5 w-[calc(100%-4px)] h-[calc(100%-4px)] pointer-events-none opacity-45 animate-badge-ring"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke={isRani ? '#FFD25A' : '#F2B72A'}
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
      </svg>

      <span className="relative z-10">{display}</span>

      {/* Golden sheen sweep upon settle */}
      {settled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-gold-sheen"
        />
      )}
    </span>
  );
}

interface AnimatedStatDisplayProps {
  value: string;
  delayMs?: number;
  className?: string;
}

/**
 * Cool airport departure-board flip/roll animation for Trust Numbers & Ratings.
 * Smoothly animates real numbers (e.g. "24/7") and runs a short departure-board
 * cycle before settling cleanly onto honest placeholder tokens like "[XX]+" or "[4.X]".
 */
export function AnimatedStatDisplay({
  value,
  delayMs = 0,
  className = '',
}: AnimatedStatDisplayProps) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>();
  const [display, setDisplay] = useState(value);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      setSettled(true);
      return;
    }

    let timerId = 0;
    let intervalId = 0;
    let rafId = 0;

    timerId = window.setTimeout(() => {
      // Case 1: "24/7" real numeric ratio — smooth count-up
      if (value === '24/7') {
        const duration = 720;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const hrs = Math.max(1, Math.round(eased * 24));
          const days = Math.max(1, Math.round(eased * 7));
          setDisplay(`${hrs}/${days}`);
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setDisplay(value);
            setSettled(true);
          }
        };
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Case 2: Placeholder tokens like "[XX]+" or "[4.X]" — airport split-flap cycle settling onto placeholder
      const frames =
        value === '[4.X]'
          ? ['[4.1]', '[4.5]', '[4.8]', '[4.9]', value]
          : ['[12]+', '[28]+', '[54]+', '[80]+', value];

      let frameIdx = 0;
      intervalId = window.setInterval(() => {
        setDisplay(frames[frameIdx]);
        frameIdx += 1;
        if (frameIdx >= frames.length) {
          window.clearInterval(intervalId);
          setSettled(true);
        }
      }, 95);
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      window.clearInterval(intervalId);
      window.cancelAnimationFrame(rafId);
    };
  }, [inView, value, delayMs]);

  return (
    <span
      ref={ref}
      className={`relative inline-block overflow-hidden tabular-nums ${
        inView ? 'animate-number-pop' : 'opacity-0'
      } ${className}`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <span className="relative z-10">{display}</span>
      {settled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F2B72A]/45 to-transparent animate-gold-sheen"
        />
      )}
    </span>
  );
}
