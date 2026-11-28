"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { img } from "@/config/images";
import { BeforeWire } from "./Drawings";

export function BeforeAfter() {
  const frame = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);

  const set = (v: number) => frame.current?.style.setProperty("--pos", `${v}%`);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const state = { v: 50 };
    const tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        set(state.v);
        if (range.current) range.current.value = String(Math.round(state.v));
      },
    });
    tl.to(state, { v: 82, duration: 1.1, ease: "power2.inOut" })
      .to(state, { v: 24, duration: 1.4, ease: "power2.inOut" })
      .to(state, { v: 50, duration: 1, ease: "power2.inOut" });
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          tl.play();
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(frame.current!);
    const stop = () => tl.kill();
    range.current?.addEventListener("pointerdown", stop, { once: true });
    return () => {
      io.disconnect();
      tl.kill();
    };
  }, []);

  return (
    <div className="ba">
      <div className="ba__text">
        <p className="eyebrow" data-fade>
          Before / After
        </p>
        <h3 className="h3" style={{ marginTop: 20 }} data-fade>
          От черновой модели — к финальной подаче
        </h3>
        <p className="body" style={{ marginTop: 16 }} data-fade>
          Потяните разделитель: та же камера, тот же ракурс, ваши материалы. Мы сохраняем композицию, которую вы задали.
        </p>
      </div>
      <div ref={frame} className="ba__frame" data-cursor="Тянуть" data-clip>
        <div className="ba__layer">
          <Image src={img.caseLiving3.src} alt={img.caseLiving3.alt} fill sizes="(min-width:1024px) 75vw, 100vw" />
        </div>
        <div className="ba__layer ba__before" aria-hidden="true">
          <Image src={img.caseLiving3.src} alt="" fill sizes="(min-width:1024px) 75vw, 100vw" />
        </div>
        <BeforeWire />
        <span className="chip ba__tag ba__tag--l">Черновая модель</span>
        <span className="chip chip--dark ba__tag ba__tag--r">Финальная визуализация</span>
        <input
          ref={range}
          className="ba__range"
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          aria-label="Сравнение: черновая модель и финальная визуализация"
          onInput={(e) => set(Number((e.target as HTMLInputElement).value))}
        />
        <div className="ba__bar" aria-hidden="true">
          <span className="ba__knob">⟷</span>
        </div>
      </div>
    </div>
  );
}
