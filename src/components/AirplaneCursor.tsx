import { useEffect, useRef, useState } from 'react';

interface TrailDot {
  x: number;
  y: number;
  alpha: number;
  scale: number;
}

const TRAIL_LENGTH = 5;

/**
 * Cute Interactive Airplane Cursor for Desktop
 * Follows the mouse smoothly, banks in the flight direction, emits delicate gold vapour dots
 * while gliding, and gives a playful takeoff glow on interactive links/buttons.
 * Automatically disabled on touch screens and when prefers-reduced-motion is enabled.
 */
export function AirplaneCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressing, setPressing] = useState(false);

  const planeRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const checkEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle('airlogic-plane-cursor-active', active);
    };

    checkEnabled();
    finePointer.addEventListener('change', checkEnabled);
    reducedMotion.addEventListener('change', checkEnabled);

    return () => {
      finePointer.removeEventListener('change', checkEnabled);
      reducedMotion.removeEventListener('change', checkEnabled);
      document.documentElement.classList.remove('airlogic-plane-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let angle = -40; // Cute upward-left pointer angle at rest
    let targetAngle = -40;
    let lastMoveTime = 0;
    let isInside = false;
    let rafId = 0;

    const trail: TrailDot[] = Array.from({ length: TRAIL_LENGTH }, () => ({
      x: -100,
      y: -100,
      alpha: 0,
      scale: 0.4,
    }));

    const isInteractiveElement = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest('a, button, [role="button"], [role="tab"], select, summary, label')
      );
    };

    const isTextInput = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest('input[type="text"], input[type="date"], input[type="number"], input[type="email"], textarea')
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - target.x;
      const dy = e.clientY - target.y;

      target.x = e.clientX;
      target.y = e.clientY;
      lastMoveTime = performance.now();

      if (!isInside) {
        current.x = e.clientX;
        current.y = e.clientY;
        for (const d of trail) {
          d.x = e.clientX;
          d.y = e.clientY;
        }
        isInside = true;
      }

      // Hide plane softly when directly typing inside a text input so text caret stays super clear
      if (isTextInput(e.target)) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setHoveringInteractive(isInteractiveElement(e.target));

      // Rotate airplane smoothly along flight direction when moving fast enough
      if (Math.hypot(dx, dy) > 2.2) {
        const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        // Shortest angular delta interpolation target
        let diff = ((rawDeg - targetAngle + 540) % 360) - 180;
        targetAngle += diff;
      }
    };

    const handleMouseLeave = () => {
      isInside = false;
      setVisible(false);
    };

    const handleMouseDown = () => setPressing(true);
    const handleMouseUp = () => setPressing(false);

    const tick = (now: number) => {
      // Snappy lerp so clicking feels immediate with zero sluggishness
      current.x += (target.x - current.x) * 0.42;
      current.y += (target.y - current.y) * 0.42;

      // Gently settle back toward a cute upward-left angle when idle > 450ms
      const idleMs = now - lastMoveTime;
      if (idleMs > 450) {
        const restAngle = -42;
        const diff = ((restAngle - targetAngle + 540) % 360) - 180;
        targetAngle += diff * 0.05;
      }

      angle += (targetAngle - angle) * 0.22;

      if (planeRef.current) {
        planeRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) rotate(${angle.toFixed(1)}deg)`;
      }

      const speed = Math.hypot(target.x - current.x, target.y - current.y);
      for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.48;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.48;
        trail[i].alpha = Math.min(0.65, speed * 0.055) * ((TRAIL_LENGTH - i) / TRAIL_LENGTH);
      }
      trail[0].x += (current.x - trail[0].x) * 0.55;
      trail[0].y += (current.y - trail[0].y) * 0.55;
      trail[0].alpha = Math.min(0.75, speed * 0.07);

      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const dotEl = dotRefs.current[i];
        if (dotEl) {
          const sizeScale = 1 - i * 0.14;
          dotEl.style.transform = `translate3d(${trail[i].x - 3}px, ${trail[i].y - 3}px, 0) scale(${sizeScale.toFixed(2)})`;
          dotEl.style.opacity = isInside ? trail[i].alpha.toFixed(2) : '0';
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Delicate gold/cream vapour trail puffs */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            dotRefs.current[i] = el;
          }}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F2B72A] shadow-[0_0_6px_rgba(242,183,42,0.75)] will-change-transform"
          style={{ opacity: 0 }}
        />
      ))}

      {/* Cute Mini Airplane Pointer (nose pointing right at 0deg so atan2 aligns naturally) */}
      <div
        ref={planeRef}
        className={`fixed top-0 left-0 -ml-3.5 -mt-3.5 will-change-transform transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`relative flex items-center justify-center transition-transform duration-150 ${
            pressing
              ? 'scale-90'
              : hoveringInteractive
              ? 'scale-125'
              : 'scale-100'
          }`}
        >
          {/* Cute glowing takeoff ring when hovering links/buttons */}
          <span
            className={`absolute inset-[-6px] rounded-full border border-[#F2B72A] transition-all duration-200 ${
              hoveringInteractive
                ? 'opacity-90 scale-100 bg-[#C2185B]/15'
                : 'opacity-0 scale-50'
            }`}
          />

          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            className="drop-shadow-[0_2px_5px_rgba(36,5,18,0.55)]"
          >
            {/* Cute swept main wings */}
            <path
              d="M17.5 14.2L11.8 4.4C11.3 3.6 10.1 3.7 9.8 4.5L9.2 6.2L12.2 14.3H17.5Z"
              fill="#F2B72A"
              stroke="#3A0A1E"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path
              d="M17.5 17.8L11.8 27.6C11.3 28.4 10.1 28.3 9.8 27.5L9.2 25.8L12.2 17.7H17.5Z"
              fill="#F2B72A"
              stroke="#3A0A1E"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            {/* Cute Rani Crimson tail stabilizer */}
            <path
              d="M7.6 14.6L4.2 10.8C3.8 10.3 3 10.6 3.1 11.3L4.4 15.2H7.6Z"
              fill="#C2185B"
              stroke="#3A0A1E"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path
              d="M7.6 17.4L4.2 21.2C3.8 21.7 3 21.4 3.1 20.7L4.4 16.8H7.6Z"
              fill="#C2185B"
              stroke="#3A0A1E"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            {/* Chubby rounded cream fuselage */}
            <path
              d="M4.2 16C4.2 14.3 5.8 13.4 9.5 13.3L22.5 13.1C26.4 13.1 29.2 14.4 29.2 16C29.2 17.6 26.4 18.9 22.5 18.9L9.5 18.7C5.8 18.6 4.2 17.7 4.2 16Z"
              fill="#FFF6EC"
              stroke="#3A0A1E"
              strokeWidth="1.35"
            />
            {/* Cute cockpit windshield */}
            <path
              d="M22.4 14.3C24.5 14.4 25.9 15.1 25.9 16C25.9 16.9 24.5 17.6 22.4 17.7C23.1 16.8 23.1 15.2 22.4 14.3Z"
              fill="#3A0A1E"
            />
            {/* Tiny cabin window dots */}
            <circle cx="19" cy="16" r="0.85" fill="#C2185B" />
            <circle cx="15.8" cy="16" r="0.85" fill="#C2185B" />
          </svg>
        </div>
      </div>
    </div>
  );
}
