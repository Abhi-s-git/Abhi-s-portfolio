"use client";

import PalaceIllumination from "./palace_illumination";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { useRef } from "react";

import { LOCATION } from "../../../data/location";

export default function LocationHero() {
  const sectionRef = useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "25%"]
  );

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "-15%"]
  );

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  );

  return (
    <section
      ref={sectionRef}
      className="
        relative flex min-h-[calc(100dvh-80px)]
        items-center justify-center overflow-hidden
        bg-[#050505]
      "
    >
     {/* Cinematic palace illumination */}

<motion.div
  style={{
    y: reducedMotion ? 0 : backgroundY,
  }}
  className="absolute inset-0"
>
  <PalaceIllumination />
</motion.div>

      {/* Cinematic shading */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-black/20
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-b
          from-black/50 via-transparent to-black/80
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.65)_100%)]
        "
      />

      {/* Main content */}

      <motion.div
        style={{
          y: reducedMotion ? 0 : contentY,
          opacity: reducedMotion ? 1 : contentOpacity,
        }}
        className="
          relative z-10 mx-auto flex w-full
          max-w-[1400px] flex-col items-center
          px-6 pb-24 pt-16 text-center
        "
      >
        {/* Location label */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reducedMotion ? 0 : 0.6,
            duration: reducedMotion ? 0 : 0.8,
          }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-8 bg-[#D4AF37]/70" />

          <span
            className="
              text-[10px] uppercase
              tracking-[0.4em] text-[#F5E6C8]
              md:text-xs
            "
          >
            Karnataka · India
          </span>

          <span className="h-px w-8 bg-[#D4AF37]/70" />
        </motion.div>

        {/* Royal city label */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reducedMotion ? 0 : 0.9,
            duration: reducedMotion ? 0 : 1,
          }}
          className="
            mb-3 text-xs uppercase
            tracking-[0.5em] text-[#D4AF37]
            md:text-sm
          "
        >
          The Royal City
        </motion.p>

        {/* Main city title */}

        <div className="overflow-hidden">
          <motion.h1
            initial={{
              y: reducedMotion ? 0 : "110%",
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              delay: reducedMotion ? 0 : 1,
              duration: reducedMotion ? 0 : 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              font-serif font-medium
              text-[clamp(3.5rem,12vw,12rem)]
              leading-none tracking-[0.06em]
              text-[#F5E6C8]
              drop-shadow-[0_0_35px_rgba(212,175,55,0.25)]
            "
          >
            MYSORE
          </motion.h1>
        </div>

        {/* Kannada title */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reducedMotion ? 0 : 1.6,
            duration: reducedMotion ? 0 : 1,
          }}
          className="
            mt-5 text-3xl font-medium
            tracking-widest text-[#D4AF37]
            md:text-4xl
          "
        >
          ಮೈಸೂರು
        </motion.p>

        {/* Decorative royal divider */}

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: reducedMotion ? 0 : 1.8,
            duration: reducedMotion ? 0 : 1,
          }}
          className="my-8 flex items-center gap-4"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />

          <span className="h-2 w-2 rotate-45 border border-[#D4AF37]" />

          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* Personal tagline */}

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reducedMotion ? 0 : 2,
            duration: reducedMotion ? 0 : 0.8,
          }}
          className="
            font-serif text-xl tracking-wide
            text-[#F5E6C8] md:text-3xl
          "
        >
          {LOCATION.tagline}
        </motion.p>

        {/* Coordinates */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reducedMotion ? 0 : 2.3,
            duration: reducedMotion ? 0 : 0.8,
          }}
          className="
            mt-6 font-mono text-[10px]
            tracking-[0.2em] text-white/50
            md:text-xs
          "
        >
          {LOCATION.coordinates.latitude}° N
          {" · "}
          {LOCATION.coordinates.longitude}° E
        </motion.p>
      </motion.div>

      {/* Bottom scroll indicator */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: reducedMotion ? 0 : 2.5,
          duration: reducedMotion ? 0 : 1,
        }}
        className="
          absolute bottom-8 left-1/2 z-20
          flex -translate-x-1/2
          flex-col items-center gap-4
        "
      >
        <span
          className="
            whitespace-nowrap text-[10px]
            uppercase tracking-[0.3em]
            text-[#D4AF37]
          "
        >
          Explore My City
        </span>

        <motion.div
          animate={
            reducedMotion
              ? {}
              : { y: [0, 7, 0] }
          }
          transition={{
            duration: 1.8,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="text-[#D4AF37]"
        >
          <svg
            width="20"
            height="26"
            viewBox="0 0 24 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
          >
            <path d="M12 2v24M5 19l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-x-0 bottom-0 h-24
          bg-gradient-to-t from-[#050505] to-transparent
        "
      />
    </section>
  );
}