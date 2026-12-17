"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { LOCATION } from "../../../data/location";

const PARTICLES = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  x: (index * 37.13) % 100,
  y: (index * 23.71) % 100,
  size: 1 + (index % 3),
  duration: 6 + (index % 7),
  delay: (index % 8) * 0.7,
}));

export default function PalaceIllumination() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">

      {/* Palace image with gradual illumination */}

      <motion.div
        initial={{
          filter: reducedMotion
            ? "brightness(1)"
            : "brightness(0.12) saturate(0.35)",
          scale: reducedMotion ? 1 : 1.08,
        }}
        animate={{
          filter: "brightness(1) saturate(1.05)",
          scale: 1,
        }}
        transition={{
          duration: reducedMotion ? 0 : 3.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0"
      >
        <Image
          src={LOCATION.images.palace.primary}
          alt="AI-generated artistic depiction of illuminated Mysore Palace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Golden atmospheric illumination */}

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{
          delay: reducedMotion ? 0 : 0.8,
          duration: reducedMotion ? 0 : 2.5,
        }}
        className="
          pointer-events-none absolute inset-0
          mix-blend-screen
        "
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 65%,
              rgba(255, 170, 45, 0.15),
              transparent 65%
            )
          `,
        }}
      />

      {/* Subtle ambient golden glow */}

      <motion.div
        aria-hidden="true"
        animate={{
          opacity: reducedMotion
            ? 0.12
            : [0.08, 0.2, 0.08],
        }}
        transition={{
          duration: 7,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          bottom-0 left-1/2 h-[60%] w-[90%]
          -translate-x-1/2 rounded-full
          bg-[#D4AF37] blur-[140px]
          mix-blend-screen
        "
      />

      {/* Floating golden particles */}

      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 2 }}
          className="
            pointer-events-none absolute inset-0
            overflow-hidden
          "
        >
          {PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: [0, 0.65, 0.3, 0],
                y: [30, -40, -100, -160],
                x: [0, 12, -8, 15],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
                boxShadow: "0 0 8px #D4AF37",
              }}
              className="
                absolute rounded-full bg-[#F5D77B]
              "
            />
          ))}
        </motion.div>
      )}

    </div>
  );
}