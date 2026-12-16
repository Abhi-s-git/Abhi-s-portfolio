"use client";

import { motion, useReducedMotion } from "motion/react";

export default function UniverseBrand() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: reducedMotion ? 1 : 0,
        x: reducedMotion ? 0 : -20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 1,
        delay: reducedMotion ? 0 : 0.2,
        ease: "easeOut",
      }}
      className="flex select-none items-center gap-4"
    >
      {/* Animated universe logo */}
      <div className="relative flex h-10 w-10 items-center justify-center">

        <motion.div
          animate={{
            rotate: reducedMotion ? 0 : 360,
          }}
          transition={{
            duration: 30,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border border-white/30"
        >
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        </motion.div>

        <div className="absolute h-5 w-5 rotate-45 border border-white/70" />

        <div className="h-1.5 w-1.5 rounded-full bg-white" />

      </div>

      {/* Brand name */}

    </motion.div>
  );
}