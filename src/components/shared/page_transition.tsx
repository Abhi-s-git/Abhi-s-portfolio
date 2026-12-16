"use client";

import type { ReactNode } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({
  children,
}: PageTransitionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <>
      {/* Cinematic entrance overlay */}

      <motion.div
        aria-hidden="true"
        initial={{
          opacity: reducedMotion ? 0 : 1,
        }}
        animate={{
          opacity: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 1.2,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          fixed inset-0 z-[100]
          bg-black
        "
      />

      {/* Page content reveal */}

      <motion.div
        initial={{
          opacity: reducedMotion ? 1 : 0,
          y: reducedMotion ? 0 : 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.8,
          delay: reducedMotion ? 0 : 0.2,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>
    </>
  );
}