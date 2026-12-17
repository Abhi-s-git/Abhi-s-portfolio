"use client";

import { motion, useReducedMotion } from "motion/react";
import SkillsIllustration from "./skills_illustration";
import { SKILLS } from "../../../data/skills";

export default function SkillsHero() {
  const reducedMotion = useReducedMotion();

  function scrollToSkills() {
    document
      .getElementById("skill-showcase")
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
        bg-[#050507] px-6 py-20
        md:px-12 lg:px-20 lg:py-24
      "
    >
      {/* Blue ambient illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-1/2
          h-[700px] w-[700px]
          -translate-y-1/2 rounded-full
          bg-[#2563EB]/[0.09]
          blur-[160px]
        "
      />

      {/* Futuristic background grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 opacity-[0.04]
        "
        style={{
          backgroundImage: `
            linear-gradient(#38BDF8 1px, transparent 1px),
            linear-gradient(90deg, #38BDF8 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at 75% 50%, black, transparent 75%)",
        }}
      />

      {/* Main hero content */}

      <div
        className="
          relative mx-auto grid w-full
          max-w-[1400px] items-center
          gap-12 lg:grid-cols-2 lg:gap-16
        "
      >
        {/* Left-side introduction */}

        <div>

          {/* Section label */}

          <motion.div
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
            }}
            className="flex items-center gap-4"
          >
            <span
              className="
                h-px w-10 bg-[#38BDF8]
                shadow-[0_0_10px_#38BDF8]
              "
            />

            <p
              className="
                text-[10px] font-medium
                uppercase tracking-[0.3em]
                text-[#38BDF8]
              "
            >
              Technical Capabilities
            </p>
          </motion.div>

          {/* Main title */}

          <motion.h1
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              delay: reducedMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-7 text-[clamp(4rem,8vw,8rem)]
              font-semibold leading-none
              tracking-[-0.06em] text-white
            "
          >
            {SKILLS.title}

            <span className="text-[#38BDF8]">.</span>
          </motion.h1>

          {/* Subtitle */}

          <motion.h2
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.2,
            }}
            className="
              mt-7 max-w-xl text-2xl
              font-light leading-relaxed
              tracking-tight text-white/85
              md:text-3xl
            "
          >
            Engineering Intelligence.

            <br />

            <span className="text-[#38BDF8]">
              Building Possibilities.
            </span>
          </motion.h2>

          {/* Minimal professional introduction */}

          <motion.p
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.3,
            }}
            className="
              mt-6 max-w-md text-sm
              leading-8 text-white/60
              md:text-base
            "
          >
            Building intelligent systems at the intersection
            of artificial intelligence, software engineering
            and hardware.
          </motion.p>

          {/* Explore Skills button */}

          <motion.div
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.4,
            }}
            className="mt-9"
          >
            <button
              type="button"
              onClick={scrollToSkills}
              className="
                group inline-flex items-center
                gap-5 rounded-lg border
                border-[#38BDF8]/35
                bg-[#38BDF8]/[0.08]
                px-7 py-4 text-sm
                font-medium text-[#38BDF8]
                transition-all duration-300
                hover:border-[#38BDF8]/70
                hover:bg-[#38BDF8]/15
                hover:shadow-[0_0_30px_rgba(56,189,248,0.12)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#38BDF8]
              "
            >
              Explore Skills

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  group-hover:translate-y-1
                  motion-reduce:transform-none
                "
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </button>
          </motion.div>

        </div>

        {/* Right-side technology illustration */}

<motion.div
  initial={{
    opacity: 0,
    scale: reducedMotion ? 1 : 0.92,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: reducedMotion ? 0 : 1.2,
    delay: reducedMotion ? 0 : 0.3,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="
    relative flex min-w-0 min-h-[320px]
    items-center justify-center
    md:min-h-[450px]
    lg:min-h-[550px]
  "
>
  <SkillsIllustration />
</motion.div>

      </div>
    </section>
  );
}