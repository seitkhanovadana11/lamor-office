"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { waLink } from "@/config/site";
import { SplitWords } from "@/components/ui/SplitWords";
import { Button } from "@/components/ui/Button";
import { faq } from "@/config/faq";



export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq__layout">
        <div className="faq__aside">
          <div className="sec-head__index label label--soft" data-fade>
            <span>(08) — Вопросы</span>
            <span>FAQ</span>
          </div>
          <h2 id="faq-title" className="h2" data-split>
            <SplitWords parts={["Коротко", { it: "и прозрачно." }]} />
          </h2>
          <p className="body" data-fade>
            Не нашли ответ? Напишите нам — ответим и подскажем, с чего начать.
          </p>
          <div data-fade>
            <Button href={waLink("Здравствуйте! У меня вопрос по работе с Lamor Office.")} variant="ghost">
              Задать вопрос
            </Button>
          </div>
        </div>

        <div className="faq__list">
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className="qa" key={f.q}>
                <h3>
                  <button
                    className="qa__q"
                    aria-expanded={isOpen}
                    aria-controls={`qa-${i}`}
                    id={`qa-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="qa__n">{String(i + 1).padStart(2, "0")}</span>
                    <span>{f.q}</span>
                    <span className="qa__icon" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`qa-${i}`}
                      role="region"
                      aria-labelledby={`qa-btn-${i}`}
                      className="qa__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
