"use client";

import { useRef } from "react";
import { SplitWords } from "@/components/ui/SplitWords";

type Item = { t: string; d: string; icon: React.ReactNode; wide?: boolean; accent?: boolean };

const I = {
  team: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <rect x="2" y="12" width="10" height="20" />
      <rect x="12" y="2" width="10" height="30" />
      <rect x="22" y="16" width="10" height="16" />
    </svg>
  ),
  cost: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <circle cx="17" cy="17" r="15" />
      <path d="M2 17 H32" />
    </svg>
  ),
  plug: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <rect x="2" y="2" width="14" height="14" />
      <rect x="18" y="18" width="14" height="14" />
      <path d="M16 9 H25 V18" />
    </svg>
  ),
  brief: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <path d="M6 2 H24 L30 8 V32 H6 Z M11 13 H25 M11 19 H25 M11 25 H19" />
    </svg>
  ),
  author: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <path d="M4 30 L12 22 M12 22 L28 6 L30 8 L14 24 Z M4 30 H30" />
    </svg>
  ),
  agree: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <rect x="2" y="6" width="30" height="26" />
      <path d="M2 13 H32 M10 2 V10 M24 2 V10 M10 22 L15 27 L25 17" />
    </svg>
  ),
  stack: (
    <svg className="why-cell__icon" viewBox="0 0 34 34">
      <path d="M17 2 L32 10 L17 18 L2 10 Z M2 17 L17 25 L32 17 M2 24 L17 32 L32 24" />
    </svg>
  ),
};

const items: Item[] = [
  { t: "Без необходимости расширять штат", d: "Production-мощность появляется тогда, когда она нужна проекту.", icon: I.team, wide: true },
  { t: "Без постоянных расходов", d: "Не нужно содержать собственных визуализаторов и чертёжников.", icon: I.cost },
  { t: "Подключение под конкретный проект", d: "Одна комната, один объект или серия проектов.", icon: I.plug },
  { t: "Работа по вашему техническому заданию", d: "Опираемся на вашу концепцию, планировку и референсы.", icon: I.brief },
  {
    t: "Авторство и клиент остаются за вами",
    d: "Мы работаем за кадром. Коммуникация с клиентом — ваша.",
    icon: I.author,
    wide: true,
    accent: true,
  },
  { t: "Сроки и стоимость — до старта", d: "Фиксируем объём, цену и срок прежде, чем начинаем работу.", icon: I.agree },
  { t: "Несколько услуг в одном проекте", d: "Визуализация, чертежи и спецификации — одной командой.", icon: I.stack, wide: true },
];

export function Why() {
  const grid = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const r = grid.current!.getBoundingClientRect();
    grid.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    grid.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <header className="sec-head">
          <div className="sec-head__index label label--soft" data-fade>
            <span>(06) — Почему Lamor Office</span>
            <span>Партнёрство</span>
          </div>
          <h2 id="why-title" className="h2" data-split>
            <SplitWords parts={["Команда, которая работает", { it: "на ваш результат." }]} />
          </h2>
        </header>

        <div ref={grid} className="why-grid" onPointerMove={onMove} onPointerLeave={() => grid.current?.style.setProperty("--mx", "-999px")}>
          {items.map((it, i) => (
            <article
              key={it.t}
              className={`why-cell${it.wide ? " why-cell--wide" : ""}${it.accent ? " why-cell--accent" : ""}`}
              data-fade
              data-delay={String((i % 4) * 0.08)}
            >
              <div className="why-cell__top">
                <span className="label label--soft">0{i + 1}</span>
                {it.icon}
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                <h3>{it.t}</h3>
                <p className="body">{it.d}</p>
              </div>
            </article>
          ))}
          <a href="#request" className="why-cell why-cell--wide why-cell--cta" data-fade data-cursor="Начать">
            <div className="why-cell__top">
              <span className="label label--soft">08</span>
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <h3>Проверьте партнёрство на одной комнате</h3>
              <p className="body">Небольшой реальный объём — чтобы оценить качество и взаимодействие.</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
