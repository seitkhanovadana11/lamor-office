"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, MQ } from "@/lib/gsap";

/**
 * Declarative scroll reveals used across sections:
 *  [data-split]     — masked word-by-word rise (needs <SplitWords/>)
 *  [data-fade]      — fade + lift (optional data-delay)
 *  [data-clip]      — image clip-path reveal from bottom
 *  [data-line]      — hairline draws from left
 *  [data-parallax]  — vertical parallax, value = % of travel (desktop only)
 * Hero is excluded (it is choreographed separately) via [data-hero].
 */
export function Reveals() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = (s: string) =>
        gsap.utils.toArray<HTMLElement>(s).filter((el) => !el.closest("[data-hero]"));

      q("[data-split]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".sw > span"),
          { y: 0, yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      q("[data-fade]").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          delay: parseFloat(el.dataset.delay || "0"),
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      q("[data-clip]").forEach((el) => {
        const inner = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: "expo.inOut" });
        if (inner) tl.from(inner, { scale: 1.3, duration: 1.8, ease: "expo.out" }, 0);
      });

      q("[data-line]").forEach((el) => {
        gsap.to(el, {
          scaleX: 1,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });

    mm.add(MQ.desktop, () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = parseFloat(el.dataset.parallax || "10");
        gsap.fromTo(
          el,
          { yPercent: -amt },
          {
            yPercent: amt,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(id);
      mm.revert();
    };
  }, []);

  return null;
}
