"use client";

import { motion, useReducedMotion } from "motion/react";
import InternshipsIllustration from "./internships_illustration";
import {
  INTERNSHIPS,
  getInternshipCount,
} from "../../../data/internships";

export default function InternshipsHero() {
  const reducedMotion = useReducedMotion();

  const scrollToExperience = () => {
    document
      .getElementById("professional-experience")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
  };

  return (
    <section
      className="
        relative flex min-h-[calc(85dvh-80px)]
        items-center overflow-hidden
        bg-[#050507] px-6 py-16
        md:px-12 lg:px-20
      "
    >
      {/* Purple ambient glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          right-0 top-1/2 h-[600px] w-[600px]
          -translate-y-1/2 rounded-full
          bg-[#7650B5]/[0.12] blur-[160px]
        "
      />

      {/* Background grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-[0.035]
        "
        style={{
          backgroundImage: `
            linear-gradient(#A77AFF 1px, transparent 1px),
            linear-gradient(90deg, #A77AFF 1px, transparent 1px)
          `,
          backgroundSize: "65px 65px",
          maskImage:
            "radial-gradient(ellipse at 75% 50%, black, transparent 70%)",
        }}
      />

      {/* Main content */}

      <div
        className="
          relative mx-auto grid w-full
          max-w-[1400px] items-center gap-12
          lg:grid-cols-[1.1fr_0.9fr]
        "
      >
        {/* Left content */}

        <div className="relative z-10">

          {/* Section label */}

          <motion.div
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
            }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#A77AFF]" />

            <p
              className="
                text-[10px] uppercase
                tracking-[0.35em] text-[#A77AFF]
              "
            >
              Professional Experience
            </p>
          </motion.div>

          {/* Main title */}

          <motion.h1
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 25,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.1,
            }}
            className="
              text-[clamp(3rem,7vw,7.5rem)]
              font-semibold leading-[1.05]
              tracking-[-0.06em] text-white
            "
          >
            {INTERNSHIPS.title}
            <span className="text-[#A77AFF]">.</span>
          </motion.h1>

          {/* Subtitle */}

          <motion.h2
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.25,
            }}
            className="
              mt-6 text-2xl font-medium
              text-[#A77AFF] md:text-3xl
            "
          >
            {INTERNSHIPS.subtitle}
          </motion.h2>

          {/* Introduction */}

          <motion.p
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.4,
            }}
            className="
              mt-6 max-w-xl text-base
              leading-8 text-white/55
            "
          >
            {INTERNSHIPS.introduction}
          </motion.p>

          {/* Explore button */}

          <motion.button
            type="button"
            onClick={scrollToExperience}
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : 0.55,
            }}
            whileHover={
              reducedMotion ? undefined : { y: -3 }
            }
            whileTap={
              reducedMotion ? undefined : { scale: 0.98 }
            }
            className="
              group mt-9 inline-flex items-center
              gap-5 rounded-lg
              border border-[#A77AFF]/40
              bg-[#A77AFF]/10 px-6 py-4
              text-sm font-medium text-[#C5A8FF]
              transition-colors duration-300
              hover:border-[#A77AFF]
              hover:bg-[#A77AFF]/20
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#A77AFF]
            "
          >
            Explore Experience

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="
                transition-transform
                group-hover:translate-y-1
                motion-reduce:transform-none
              "
            >
              <path d="M12 4v16M5 13l7 7 7-7" />
            </svg>
          </motion.button>

          {/* Experience summary */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.7,
            }}
            className="
              mt-12 flex flex-wrap items-center
              gap-8 border-t border-white/[0.07]
              pt-8
            "
          >
            <div>
              <p className="text-3xl font-semibold text-[#A77AFF]">
                {String(getInternshipCount()).padStart(2, "0")}
              </p>

              <p
                className="
                  mt-2 text-[10px] uppercase
                  tracking-[0.2em] text-white/40
                "
              >
                Internships
              </p>
            </div>

            <div
              aria-hidden="true"
              className="h-12 w-px bg-white/10"
            />

            <div>
              <p className="text-sm font-medium text-white/80">
                Artificial Intelligence
              </p>

              <p className="mt-2 text-sm text-white/45">
                Electronics Engineering
              </p>
            </div>

          </motion.div>

        </div>

       {/* Right visual container */}

<motion.div
  initial={{
    opacity: 0,
    scale: reducedMotion ? 1 : 0.9,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: reducedMotion ? 0 : 1.2,
    delay: reducedMotion ? 0 : 0.5,
  }}
  className="
    relative flex min-w-0
    items-center justify-center
  "
>
  <InternshipsIllustration />
</motion.div>

      </div>
    </section>
  );
}