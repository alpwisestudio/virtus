"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Counter from "./motion/Counter";
import Magnetic from "./motion/Magnetic";
import { FadeUp, ImageReveal, SplitReveal } from "./motion/Reveal";
import { Btn } from "./ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const chipY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="hero" aria-label="Benvenuti">
      <div className="hero-copy">
        <h1 className="hero-title">
          <SplitReveal as="span" stagger={0.045} delay={0.15}>
            Ginnastica a Gallarate dal 1902 —
          </SplitReveal>{" "}
          <SplitReveal as="span" className="blue" stagger={0.045} delay={0.45}>
            per chi ama muoversi, a ogni età.
          </SplitReveal>
        </h1>
        <FadeUp delay={0.7}>
          <p className="hero-p">
            Artistica femminile e maschile, ritmica, pesistica e corsi per adulti. Una delle società storiche della ginnastica
            italiana, con 13 scudetti in Serie A1 e il Collare d’Oro CONI.
          </p>
        </FadeUp>
        <FadeUp delay={0.85}>
          <Magnetic>
            <Btn href="#discipline" variant="dark" size="lg">
              Scopri le discipline
            </Btn>
          </Magnetic>
        </FadeUp>
        <FadeUp delay={1} className="hero-stats">
          <div>
            <div className="stat-n">
              <Counter from={1800} to={1902} />
            </div>
            <div className="stat-l">anno di fondazione</div>
          </div>
          <div>
            <div className="stat-n">
              <Counter to={13} />
            </div>
            <div className="stat-l">scudetti in Serie A1</div>
          </div>
          <div>
            <div className="stat-n">
              <Counter from={1990} to={2021} />
            </div>
            <div className="stat-l">Collare d’Oro CONI</div>
          </div>
        </FadeUp>
      </div>

      <div className="hero-media">
        <ImageReveal parallax={10} delay={0.2}>
          <Image src="/img/hero.jpg" alt="Ginnasta in verticale sulla trave" fill priority sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "center 35%" }} />
        </ImageReveal>
        <motion.span
          className="chip"
          style={{ left: 16, bottom: 16, y: chipY }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
        >
          <span className="dot" aria-hidden="true" />
          Artistica femminile · trave
        </motion.span>
      </div>
    </section>
  );
}
