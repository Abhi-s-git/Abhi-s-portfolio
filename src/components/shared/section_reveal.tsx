"use client";

import type { ReactNode } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "none";

interface SectionRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  once?: boolean;
}

export default function SectionReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  distance = 30,
  className = "",
  once = true,
}: SectionRevealProps) {
  const reducedMotion = useReducedMotion();

  const offsets = {
    up: { x: 0, y: distance },

    down: { x: 0, y: -distance },

    left: { x: distance, y: 0 },

    right: { x: -distance, y: 0 },

    none: { x: 0, y: 0 },
  };

  const offset = offsets[direction];

  return (
    <motion.div
      className={className}
      initial={{
        opacity: reducedMotion ? 1 : 0,

        x: reducedMotion ? 0 : offset.x,

        y: reducedMotion ? 0 : offset.y,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once,
        amount: 0.15,
      }}
      transition={{
        duration: reducedMotion ? 0 : duration,

        delay: reducedMotion ? 0 : delay,

        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}