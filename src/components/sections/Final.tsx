"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MQ } from "@/lib/gsap";
import { img } from "@/config/images";
import { waLink } from "@/config/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { Button } from "@/components/ui/Button";

export function Final() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // the frame opens like a window as you arrive
      gsap.fromTo(
        el.querySelector(".final__media"),
        { clipPath: "inset(12% 18% 12% 18%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 90%", end: "top 10%", scrub: true },
        },
      );
    });
    mm.add(MQ.desktop, () => {
      gsap.fromTo(
        el.querySelector(".final__media-inner"),
        { yPercent: -6, scale: 1.12 },
        { yPercent: 6, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="final" id="contact" aria-labelledby="final-title">
      <div className="final__media">
        <div className="final__media-inner">
          <Image src={img.final.src} alt={img.final.alt} fill sizes="100vw" />
        </div>
      </div>
      <div className="wrap final__content">
        <p className="eyebrow" style={{ color: "rgba(244,240,232,.75)" }} data-fade>
          (09) — Следующий проект
        </p>
        <h2 id="final-title" className="display final__title" data-split>
          <SplitWords parts={["Больше времени на дизайн.\n", { it: "Больше возможностей для роста." }]} />
        </h2>
        <div className="final__row">
          <p data-fade>Передайте production нам. Сосредоточьтесь на том, что действительно двигает ваш бизнес вперёд.</p>
          <div data-fade>
            <Button href={waLink()} variant="light">
              Обсудить первый проект
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
