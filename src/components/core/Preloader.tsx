"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Architectural preloader: a floor-plan square draws itself while a counter
 * runs to 100, then the curtain lifts and the site receives "lamor:ready".
 * Shown once per session.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const finish = () => {
      window.__lamorReady = true;
      window.dispatchEvent(new Event("lamor:ready"));
    };

    const seen = sessionStorage.getItem("lamor-loaded");
    if (seen || prefersReducedMotion()) {
      setGone(true);
      finish();
      return;
    }
    sessionStorage.setItem("lamor-loaded", "1");
    document.documentElement.style.overflow = "hidden";

    const count = el.querySelector<HTMLElement>(".preloader__count")!;
    const paths = el.querySelectorAll<SVGGeometryElement>("[data-draw]");
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });

    const state = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        setGone(true);
      },
    });
    tl.to(paths, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut", stagger: 0.08 }, 0)
      .to(state, {
        v: 100,
        duration: 1.7,
        ease: "power2.inOut",
        onUpdate: () => (count.textContent = String(Math.round(state.v)).padStart(3, "0")),
      }, 0)
      .to(el.querySelector(".preloader__bar"), { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0)
      .add(finish, "+=0.05")
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "<");

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="preloader" aria-hidden="true" style={{ clipPath: "inset(0 0 0 0)" }}>
      <div className="preloader__inner">
        <div className="preloader__top label">
          <span>Lamor Office</span>
          <span>Production для дизайнеров интерьера</span>
        </div>
        <div className="preloader__center">
          <div className="preloader__mark">
            <svg viewBox="0 0 100 100">
              <rect data-draw x="10" y="10" width="80" height="80" />
              <path data-draw d="M10 46 H48 V90" />
              <path data-draw d="M48 66 H90" />
              <path data-draw d="M62 10 V30 A16 16 0 0 1 78 46" />
              <line data-draw x1="0" y1="10" x2="100" y2="10" opacity="0.35" />
              <line data-draw x1="90" y1="0" x2="90" y2="100" opacity="0.35" />
            </svg>
          </div>
        </div>
        <div className="preloader__bottom">
          <span className="label">Загружаем пространство</span>
          <span className="preloader__count">000</span>
        </div>
      </div>
      <span className="preloader__bar" />
    </div>
  );
}
