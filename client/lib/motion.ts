import { useEffect, useState } from "react";
import type { Variants } from "framer-motion";

/**
 * Shared motion language for the whole experience.
 * One easing curve + a small set of variants keeps timing consistent
 * across sections instead of re-declaring transitions ad hoc.
 */
export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_SOFT = [0.22, 0.61, 0.36, 1] as const;

/** Fade + rise. `custom` is the stagger index (multiplied into the delay). */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE, delay: i * 0.09 },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
};

/** Container that staggers its children when it scrolls into view. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

/** Standard whileInView props so sections reveal once, generously in view. */
export const inView = {
  initial: "hidden" as const,
  whileInView: "show" as const,
  viewport: { once: true, amount: 0.3 },
};

/** True when the user asked the OS to reduce motion. Safe on the server. */
export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Reactive version of {@link prefersReducedMotion} for imperative animation
 * (Three.js, GSAP) that can't read a Framer context. Re-renders the consumer
 * when the OS setting is toggled, so no reload is needed.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
