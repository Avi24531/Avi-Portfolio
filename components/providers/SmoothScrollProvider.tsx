'use client';

/**
 * SmoothScrollProvider
 *
 * Wraps the site root with Lenis smooth/inertia scrolling and keeps it
 * in sync with GSAP ScrollTrigger (used by ScrollRevealText).
 *
 * Integration strategy
 * ────────────────────
 * 1. ReactLenis root={true}   → global document-level scroll (no extra DOM nodes)
 * 2. autoRaf: false           → Lenis does NOT start its own requestAnimationFrame
 * 3. gsap.ticker.add(raf)     → GSAP drives Lenis each frame (shared RAF cycle)
 * 4. lenis.on('scroll', ScrollTrigger.update)
 *                             → every Lenis scroll event notifies ScrollTrigger of the
 *                               real scroll position, keeping scrub-tied animations in sync
 * 5. gsap.ticker.lagSmoothing(0)
 *                             → disables GSAP's built-in lag compensation which would
 *                               fight Lenis's own inertia curve
 *
 * Nothing in this file changes section layout, spacing, or JSX structure.
 */

import { ReactNode, useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register once at module level — safe to call multiple times
gsap.registerPlugin(ScrollTrigger);

/**
 * GSAPSync — must be rendered *inside* ReactLenis so it can access the
 * Lenis instance via context through useLenis().
 * Renders no DOM nodes.
 */
function GSAPSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    // Notify ScrollTrigger of the current scroll position on every Lenis tick
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis via GSAP's ticker instead of its own RAF so both
    // share one animation loop — prevents drift between smooth scroll
    // position and scrub-tied GSAP animations
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);

    // Disable GSAP lag smoothing — Lenis has its own inertia, GSAP's
    // lag compensation would create a double-smoothing artefact
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(raf);
    };
  }, [lenis]);

  return null;
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        // Feel: 1.2s inertia with an exponential ease-out curve
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        // CRITICAL: disable Lenis's own RAF — GSAP ticker drives it instead
        autoRaf: false,
      }}
    >
      {/* Wire Lenis ↔ GSAP ScrollTrigger — zero DOM output */}
      <GSAPSync />
      {children}
    </ReactLenis>
  );
}
