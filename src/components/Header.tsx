"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { contatti, nav } from "@/lib/content";
import { lockScroll } from "./motion/SmoothScroll";
import { Btn } from "./ui";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  // Highlight the nav item of the section currently in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  useEffect(() => {
    lockScroll(open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <header className="header" data-open={open}>
        <motion.div
          className="wrap header-in"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <a href="#top" className="logo" aria-label="Virtus Gallarate, torna all’inizio">
            <span className="logo-mark" aria-hidden="true">V</span>
            <span>
              VIRTUS
              <br />
              GALLARATE
            </span>
          </a>
          <nav className="nav" aria-label="Principale">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={`nav-link ${active === n.href ? "on" : ""}`}>
                {active === n.href && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {n.label}
              </a>
            ))}
            <span style={{ width: 8 }} />
            <Btn href="#contatti">Iscriviti</Btn>
          </nav>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mmenu"
            aria-label={open ? "Chiudi il menu" : "Apri il menu"}
            onClick={() => setOpen((o) => !o)}
            style={{ position: "relative", zIndex: 60 }}
          >
            <span className="burger-lines">
              <span />
              <span />
            </span>
          </button>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mmenu"
            className="mmenu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="mmenu-links" aria-label="Menu mobile">
              {[{ label: "Home", href: "#top" }, ...nav].map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.25 + i * 0.06 }}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mmenu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <span>
                {contatti.indirizzo}, {contatti.cap}
              </span>
              <a href={contatti.tel}>{contatti.telefono}</a>
              <div onClick={() => setOpen(false)}>
                <Btn href="#contatti" size="lg">
                  Iscriviti ai corsi
                </Btn>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
