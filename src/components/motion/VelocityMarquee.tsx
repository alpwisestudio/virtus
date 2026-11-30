"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef, useState, type ReactNode } from "react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Endless band that speeds up and flips direction with the scroll. Pauses on hover. */
export default function VelocityMarquee({ children, speed = 3, className }: { children: ReactNode; speed?: number; className?: string }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(-1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (paused || reduce) return;
    let move = dir.current * speed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = 1;
    else if (f > 0) dir.current = -1;
    move += dir.current * Math.abs(move) * Math.abs(f);
    base.set(base.get() + move);
  });

  return (
    <div className={className} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div className="mq-track" style={{ x }}>
        <div className="mq-set">{children}</div>
        <div className="mq-set" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
