"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import { LOCATION } from "../../../data/location";
import SectionReveal from "../../shared/section_reveal";

export default function ChamundiHills() {
  const sectionRef = useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-10%", "10%"]
  );

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.15, 1.05, 1.1]
  );

  return (
    <section
      ref={sectionRef}
      id="chamundi-hills"
      aria-labelledby="chamundi-heading"
      className="
        relative flex min-h-[90dvh]
        items-center overflow-hidden
        bg-[#050505] px-6 py-24
        md:px-12 lg:px-20
      "
    >
      {/* Panoramic background */}

      <motion.div
        style={{
          y: reducedMotion ? 0 : imageY,
          scale: reducedMotion ? 1 : imageScale,
        }}
        className="absolute -inset-[12%]"
      >
        <Image
          src={LOCATION.images.chamundi}
          alt="AI-generated artistic depiction of Chamundi Hills"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Cinematic shading */}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/20"
      />

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-r
          from-black/85 via-black/40 to-transparent
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-b
          from-[#050505] via-transparent to-[#050505]
        "
      />

      {/* Atmospheric mist */}

      <motion.div
        aria-hidden="true"
        animate={{
          x: reducedMotion ? 0 : ["-8%", "8%", "-8%"],
          opacity: reducedMotion ? 0.08 : [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 20,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          bottom-[10%] left-0
          h-[30%] w-full rounded-full
          bg-[#C4D5C4] blur-[100px]
        "
      />

      {/* Main content */}

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">

        <div className="max-w-3xl">

          <SectionReveal>
            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-[#86A789]" />

              <span
                className="
                  text-[10px] uppercase
                  tracking-[0.35em] text-[#A9C6A9]
                "
              >
                Nature & Spiritual Heritage
              </span>

            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <h2
              id="chamundi-heading"
              className="
                font-serif
                text-[clamp(3rem,7vw,7rem)]
                leading-[1.05] text-[#F5E6C8]
              "
            >
              Chamundi
              <br />

              <span className="text-[#A9C6A9]">
                Hills.
              </span>
            </h2>
          </SectionReveal>

          {/* Kannada title */}

          <SectionReveal delay={0.25}>
            <p
              lang="kn"
              className="
                mt-6 text-2xl font-medium
                text-[#D4AF37] md:text-3xl
              "
            >
              ಚಾಮುಂಡಿ ಬೆಟ್ಟ
            </p>
          </SectionReveal>

          {/* Decorative divider */}

          <SectionReveal delay={0.35}>
            <div className="my-8 flex items-center gap-3">

              <span className="h-px w-16 bg-[#D4AF37]/60" />

              <span className="h-2 w-2 rotate-45 border border-[#D4AF37]" />

            </div>
          </SectionReveal>

          <SectionReveal delay={0.45}>
            <h3
              className="
                font-serif text-xl
                text-[#F5E6C8] md:text-2xl
              "
            >
              Above the Royal City
            </h3>

            <p
              className="
                mt-5 max-w-xl text-base
                leading-8 text-white/75
              "
            >
              Overlooking Mysore, Chamundi Hills brings
              together natural beauty, spiritual heritage,
              and breathtaking views of the city below.
              It remains one of Mysore&apos;s most cherished
              landmarks.
            </p>
          </SectionReveal>

          {/* Compact information tags */}

          <SectionReveal delay={0.55}>
            <div className="mt-8 flex flex-wrap gap-3">

              {[
                "Chamundeshwari Temple",
                "Panoramic Views",
                "Spiritual Heritage",
              ].map((label) => (
                <span
                  key={label}
                  className="
                    rounded-full border
                    border-[#A9C6A9]/25
                    bg-black/30 px-4 py-2
                    text-xs text-[#C5D8C5]
                    backdrop-blur-md
                  "
                >
                  {label}
                </span>
              ))}

            </div>
          </SectionReveal>

        </div>
      </div>

      {/* Bottom location label */}

      <div
        className="
          absolute bottom-8 right-6 z-10
          text-right md:right-12 lg:right-20
        "
      >
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]">
          Chamundi Hills
        </p>

        <p className="mt-2 text-xs text-white/60">
          Mysuru · Karnataka
        </p>

        <p className="mt-2 text-[10px] text-white/50">
          AI-generated artistic representation
        </p>
      </div>

    </section>
  );
}