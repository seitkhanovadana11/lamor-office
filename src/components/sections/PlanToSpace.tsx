"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { SplitWords } from "@/components/ui/SplitWords";
import type { createSpaceScene } from "@/components/three/createSpaceScene";

const stages = [
  { t: "Планировка", d: "Ваш план, размеры и техническое задание" },
  { t: "Объём", d: "Стены, проёмы, высоты — точно по чертежу" },
  { t: "Материалы и свет", d: "Атмосфера, которую вы задумали" },
];
const hud = ["Plan view · 1:50", "Axonometry", "Render preview"];

export function PlanToSpace() {
  const pin = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const hudRef = useRef<HTMLSpanElement>(null);
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let scene: ReturnType<typeof createSpaceScene> | null = null;
    let progress = prefersReducedMotion() ? 1 : 0;
    let lastStage = -1;
    const cleanups: (() => void)[] = [];

    const update = (p: number) => {
      progress = p;
      scene?.setProgress(p);
      const s = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
      if (s !== lastStage) {
        lastStage = s;
        setStage(s);
        if (hudRef.current) hudRef.current.textContent = hud[s];
      }
      if (pctRef.current) pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, "0")}%`;
    };

    // scroll driver is created immediately so pin spacing is measured in page order
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: pin.current!,
        start: "top top",
        end: "+=170%",
        pin: true,
        scrub: 0.8,
        onUpdate: (s) => update(s.progress),
      });
    });
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: pin.current!,
        start: "top 75%",
        end: "bottom 35%",
        scrub: 0.5,
        onUpdate: (s) => update(s.progress),
      });
    });
    update(progress);

    const init = async () => {
      try {
        const mod = await import("@/components/three/createSpaceScene");
        if (disposed || !canvasRef.current) return;
        scene = mod.createSpaceScene(canvasRef.current, { mobile: window.matchMedia("(max-width: 1023px)").matches });
        scene.setProgress(progress);
        // re-measure on the next frames: layout may still be settling (pin spacer, fonts)
        requestAnimationFrame(() => requestAnimationFrame(() => scene?.resize()));
      } catch {
        setFailed(true);
        return;
      }

      if (window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
        const el = holder.current!;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          scene?.setPointer((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
        };
        el.addEventListener("pointermove", move);
        cleanups.push(() => el.removeEventListener("pointermove", move));
      }
      const ro = new ResizeObserver(() => scene?.resize());
      ro.observe(holder.current!);
      cleanups.push(() => ro.disconnect());
    };

    // lazy: load three.js only when the section approaches the viewport
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          init();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(pin.current!);

    return () => {
      disposed = true;
      io.disconnect();
      mm.revert();
      cleanups.forEach((c) => c());
      scene?.dispose();
    };
  }, []);

  return (
    <section className="space" aria-labelledby="space-title">
      <div ref={pin} className="space__pin">
        <div className="wrap space__layout">
          <div className="space__text">
            <p className="eyebrow" data-fade>
              Plan → Space
            </p>
            <h2 id="space-title" className="h2" style={{ marginTop: 24 }} data-split>
              <SplitWords parts={["Из линий —", { it: "в пространство." }]} />
            </h2>
            <p className="body" style={{ marginTop: 24 }} data-fade>
              Вы присылаете планировку и концепцию. Мы переводим их в объём, материалы и свет — без изменения ваших
              решений.
            </p>
            <ol className="space__steps">
              {stages.map((s, i) => (
                <li key={s.t} className={`space__step${stage === i ? " is-active" : ""}`}>
                  <span className="label">0{i + 1}</span>
                  <span>
                    <b>{s.t}</b>
                    <br />
                    {s.d}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div ref={holder} className="space__canvas" data-cursor="Вращать">
            {failed ? (
              <svg className="space__fallback" viewBox="0 0 100 70" aria-hidden="true">
                <rect x="0" y="0" width="100" height="70" />
                <path d="M44 0 V24 M44 34 V70 M0 38 H14 M0 50 H14" />
              </svg>
            ) : (
              <canvas ref={canvasRef} aria-label="Трёхмерная схема: планировка превращается в интерьер" role="img" />
            )}
            <div className="space__hud" aria-hidden="true">
              <div className="space__hud-row label">
                <span ref={hudRef}>{hud[0]}</span>
                <span ref={pctRef}>000%</span>
              </div>
              <div className="space__hud-row label">
                <span>10.0 × 7.0 м</span>
                <span>H 2.80</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
