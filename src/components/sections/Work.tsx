"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MQ } from "@/lib/gsap";
import { img } from "@/config/images";
import { waLink } from "@/config/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { PlanDrawing, ElevationDrawing } from "@/components/work/Drawings";
import { BeforeAfter } from "@/components/work/BeforeAfter";
import { Cases } from "@/components/work/Cases";

const swatches = [
  { c: "#e9e1d3", n: "Linen" },
  { c: "#cbb89a", n: "Oak" },
  { c: "#9a8a74", n: "Taupe" },
  { c: "#4a4640", n: "Basalt" },
];

const specRows = [
  ["01", "Напольное покрытие", "Инженерная доска, дуб", "м²"],
  ["02", "Отделка стен", "Краска интерьерная, матовая", "м²"],
  ["03", "Освещение", "Трековые светильники", "шт"],
  ["04", "Мебель", "Диван модульный", "шт"],
  ["05", "Текстиль", "Шторы, лён", "компл."],
  ["06", "Декор", "Зеркало круглое", "шт"],
];

export function Work() {
  const journey = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = journey.current!;
    const viewport = el.querySelector<HTMLElement>(".journey__viewport")!;
    const track = el.querySelector<HTMLElement>(".journey__track")!;
    const bar = el.querySelector<HTMLElement>(".journey__progress span")!;
    const mm = gsap.matchMedia();

    mm.add(MQ.desktop, () => {
      el.classList.add("journey--pinned");
      const dist = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 8%",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }),
        },
      });
      return () => el.classList.remove("journey--pinned");
    });

    // touch / small screens: native swipe with snap, progress follows
    const onScroll = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      bar.style.transform = `scaleX(${max > 0 ? viewport.scrollLeft / max : 0})`;
    };
    viewport.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mm.revert();
      viewport.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head">
          <div className="sec-head__index label label--soft" data-fade>
            <span>(04) — Работы</span>
            <span>Proof of quality</span>
          </div>
          <div className="work__head">
            <h2 id="work-title" className="h2" data-split>
              <SplitWords parts={["Ваш стиль.", { it: "Наша точность." }]} />
            </h2>
            <div>
              <p className="work__principle" data-fade>
                Мы не придумываем интерьер вместо вас. Мы точно воплощаем вашу задумку.
              </p>
              <p className="demo-note label" data-fade>
                <i aria-hidden="true" />
                Демонстрационная подача · реальные проекты покажем по запросу —{" "}
                <a className="link-line" href={waLink("Здравствуйте! Можно посмотреть примеры ваших проектов?")}>
                  в WhatsApp
                </a>
              </p>
            </div>
          </div>
        </header>
      </div>

      <div ref={journey} className="journey" aria-label="Путь проекта: от планировки до спецификации">
        <div className="journey__viewport">
          <ol className="journey__track">
            <li className="jpanel jpanel--narrow">
              <div className="jpanel__head">
                <span className="jpanel__title">Исходная планировка</span>
                <span className="label label--soft">01 / 06 · от вас</span>
              </div>
              <div className="jpanel__body" data-cursor="Листать">
                <PlanDrawing />
              </div>
            </li>
            <li className="jpanel jpanel--narrow">
              <div className="jpanel__head">
                <span className="jpanel__title">Референсы дизайнера</span>
                <span className="label label--soft">02 / 06 · от вас</span>
              </div>
              <div className="jpanel__body">
                <div className="moodboard">
                  {[img.ref2, img.ref1, img.ref3].map((r) => (
                    <div className="frame" key={r.src}>
                      <Image src={r.src} alt={r.alt} fill sizes="(min-width:1024px) 25vw, 60vw" />
                    </div>
                  ))}
                </div>
                <div className="swatches" aria-label="Палитра материалов">
                  {swatches.map((s) => (
                    <span key={s.n} style={{ background: s.c, color: s.n === "Basalt" ? "#eee" : undefined }}>
                      {s.n}
                    </span>
                  ))}
                </div>
              </div>
            </li>
            <li className="jpanel">
              <div className="jpanel__head">
                <span className="jpanel__title">Финальная 3D-визуализация</span>
                <span className="label label--soft">03 / 06 · Lamor</span>
              </div>
              <div className="jpanel__body">
                <div className="frame">
                  <Image src={img.caseLiving.src} alt={img.caseLiving.alt} fill sizes="(min-width:1024px) 64vw, 85vw" />
                </div>
              </div>
            </li>
            <li className="jpanel">
              <div className="jpanel__head">
                <span className="jpanel__title">Детали материалов</span>
                <span className="label label--soft">04 / 06 · Lamor</span>
              </div>
              <div className="jpanel__body">
                <div className="materials">
                  {[
                    { pos: "30% 75%", t: "Текстиль", d: "Фактура и складки" },
                    { pos: "70% 80%", t: "Дерево", d: "Рисунок волокон" },
                    { pos: "55% 30%", t: "Свет", d: "Тени и отражения" },
                  ].map((m) => (
                    <figure className="material" key={m.t}>
                      <div className="frame">
                        <Image
                          src={img.caseLiving.src}
                          alt=""
                          fill
                          sizes="(min-width:1024px) 40vw, 60vw"
                          style={{ objectPosition: m.pos, transformOrigin: m.pos }}
                        />
                      </div>
                      <figcaption>
                        <b>{m.t}</b>
                        <span className="label label--soft">{m.d}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </li>
            <li className="jpanel jpanel--narrow">
              <div className="jpanel__head">
                <span className="jpanel__title">Рабочие чертежи</span>
                <span className="label label--soft">05 / 06 · Lamor</span>
              </div>
              <div className="jpanel__body">
                <ElevationDrawing />
              </div>
            </li>
            <li className="jpanel jpanel--narrow">
              <div className="jpanel__head">
                <span className="jpanel__title">Спецификация</span>
                <span className="label label--soft">06 / 06 · Lamor</span>
              </div>
              <div className="jpanel__body">
                <div className="spec-table">
                  <p className="label label--soft">Пример структуры спецификации · Гостиная</p>
                  <table>
                    <thead>
                      <tr>
                        <th>№</th>
                        <th>Позиция</th>
                        <th>Описание</th>
                        <th>Ед.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {specRows.map((r) => (
                        <tr key={r[0]}>
                          <td>{r[0]}</td>
                          <td>{r[1]}</td>
                          <td className="muted">{r[2]}</td>
                          <td className="muted">{r[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </li>
          </ol>
        </div>
        <div className="journey__progress" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="wrap">
        <BeforeAfter />
        <Cases />
      </div>
    </section>
  );
}
