'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * FadeUp — SSR-safe scroll-reveal animation.
 *
 * Strategy: The server renders elements FULLY VISIBLE (no initial opacity/transform).
 * After client hydration, a useEffect sets opacity:0 + translateY:24px, then an
 * IntersectionObserver triggers the CSS transition when the element enters the viewport.
 *
 * This means:
 *  - SSR: element is visible → no layout height collapse possible
 *  - Client (pre-JS): element is visible → no layout collapse
 *  - Client (post-hydration): element animates in cleanly
 *  - box model: a plain <div> is always block-level → layout height ALWAYS reserved
 */
export function FadeUp({ children, delay = 0, className = '' }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Apply initial invisible state only after hydration on the client.
    // This avoids any SSR mismatch and guarantees the element holds its
    // layout dimensions (the div is block-level and its children define its height).
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Small rAF so the browser has painted the initial state
            requestAnimationFrame(() => {
              el.style.transition = [
                `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
                `transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
              ].join(', ');
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            });
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.05, rootMargin: '-40px 0px -40px 0px' }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [delay]);

  // Plain <div> — always block-level, always reserves full layout height.
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
