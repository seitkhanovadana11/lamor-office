"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MQ, onSiteReady } from "@/lib/gsap";
import { img } from "@/config/images";
import { site } from "@/config/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {}, el);
    const mm = gsap.matchMedia();

    const off = onSiteReady(() => {
      ctx.add(() => {
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const mobile = window.matchMedia("(max-width: 1023px)").matches;
          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          tl.fromTo(
            ".hero__media",
            { clipPath: mobile ? "inset(18% 12% 30% 12%)" : "inset(16% 38% 16% 38%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.9, ease: "expo.inOut" },
          )
            .fromTo(".hero__media-inner", { scale: 1.4 }, { scale: 1, duration: 2.6, ease: "expo.out" }, 0)
            .fromTo(".hero__grid span", { scaleY: 0 }, { scaleY: 1, duration: 1.6, stagger: 0.06, ease: "expo.inOut" }, 0.2)
            .fromTo(".hero__title .sw > span", { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.07 }, 1.0)
            .to(".hero [data-fade]", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.4);
        });

        // scroll choreography: slow parallax + gentle zoom + content lift
        mm.add(MQ.desktop, () => {
          const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
          gsap.to(".hero__media-inner", { yPercent: 14, scale: 1.08, ease: "none", scrollTrigger: st });
          gsap.to(".hero__content", { yPercent: -14, opacity: 0.15, ease: "none", scrollTrigger: st });
        });
        mm.add(MQ.mobile, () => {
          gsap.to(".hero__media-inner", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
          });
        });
      });
    });

    return () => {
      off();
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="hero" id="top" data-hero aria-labelledby="hero-title">
      <div className="hero__media">
        <div className="hero__media-inner">
          <Image src={img.hero.src} alt={img.hero.alt} fill priority sizes="100vw" quality={80} />
        </div>
        <div className="hero__shade" />
      </div>

      <div className="hero__grid" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="hero__meta label" data-fade>
        <span>(01) External production studio</span>
        <span>KZ · Remote · 2026</span>
      </div>

      <div className="wrap hero__content">
        <h1 id="hero-title" className="display hero__title" data-split>
          <SplitWords parts={["Вы создаёте интерьеры.\n", { it: "Мы освобождаем вам время." }]} />
        </h1>

        <div className="hero__bottom">
          <p className="hero__sub" data-fade>
            Lamor Office — ваш внешний production-отдел. Берём на себя 3D-визуализацию, 3D-туры и рабочую документацию,
            пока вы развиваете проекты и работаете с клиентами.
          </p>
          <div style={{ display: "grid", gap: 18 }}>
            <div className="hero__actions" data-fade>
              <Button href="#request" variant="light">
                Попробовать на одной комнате
              </Button>
              <Button href="#work" variant="ghost">
                Посмотреть наши работы
              </Button>
            </div>
            <p className="hero__caption label" data-fade>
              <i aria-hidden="true" />
              {site.region}
            </p>
          </div>
          <a href="#freedom" className="hero__scroll label" data-fade aria-label="Прокрутить к следующему разделу">
            <span className="hero__scroll-line" />
            Scroll
          </a>
        </div>
      </div>
    </section>
  );
}
