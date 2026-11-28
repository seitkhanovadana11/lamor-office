"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/** WhatsApp button + mobile sticky CTA. Appear after the hero, step aside near the form. */
export function FloatingActions() {
  const [past, setPast] = useState(false);
  const [nearForm, setNearForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const target = document.getElementById("request");
    const io = new IntersectionObserver(([e]) => setNearForm(e.isIntersecting), { threshold: 0.05 });
    if (target) io.observe(target);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div className={`sticky-cta${past && !nearForm ? "" : " is-off"}`} aria-hidden={!(past && !nearForm)}>
        <a href="#request" className="btn" tabIndex={past && !nearForm ? 0 : -1}>
          <span>Попробовать на одной комнате</span>
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className={`wa-float${past ? "" : " is-off"}`}
        aria-label="Написать в WhatsApp"
        tabIndex={past ? 0 : -1}
        data-cursor="WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
