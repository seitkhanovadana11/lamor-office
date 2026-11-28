"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fires once the preloader has finished (or immediately if already done). */
export function onSiteReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & { __lamorReady?: boolean };
  if (w.__lamorReady) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("lamor:ready", handler, { once: true });
  return () => window.removeEventListener("lamor:ready", handler);
}

export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
};

export { gsap, ScrollTrigger };
