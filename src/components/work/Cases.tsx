"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { img, type Img } from "@/config/images";

type Case = { id: string; title: string; scope: string; images: Img[] };

/** Demonstration presentations — replace images and titles with real projects. */
const cases: Case[] = [
  { id: "living", title: "Гостиная", scope: "Визуализация · 3 ракурса", images: [img.caseLiving, img.caseLiving2, img.caseLiving3] },
  { id: "bedroom", title: "Спальня", scope: "Визуализация · 2 ракурса", images: [img.caseBedroom, img.caseBedroom2] },
  { id: "kitchen", title: "Кухня-столовая", scope: "Визуализация + чертежи", images: [img.caseKitchen, img.caseKitchen2] },
];

export function Cases() {
  const [open, setOpen] = useState<number | null>(null);
  const [idx, setIdx] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const current = open !== null ? cases[open] : null;

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (d: number) => {
      if (!current) return;
      setIdx((i) => (i + d + current.images.length) % current.images.length);
    },
    [current],
  );

  useEffect(() => {
    if (open === null) {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus();
      return;
    }
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, go]);

  return (
    <>
      <div className="cases">
        {cases.map((c, i) => (
          <button
            key={c.id}
            className="case"
            data-cursor="Открыть"
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setIdx(0);
              setOpen(i);
            }}
            aria-label={`Открыть галерею: ${c.title}`}
          >
            <div className="case__media" data-clip>
              <Image src={c.images[0].src} alt={c.images[0].alt} fill sizes="(min-width:768px) 33vw, 100vw" />
            </div>
            <div className="case__meta">
              <span className="case__title">{c.title}</span>
              <span className="label label--soft">{c.images.length} ракурса</span>
            </div>
            <span className="label label--soft">{c.scope}</span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Галерея: ${current.title}`}
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="lightbox__bar">
              <div>
                <p className="label">Демонстрационная подача</p>
                <p style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", lineHeight: 1.1 }}>{current.title}</p>
              </div>
              <button ref={closeBtn} className="icon-btn" onClick={close} aria-label="Закрыть галерею">
                ✕
              </button>
            </div>

            <div className="lightbox__stage" onClick={() => go(1)} data-cursor="Дальше">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={current.images[idx].src}
                  className="lightbox__img"
                  initial={{ opacity: 0, scale: 1.06, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={current.images[idx].src} alt={current.images[idx].alt} fill sizes="100vw" quality={85} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lightbox__foot">
              <div className="lightbox__thumbs">
                {current.images.map((im, i) => (
                  <button
                    key={im.src}
                    className="lightbox__thumb"
                    aria-current={i === idx}
                    aria-label={`Ракурс ${i + 1}`}
                    onClick={() => setIdx(i)}
                  >
                    <Image src={im.src} alt="" fill sizes="80px" />
                  </button>
                ))}
              </div>
              <span className="label">
                {String(idx + 1).padStart(2, "0")} / {String(current.images.length).padStart(2, "0")}
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="icon-btn" onClick={() => go(-1)} aria-label="Предыдущий ракурс">
                  ←
                </button>
                <button className="icon-btn" onClick={() => go(1)} aria-label="Следующий ракурс">
                  →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
