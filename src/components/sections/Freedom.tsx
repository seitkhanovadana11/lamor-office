"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, MQ } from "@/lib/gsap";
import { img } from "@/config/images";
import { SplitWords } from "@/components/ui/SplitWords";

const burden = ["3D-визуализация", "Рабочие чертежи", "Бесконечные правки", "Технические задачи", "Коммуникация по деталям"];
const focus = ["Клиенты", "Концепция", "Решения", "Управление проектами"];
const quote = "Ваше время должно стоить дороже, чем часы за технической работой.";

export function Freedom() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      const el = stage.current!;
      const q = gsap.utils.selector(el);
      gsap.set(el, { "--split": "82%" });
      gsap.set(q(".panel-list li"), { opacity: 0, y: 24 });
      gsap.set(q(".freedom__quote .sw > span"), { yPercent: 110 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "+=260%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.to(q(".task__strike"), { scaleX: 1, stagger: 0.15, duration: 0.3, ease: "power2.inOut" }, 0.2)
        .to(q(".task"), { opacity: 0.4, stagger: 0.15, duration: 0.3 }, 0.3)
        .to(q(".task__to"), { opacity: 1, stagger: 0.15, duration: 0.3 }, 0.3)
        .to(el, { "--split": "18%", duration: 1.4, ease: "power2.inOut" }, 1.1)
        .to(q(".freedom__handle-txt"), { rotate: 180, duration: 1.4 }, 1.1)
        .to(q(".panel-list li"), { opacity: 1, y: 0, stagger: 0.12, duration: 0.4, ease: "power2.out" }, 1.8)
        .to(q(".freedom__quote"), { opacity: 1, duration: 0.4 }, 2.8)
        .to(q(".freedom__quote .sw > span"), { yPercent: 0, stagger: 0.04, duration: 0.5, ease: "power3.out" }, 2.85)
        .to({}, { duration: 0.4 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="freedom" id="freedom" aria-labelledby="freedom-title">
      <div className="wrap grid freedom__intro">
        <p className="eyebrow" data-fade>
          (02) — Свобода
        </p>
        <h2 id="freedom-title" className="h2" data-split>
          <SplitWords parts={["Не обязательно делать всё самостоятельно,", { it: "чтобы контролировать результат." }]} />
        </h2>
        <p className="body freedom__intro-aside" data-fade>
          Вы сохраняете решения, авторство и клиента. Мы забираем часы технической работы — визуализацию, чертежи и
          документацию.
        </p>
      </div>

      {/* Desktop — pinned split-screen story */}
      <div className="freedom-desktop">
        <div ref={stage} className="freedom__sticky" data-cursor="Скролл">
          <div className="freedom__layer freedom__layer--before">
            <div className="frame">
              <Image src={img.freedomBefore.src} alt={img.freedomBefore.alt} fill sizes="100vw" />
            </div>
          </div>
          <div className="freedom__panel freedom__panel--before">
            <p className="label">Сейчас · Всё на вас</p>
            <h3 className="h3">Дизайнер — и визуализатор, и чертёжник</h3>
            <ul className="tasks">
              {burden.map((t, i) => (
                <li className="task" key={t}>
                  <span className="task__n">0{i + 1}</span>
                  {t}
                  <span className="task__to">→ Lamor</span>
                  <span className="task__strike" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>

          <div className="freedom__layer freedom__layer--after">
            <div className="frame">
              <Image src={img.freedomAfter.src} alt={img.freedomAfter.alt} fill sizes="100vw" />
            </div>
            <div className="freedom__panel freedom__panel--after">
              <p className="label">С Lamor Office · Фокус на главном</p>
              <h3 className="h3">Вы ведёте проект. Production — у нас.</h3>
              <ul className="panel-list">
                {focus.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="freedom__divider" aria-hidden="true">
            <span className="freedom__handle">
              <span className="freedom__handle-txt" style={{ display: "inline-block" }}>
                ⟷
              </span>
            </span>
          </div>

          <div className="freedom__quote">
            <p data-hero>
              <SplitWords parts={[quote]} />
            </p>
          </div>

          <div className="freedom__progress label" aria-hidden="true">
            <span>Технический процесс</span>
            <span>Время на дизайн</span>
          </div>
        </div>
      </div>

      {/* Mobile — stacked cards, light reveals */}
      <div className="wrap freedom-m">
        <article className="freedom-m__card freedom-m__card--before">
          <div className="frame" data-clip>
            <Image src={img.freedomBefore.src} alt={img.freedomBefore.alt} fill sizes="100vw" />
          </div>
          <p className="label">Сейчас · Всё на вас</p>
          <h3 className="h3">Дизайнер — и визуализатор, и чертёжник</h3>
          <ul className="tasks">
            {burden.map((t, i) => (
              <li className="task" key={t}>
                <span className="task__n">0{i + 1}</span>
                {t}
              </li>
            ))}
          </ul>
        </article>
        <article className="freedom-m__card">
          <div className="frame" data-clip>
            <Image src={img.freedomAfter.src} alt={img.freedomAfter.alt} fill sizes="100vw" />
          </div>
          <p className="label">С Lamor Office</p>
          <h3 className="h3">Вы ведёте проект. Production — у нас.</h3>
          <ul className="panel-list">
            {focus.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </article>
        <p className="freedom-m__quote" data-split>
          <SplitWords parts={[quote]} />
        </p>
      </div>
    </section>
  );
}
