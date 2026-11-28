"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MQ } from "@/lib/gsap";
import { img, type Img } from "@/config/images";
import { SplitWords } from "@/components/ui/SplitWords";

type Service = {
  n: string;
  en: string;
  name: string;
  text: string;
  price?: { value: string; unit: string; term: string };
  image: Img;
  kind: "viz" | "tour" | "draw" | "spec";
  cursor: string;
};

const services: Service[] = [
  {
    n: "01",
    en: "3D Visualization",
    name: "3D-визуализация",
    text: "Создаём фотореалистичные визуализации по вашей концепции, планировке и референсам.",
    price: { value: "2 500 ₸", unit: "за м²", term: "от 7 рабочих дней" },
    image: img.serviceViz,
    kind: "viz",
    cursor: "Цвет",
  },
  {
    n: "02",
    en: "3D Tour",
    name: "3D-тур",
    text: "Создаём интерактивное представление пространства, позволяющее пройтись по интерьеру и показать клиенту будущую атмосферу.",
    image: img.serviceTour,
    kind: "tour",
    cursor: "Осмотреть",
  },
  {
    n: "03",
    en: "Working Drawings",
    name: "Рабочие чертежи",
    text: "Готовим рабочую документацию по согласованной планировке и визуализациям.",
    price: { value: "1 500 ₸", unit: "за м²", term: "от 6 рабочих дней" },
    image: img.serviceDrawings,
    kind: "draw",
    cursor: "Чертёж",
  },
  {
    n: "04",
    en: "Estimates & Specifications",
    name: "Сметы и спецификации",
    text: "Подготавливаем сметы и спецификации для дальнейшей реализации проекта.",
    image: img.serviceSpecs,
    kind: "spec",
    cursor: "Детали",
  },
];

function TourOverlay() {
  return (
    <svg className="svc-tour__compass" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" opacity="0.6" />
      <circle cx="32" cy="32" r="3" />
      <path className="needle" d="M32 8 L36 32 L32 28 L28 32 Z" />
      <line x1="32" y1="0" x2="32" y2="6" />
      <line x1="58" y1="32" x2="64" y2="32" />
    </svg>
  );
}

function DrawingOverlay() {
  return (
    <svg className="svc-draw__svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g data-draw-lines>
        <rect x="120" y="110" width="560" height="380" />
        <path d="M120 300 H380 V490" />
        <path d="M380 380 H680" />
        <path d="M520 110 V200 A90 90 0 0 1 610 290" />
        <path d="M200 110 v-40 M680 110 v-40 M200 80 H680" />
        <path d="M80 110 h-30 M80 490 h-30 M60 110 V490" />
        <path d="M195 75 l10 10 M675 75 l10 10 M55 105 l10 10 M55 485 l10 10" />
        <rect x="430" y="410" width="200" height="56" />
        <rect x="150" y="150" width="120" height="90" />
        <circle cx="210" cy="195" r="26" />
      </g>
      <text x="420" y="70">8 400</text>
      <text x="20" y="305">5 700</text>
      <text x="130" y="530">ЛИСТ 03 · ПЛАН РАССТАНОВКИ · М 1:50</text>
    </svg>
  );
}

function SpecOverlay() {
  const rows = [
    ["01", "Отделка стен", "м²"],
    ["02", "Напольное покрытие", "м²"],
    ["03", "Освещение", "шт"],
    ["04", "Сантехника", "шт"],
    ["05", "Мебель по проекту", "шт"],
  ];
  return (
    <div className="svc-spec__card" aria-hidden="true">
      <p className="label label--soft" style={{ marginBottom: 8 }}>
        Спецификация · пример структуры
      </p>
      {rows.map((r) => (
        <div className="svc-spec__row" key={r[0]}>
          <span>{r[0]}</span>
          <span>{r[1]}</span>
          <span>{r[2]}</span>
        </div>
      ))}
    </div>
  );
}

export function Services() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();

    // blueprint lines draw themselves as the drawings block enters
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = el.querySelectorAll<SVGGeometryElement>("[data-draw-lines] > *");
      lines.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.to(lines, {
        strokeDashoffset: 0,
        duration: 2.2,
        stagger: 0.08,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el.querySelector(".svc-draw"), start: "top 70%", once: true },
      });
    });

    // 3D tour: pointer pans the "panorama" and turns the compass needle
    mm.add(MQ.desktop, () => {
      const media = el.querySelector<HTMLElement>(".svc-tour .service__media");
      const inner = media?.querySelector<HTMLElement>(".service__media-inner");
      const needle = media?.querySelector<SVGElement>(".needle");
      if (!media || !inner) return;
      const xTo = gsap.quickTo(inner, "xPercent", { duration: 1.2, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = media.getBoundingClientRect();
        const p = (e.clientX - r.left) / r.width - 0.5;
        xTo(-p * 18);
        if (needle) needle.style.transform = `rotate(${p * 160}deg)`;
      };
      const leave = () => xTo(0);
      media.addEventListener("pointermove", move);
      media.addEventListener("pointerleave", leave);
      return () => {
        media.removeEventListener("pointermove", move);
        media.removeEventListener("pointerleave", leave);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="section services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head">
          <div className="sec-head__index label label--soft" data-fade>
            <span>(03) — Что мы делаем</span>
            <span>4 направления</span>
          </div>
          <h2 id="services-title" className="h2" data-split>
            <SplitWords parts={["Подключаемся там, где нужна", { it: "наша экспертиза." }]} />
          </h2>
        </header>

        <div className="services__list">
          {services.map((s) => (
            <article key={s.n} className={`service svc-${s.kind}`} aria-labelledby={`svc-${s.n}`}>
              <div className="service__media" data-cursor={s.cursor} data-clip>
                <div className="service__media-inner">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" />
                </div>
                {s.kind === "viz" && (
                  <div className="svc-viz__tag" aria-hidden="true">
                    <span className="chip">Clay → Render</span>
                  </div>
                )}
                {s.kind === "tour" && <TourOverlay />}
                {s.kind === "draw" && <DrawingOverlay />}
                {s.kind === "spec" && <SpecOverlay />}
                <div className="service__hover" aria-hidden="true">
                  <span className="label">{s.en}</span>
                  <p>{s.text}</p>
                </div>
              </div>

              <div className="service__info">
                <div className="service__top">
                  <span className="service__num" data-fade>
                    {s.n}
                  </span>
                  <span className="label label--soft" data-fade>
                    {s.en}
                  </span>
                </div>
                <h3 id={`svc-${s.n}`} className="service__name" data-split>
                  <SplitWords parts={[s.name]} />
                </h3>
                <p className="body" data-fade>
                  {s.text}
                </p>
                {s.price ? (
                  <dl className="service__price" data-fade>
                    <div>
                      <dt className="label label--soft">Стоимость</dt>
                      <dd>
                        <strong>{s.price.value}</strong> <span className="label label--soft">{s.price.unit}</span>
                      </dd>
                    </div>
                    <div>
                      <dt className="label label--soft">Срок</dt>
                      <dd>
                        <strong>{s.price.term.replace("от ", "от ")}</strong>
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <dl className="service__price service__price--single" data-fade>
                    <div>
                      <dt className="label label--soft">Стоимость</dt>
                      <dd>
                        <strong>Согласовывается индивидуально</strong>
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
