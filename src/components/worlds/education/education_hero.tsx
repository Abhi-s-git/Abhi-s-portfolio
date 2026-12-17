"use client";

import { motion, useReducedMotion } from "motion/react";
import EducationIllustration from "./education_illustration";
import { EDUCATION } from "../../../data/education";

export default function EducationHero() {
  const reducedMotion = useReducedMotion();

  function scrollToJourney() {
    document
      .getElementById("academic-journey")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
  }

  return (
    <section
      className="
        relative flex min-h-[calc(85dvh-80px)]
        items-center overflow-hidden
        bg-[#050507]
        px-6 py-16 md:px-12 lg:px-20
      "
    >
      {/* Ambient champagne-gold lighting */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          right-0 top-1/2
          h-[600px] w-[600px]
          -translate-y-1/2 rounded-full
          bg-[#E6C88B]/[0.045]
          blur-[160px]
        "
      />

      {/* Subtle background grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 opacity-20
        "
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(230,200,139,0.05) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(230,200,139,0.05) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "70px 70px",
          maskImage: `
            radial-gradient(
              ellipse at 75% 50%,
              black,
              transparent 70%
            )
          `,
        }}
      />

      <div
        className="
          relative mx-auto grid w-full
          max-w-[1400px] items-center
          gap-12 lg:grid-cols-[1.1fr_0.9fr]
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
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.3,
            }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#E6C88B]" />

            <span
              className="
                text-[10px] uppercase
                tracking-[0.35em]
                text-[#E6C88B]
              "
            >
              The Foundation of My Journey
            </span>
          </motion.div>

          {/* Main title */}

          <div className="overflow-hidden">

            <motion.h1
              initial={{
                opacity: 0,
                y: reducedMotion ? 0 : "100%",
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1,
                delay: reducedMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                text-[clamp(3rem,7.5vw,8rem)]
                font-semibold leading-none
                tracking-[-0.06em]
                text-white
              "
            >
              {EDUCATION.title}

              <span className="text-[#E6C88B]">
                .
              </span>
            </motion.h1>

          </div>

          {/* Academic subtitle */}

          <motion.h2
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.8,
            }}
            className="
              mt-8 max-w-xl text-2xl
              font-medium leading-relaxed
              text-[#E6C88B] md:text-3xl
            "
          >
            {EDUCATION.subtitle}
          </motion.h2>

          {/* Introduction */}

          <motion.p
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 1,
            }}
            className="
              mt-6 max-w-lg text-base
              leading-8 text-white/55
            "
          >
            {EDUCATION.introduction}
          </motion.p>

          {/* Explore button */}

          <motion.div
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 1.2,
            }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={scrollToJourney}
              className="
                group inline-flex items-center
                gap-5 rounded-full
                border border-[#E6C88B]/40
                bg-[#E6C88B]/[0.04]
                px-7 py-4 text-sm
                text-[#E6C88B]
                transition-colors duration-300
                hover:bg-[#E6C88B]
                hover:text-black
              "
            >
              Explore Academic Journey

              <svg
                width="18"
                height="18"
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
            </button>
          </motion.div>

          {/* Academic journey indicator */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 1,
              delay: reducedMotion ? 0 : 1.5,
            }}
            className="mt-14 max-w-md"
          >
            <div
              className="
                flex items-center justify-between
                font-mono text-xs text-[#E6C88B]
              "
            >
              <span>2021</span>
              <span>2024</span>
              <span>2027</span>
            </div>

            <div className="relative my-4 h-px bg-white/10">

              <motion.div
                initial={{
                  scaleX: reducedMotion ? 1 : 0,
                }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 1.5,
                  delay: reducedMotion ? 0 : 1.6,
                  ease: "easeOut",
                }}
                className="
                  absolute inset-0 origin-left
                  bg-gradient-to-r
                  from-[#C9A46B]/30
                  to-[#E6C88B]
                "
              />

              {[0, 50, 100].map((position) => (
                <span
                  key={position}
                  style={{ left: `${position}%` }}
                  className="
                    absolute top-1/2
                    h-2 w-2 -translate-x-1/2
                    -translate-y-1/2 rounded-full
                    bg-[#E6C88B]
                    shadow-[0_0_10px_#E6C88B]
                  "
                />
              ))}

            </div>

            <div
              className="
                flex justify-between
                text-[10px] uppercase
                tracking-[0.15em] text-white/40
              "
            >
              <span>Electronics</span>
              <span>AI & ML</span>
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
            delay: reducedMotion ? 0 : 0.6,
          }}
          className="
            relative flex min-h-[300px]
            items-center justify-center
            lg:min-h-[500px]
          "
        >
            <EducationIllustration />
          </motion.div>

      </div>
    </section>
  );
}