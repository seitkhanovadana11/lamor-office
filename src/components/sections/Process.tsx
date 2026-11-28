"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SplitWords } from "@/components/ui/SplitWords";

const steps = [
  { t: "Вы отправляете материалы", d: "Планировка, размеры, референсы, концепция и техническое задание.", who: "Вы" },
  { t: "Мы согласовываем задачу", d: "Уточняем объём, стоимость, сроки и ожидаемый результат.", who: "Вместе" },
  { t: "Производство", d: "Наша команда готовит визуализации или рабочую документацию.", who: "Lamor" },
  { t: "Согласование", d: "Вы проверяете результат и передаёте комментарии.", who: "Вы" },
  { t: "Готовый результат", d: "Получаете материалы для дальнейшей работы с вашим клиентом.", who: "Вы" },
];

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current!;
    const list = el.querySelector<HTMLElement>(".steps")!;
    const fill = el.querySelector<HTMLElement>(".steps__fill")!;
    const items = gsap.utils.toArray<HTMLElement>(".step", el);

    const triggers = [
      ScrollTrigger.create({
        trigger: list,
        start: "top 60%",
        end: "bottom 60%",
        onUpdate: (s) => gsap.set(fill, { scaleY: s.progress }),
      }),
      ...items.map((item, i) =>
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (s) => s.isActive && setActive(i),
        }),
      ),
    ];
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section ref={root} className="section section--paper process" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="process__layout">
          <div className="process__aside">
            <div className="sec-head__index label label--soft" data-fade>
              <span>(05) — Как мы работаем</span>
              <span>5 этапов</span>
            </div>
            <h2 id="process-title" className="h2" data-split>
              <SplitWords parts={["Вы управляете проектом.", { it: "Мы обеспечиваем production." }]} />
            </h2>
            <div className="process__counter" aria-hidden="true">
              <span className="process__counter-n">
                <span key={active} style={{ animation: "counterIn .7s var(--ease)" }}>
                  0{active + 1}
                </span>
              </span>
              <small>/ 05</small>
            </div>
          </div>

          <ol className="steps">
            <span className="steps__rail" aria-hidden="true">
              <span className="steps__fill" />
            </span>
            {steps.map((s, i) => (
              <li key={s.t} className={`step${i <= active ? " is-active" : ""}`}>
                <span className="step__node" aria-hidden="true" />
                <div className="step__top">
                  <span className="label label--soft">Этап 0{i + 1}</span>
                  <span className={`step__owner label${s.who === "Lamor" ? " step__owner--us" : ""}`}>{s.who}</span>
                </div>
                <h3 className="step__title">{s.t}</h3>
                <p className="body">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
