"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { check, contatti, discipline, faq, giorni, orari, sponsor } from "@/lib/content";
import Counter from "./motion/Counter";
import Magnetic from "./motion/Magnetic";
import VelocityMarquee from "./motion/VelocityMarquee";
import { FadeUp, ImageReveal, SplitReveal } from "./motion/Reveal";
import { Arrow, Btn } from "./ui";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/* ---------- Band ---------- */
export function Band() {
  const items = Array.from({ length: 4 });
  return (
    <VelocityMarquee className="marquee" speed={2.5}>
      {items.map((_, i) => (
        <span className="mq-item" key={i}>
          Iscrizioni aperte <span className="mq-star" aria-hidden="true" /> stagione 2026–2027{" "}
          <span className="mq-star" aria-hidden="true" />
        </span>
      ))}
    </VelocityMarquee>
  );
}

/* ---------- Discipline ---------- */
export function Discipline() {
  return (
    <section id="discipline" className="section" style={{ borderTop: 0 }} aria-labelledby="disc-t">
      <div className="disc-head">
        <h2 id="disc-t" className="h2">
          <SplitReveal as="span">Le nostre discipline.</SplitReveal>
          <br />
          <SplitReveal as="span" delay={0.2}>
            Scegli quella
          </SplitReveal>{" "}
          <SplitReveal as="span" className="blue" delay={0.35}>
            fatta per te.
          </SplitReveal>
        </h2>
      </div>
      <div className="disc-grid">
        {discipline.map((d, i) => (
          <motion.div
            key={d.img}
            initial={{ opacity: 0, y: 80, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
          >
            <a href="#orari" className="card" style={{ background: d.bg }}>
              <span className="card-media">
                <Image src={d.img} alt={d.alt} fill sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 25vw" style={{ objectPosition: d.pos }} />
              </span>
              <h3 className="card-title">
                {d.nome[0]}
                <br />
                {d.nome[1]}
              </h3>
              <span className="card-plus" aria-hidden="true">
                +
              </span>
              <span className="sr-only">Vedi gli orari</span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Corsi bambini ---------- */
export function Corsi() {
  return (
    <section className="section" aria-labelledby="corsi-t">
      <div className="split">
        <div className="split-media">
          <ImageReveal parallax={8}>
            <Image src="/img/bambini.jpg" alt="Bambine sedute sul tappeto durante una lezione" fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </ImageReveal>
          <motion.span
            className="badge"
            initial={{ scale: 0, rotate: -12 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.6 }}
          >
            Dai 3 anni
          </motion.span>
        </div>
        <div className="split-copy">
          <h2 id="corsi-t" className="h2">
            <SplitReveal as="span">1. Corsi per bambini</SplitReveal>
            <br />
            <SplitReveal as="span" className="blue" delay={0.2}>
              Il primo passo in palestra
            </SplitReveal>
          </h2>
          <FadeUp delay={0.2}>
            <p className="lead">
              Dal Baby gym per i più piccoli alla ginnastica formativa: gruppi per età, istruttori qualificati e un percorso che può
              portare fino all’agonistica.
            </p>
          </FadeUp>
          <div className="cols">
            <FadeUp className="quota" delay={0.3}>
              <strong>Quota</strong>
              Baby gym · [QUOTA]
              <br />
              Formativa · [QUOTA]
              <br />
              Iscrizione annuale · [QUOTA]
            </FadeUp>
            <ul className="checks">
              {check.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.3 + i * 0.08 }}
                >
                  <motion.span
                    className="tick"
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.45 + i * 0.08 }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </motion.span>
                  {c}
                </motion.li>
              ))}
            </ul>
          </div>
          <FadeUp delay={0.5}>
            <Magnetic>
              <Btn href="#contatti">Iscriviti</Btn>
            </Magnetic>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ---------- Orari ---------- */
export function Orari() {
  const [day, setDay] = useState(1);
  const list = orari.filter((r) => r.celle[day]).map((r) => ({ ora: r.ora, corso: r.celle[day] }));

  return (
    <section id="orari" className="section" aria-labelledby="orari-t">
      <div className="orari-head">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h2 id="orari-t" className="h2">
            <SplitReveal as="span">Orari dei corsi</SplitReveal>
          </h2>
          <FadeUp>
            <p className="lead" style={{ maxWidth: 420 }}>
              Tutti i corsi della stagione 2026–2027. Scegli il giorno e l’ora che fanno per te.
            </p>
          </FadeUp>
        </div>
        <FadeUp delay={0.2}>
          <Btn href="#" variant="dark">
            Scarica il PDF
          </Btn>
        </FadeUp>
      </div>

      <div className="orari-sub">
        <span>Corsi bambini</span>
        <span>2026–2027</span>
      </div>
      <motion.div
        className="table-box"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <table className="table">
          <caption className="sr-only">Orari dei corsi per bambini, stagione 2026–2027</caption>
          <thead>
            <tr>
              <th scope="col">Ora</th>
              {giorni.map((g) => (
                <th scope="col" key={g}>
                  {g}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orari.map((r, ri) => (
              <motion.tr
                key={r.ora}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + ri * 0.1 }}
              >
                <th scope="row">{r.ora}</th>
                {r.celle.map((c, ci) => (
                  <td key={ci}>{c && <span className="slot">{c}</span>}</td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Mobile: one day at a time */}
      <div className="days">
        <div className="day-tabs" role="tablist" aria-label="Giorno della settimana">
          {giorni.map((g, i) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={day === i}
              className={`day-tab ${day === i ? "on" : ""}`}
              onClick={() => setDay(i)}
            >
              {day === i && <motion.span layoutId="day-pill" className="day-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              {g}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ul
            key={day}
            className="day-list"
            role="tabpanel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {list.length ? (
              list.map((l) => (
                <li key={l.ora} className="day-row">
                  <b>{l.ora}</b>
                  <span>{l.corso}</span>
                </li>
              ))
            ) : (
              <li className="day-empty">Nessun corso bambini in questo giorno.</li>
            )}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- Storia ---------- */
export function Storia() {
  return (
    <section id="storia" className="section" aria-labelledby="storia-t">
      <h2 id="storia-t" className="h2">
        <SplitReveal as="span">2. La nostra storia</SplitReveal>
        <br />
        <SplitReveal as="span" className="blue" delay={0.2}>
          Oltre 120 anni di ginnastica
        </SplitReveal>
      </h2>
      <div className="storia-grid">
        <motion.div
          className="storia-card"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "#bbb" }}>Collare d’Oro CONI · 2021</span>
            <motion.span
              aria-hidden="true"
              style={{ width: 26, height: 26, borderRadius: "50%", background: "#fff" }}
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <p className="big">
            Nata nel 1902 all’oratorio di Gallarate, la Virtus ha vinto 13 scudetti in Serie A1 e portato i suoi ginnasti a
            Olimpiadi, Mondiali ed Europei.
          </p>
          <div className="storia-stats">
            <div>
              <div className="stat-n">
                <Counter from={1800} to={1902} />
              </div>
              <div className="stat-l">fondazione</div>
            </div>
            <div>
              <div className="stat-n">
                <Counter to={13} />
              </div>
              <div className="stat-l">scudetti A1</div>
            </div>
            <div>
              <div className="stat-n">
                <Counter from={1950} to={1984} />
              </div>
              <div className="stat-l">Stella d’Oro CONI</div>
            </div>
          </div>
          <div>
            <Btn href="#">Leggi la storia</Btn>
          </div>
        </motion.div>
        <div className="storia-media">
          <ImageReveal parallax={10} delay={0.15}>
            <Image src="/img/archivio.jpg" alt="Foto d’epoca di una lezione di ginnastica" fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </ImageReveal>
          <span className="note">Da sostituire con la foto Virtus 1948</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState<number[]>([0, 1]);
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <section className="section" aria-labelledby="faq-t">
      <h2 id="faq-t" className="h2">
        <SplitReveal as="span">Domande?</SplitReveal>
        <br />
        <SplitReveal as="span" className="blue" delay={0.15}>
          Ecco le risposte
        </SplitReveal>
      </h2>
      <div className="faq-grid">
        {faq.map((f, i) => {
          const isOpen = open.includes(i);
          return (
            <motion.div
              key={f.q}
              className="faq-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.06 }}
            >
              <button type="button" className="faq-q" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => toggle(i)}>
                {f.q}
                <motion.span className="faq-ico" aria-hidden="true" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    className="faq-a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Contatti: Google Maps ---------- */
const MAP_Q = encodeURIComponent("Via Magenta 19, 21013 Gallarate VA");
const MAP_EMBED = `https://maps.google.com/maps?q=${MAP_Q}&z=17&hl=it&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_Q}`;

export function Contatti() {
  return (
    <section id="contatti" className="section" style={{ paddingTop: 40 }} aria-labelledby="cont-t">
      <motion.div
        className="map"
        initial={{ clipPath: "inset(8% 6% 8% 6% round 24px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <div className="map-img">
          <iframe
            title="Mappa: Virtus Gallarate, Via Magenta 19"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <motion.div
          className="map-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
        >
          <h2 id="cont-t">Vieni a trovarci</h2>
          <div>
            <p className="lbl">Indirizzo</p>
            {contatti.indirizzo}
            <br />
            {contatti.cap}
          </div>
          <div>
            <p className="lbl">Contatti</p>
            <a href={contatti.tel}>{contatti.telefono}</a>
            <br />
            {contatti.email}
          </div>
          <div>
            <p className="lbl">Segreteria</p>
            {contatti.segreteria}
          </div>
        </motion.div>
        <motion.div
          className="map-side"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <Magnetic>
            <Btn href={MAP_LINK}>Apri in Google Maps</Btn>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- Footer ---------- */
const WORD = "VIRTUS".split("");

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0.4, 1], ["40%", "0%"]);

  return (
    <footer ref={ref} className="footer">
      <div className="wrap">
        <div className="f-top">
          <div>
            <p className="f-claim">
              <SplitReveal as="span">Ci vediamo</SplitReveal>
              <br />
              <SplitReveal as="span" className="blue" delay={0.15}>
                in palestra.
              </SplitReveal>
            </p>
            <FadeUp delay={0.2}>
              <p className="f-desc">Società Ginnastica Virtus Gallarate. Artistica, ritmica, pesistica e corsi per tutte le età, dal 1902.</p>
            </FadeUp>
          </div>
          <FadeUp delay={0.3}>
            <Magnetic>
              <Btn href="#contatti" size="lg">
                Iscriviti ai corsi
              </Btn>
            </Magnetic>
          </FadeUp>
        </div>

        <div className="f-cols">
          {[
            { h: "IL CLUB", l: [["Storia", "#storia"], ["Organigramma e staff", "#"], ["I nostri campioni", "#"], ["Archivio fotografico", "#"]] },
            { h: "CORSI", l: [["Discipline olimpiche", "#discipline"], ["Orari 2026–2027", "#orari"], ["Iscrizioni", "#"], ["Regolamenti", "#"]] },
            { h: "SEDE", l: [[`${contatti.indirizzo}, Gallarate`, MAP_LINK], [contatti.telefono, contatti.tel]] },
            { h: "SOSTIENI LA VIRTUS", l: [["5x1000", "#"], ["IBAN e donazioni", "#"], ["Gruppo Facebook", contatti.facebook]] },
          ].map((col, i) => (
            <FadeUp key={col.h} delay={i * 0.08}>
              <p className="f-h">{col.h}</p>
              {col.l.map(([label, href]) => (
                <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {label}
                </a>
              ))}
            </FadeUp>
          ))}
        </div>

        <FadeUp className="f-sponsor">
          <p className="f-h">CON IL SOSTEGNO DI</p>
          {sponsor.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </FadeUp>

        <div className="f-bottom">
          <motion.p className="f-word" aria-hidden="true" style={{ y: wordY }}>
            {WORD.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
                whileHover={{ y: "-12%", color: "#1e3a9e" }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.p>
          <div className="f-legal">
            <div>
              <a href="#">Privacy</a>
              <a href="#">Cookie</a>
            </div>
            <span>© ASD Virtus Gallarate · dal 1902</span>
            <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ink)" }}>
              Torna su
              <span style={{ display: "inline-flex", transform: "rotate(-45deg)" }}>
                <Arrow size={12} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
