"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site, waLink } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Lamor Office — на главную">
      <span className="logo__word">LAMOR</span>
      <span className="logo__sub">Office</span>
    </a>
  );
}

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.82);
      setHidden(y > last && y > window.innerHeight * 1.2);
      last = y;
    };
    const onNav = () => setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("lamor:navigate", onNav);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("lamor:navigate", onNav);
    };
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav${solid || open ? " is-solid" : ""}${hidden && !open ? " is-hidden" : ""}`} data-hero>
        <div className="wrap nav__bar">
          <Logo />
          <nav aria-label="Основная навигация">
            <ul className="nav__links">
              {nav.map((n, i) => (
                <li key={n.href}>
                  <a href={n.href} className="link-line">
                    <sup>0{i + 1}</sup>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__cta">
            <Button href="#request">Одна комната</Button>
          </div>
          <button
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Закрыть" : "Меню"}
            <span className="nav__burger-lines" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="menu__links">
              {[...nav, { href: "#request", label: "Заявка" }].map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a href={n.href}>
                    <small>0{i + 1}</small>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button href={waLink()} variant="light" magnetic={false} block>
                Написать в WhatsApp
              </Button>
              <p className="label label--soft">{site.region}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
