"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Number that counts up to its value the first time it is seen. */
export default function Counter({ to, from = 0, duration = 1.8, className }: { to: number; from?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!reduce && ref.current && ref.current.getBoundingClientRect().top > window.innerHeight) setValue(from);
  }, [reduce, from]);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => c.stop();
  }, [inView, reduce, from, to, duration]);

  return (
    <span ref={ref} className={className} aria-label={String(to)}>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}
