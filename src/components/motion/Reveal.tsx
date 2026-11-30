"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Children, isValidElement, useRef, type ElementType, type ReactNode } from "react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type Part = string | ReactNode;

/**
 * Headline that rises word by word when it enters the viewport.
 * Strings are split into words; any element (an inline picture) pops in as one unit.
 */
export function SplitReveal({
  as = "h2",
  className,
  children,
  delay = 0,
  stagger = 0.06,
}: {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  children: Part | Part[];
  delay?: number;
  stagger?: number;
}) {
  const Tag = as;
  const parts = Children.toArray(children);
  let i = 0;
  const units: ReactNode[] = [];
  parts.forEach((p, pi) => {
    if (typeof p === "string" || typeof p === "number") {
      const tokens = String(p).split(/(\s+|\n)/);
      tokens.forEach((t, ti) => {
        if (t === "\n") {
          units.push(<br key={`br-${pi}-${ti}`} />);
          return;
        }
        if (/^\s+$/.test(t) || t === "") {
          if (t) units.push(" ");
          return;
        }
        const d = delay + i++ * stagger;
        units.push(
          <span className="sr-word" key={`w-${pi}-${ti}`}>
            <motion.span
              className="sr-inner"
              variants={{ hidden: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0 } }}
              transition={{ duration: 0.9, ease: EASE, delay: d }}
            >
              {t}
            </motion.span>
          </span>,
        );
      });
    } else if (isValidElement(p)) {
      const d = delay + i++ * stagger;
      units.push(
        <motion.span
          key={`el-${pi}`}
          className="sr-el"
          variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: d + 0.1 }}
        >
          {p}
        </motion.span>,
      );
    }
  });

  const M = motion[Tag];
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}>
      {units}
    </M>
  );
}

/** Block that rises and unblurs into place when it enters the viewport. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 40,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "span" | "p";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

/** Photograph that unmasks from a smaller rounded window and drifts with the scroll. */
export function ImageReveal({
  children,
  className,
  parallax = 8,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  parallax?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  return (
    <motion.div
      ref={ref}
      className={`ir ${className ?? ""}`}
      initial={{ clipPath: "inset(14% 10% 14% 10% round 28px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.3, ease: EASE, delay }}
    >
      <motion.div
        className="ir-inner"
        style={reduce ? undefined : { y, scale: 1 + parallax / 50 }}
        initial={{ scale: 1.3 }}
        whileInView={{ scale: 1 + parallax / 50 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function HighlightWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the screen. */
export function ScrollHighlight({ text, className, as = "h2" }: { text: string; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <HighlightWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </Tag>
  );
}
