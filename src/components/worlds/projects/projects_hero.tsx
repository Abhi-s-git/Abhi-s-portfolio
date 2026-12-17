"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  PROJECTS,
  getProjectCount,
} from "../../../data/projects";

export default function ProjectsHero() {
  const reducedMotion = useReducedMotion();

  const projectCount = String(getProjectCount()).padStart(2, "0");

  function scrollToProjects() {
    document
      .getElementById("project-showcase")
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
      {/* Orange ambient glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-1/2
          h-[700px] w-[700px]
          -translate-y-1/2 rounded-full
          bg-[#FF541F] opacity-[0.07]
          blur-[160px]
        "
      />

      {/* Engineering background grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 opacity-[0.035]
        "
        style={{
          backgroundImage: `
            linear-gradient(#FF541F 1px, transparent 1px),
            linear-gradient(90deg, #FF541F 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at 75% 50%, black, transparent 75%)",
        }}
      />

      {/* Main hero layout */}

      <div
        className="
          relative mx-auto grid w-full
          max-w-[1400px] items-center
          gap-12 lg:grid-cols-2 lg:gap-16
        "
      >
        {/* Left content */}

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
              duration: reducedMotion ? 0 : 0.6,
            }}
            className="flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#FF541F]" />

            <span
              className="
                text-[10px] font-medium uppercase
                tracking-[0.3em] text-[#FF8A50]
              "
            >
              Engineering & Innovation
            </span>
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
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-7 text-[clamp(4rem,8vw,8rem)]
              font-semibold leading-[0.95]
              tracking-[-0.07em] text-white
            "
          >
            {PROJECTS.title}
            <span className="text-[#FF541F]">.</span>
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
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.3,
            }}
            className="
              mt-8 max-w-xl
              text-2xl font-medium
              leading-tight tracking-tight
              text-white/85 md:text-4xl
            "
          >
            {PROJECTS.subtitle}
          </motion.h2>

          {/* Description */}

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
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.45,
            }}
            className="
              mt-6 max-w-lg
              text-sm leading-8
              text-white/50 md:text-base
            "
          >
            {PROJECTS.introduction}
          </motion.p>

          {/* Explore button */}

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
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : 0.6,
            }}
            className="mt-10"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="
                group inline-flex items-center
                gap-5 rounded-lg
                border border-[#FF541F]/30
                bg-[#FF541F]/[0.08]
                px-7 py-4 text-sm
                font-medium text-[#FF8A50]
                transition-all duration-300
                hover:border-[#FF541F]/70
                hover:bg-[#FF541F]/15
                hover:shadow-[0_0_30px_rgba(255,84,31,0.12)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#FF8A50]
              "
            >
              Explore Projects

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
                <path d="M12 4v16M5 13l7 7 7-7" />
              </svg>
            </button>
          </motion.div>

          {/* Project information */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.8,
            }}
            className="
              mt-12 flex flex-wrap items-center
              gap-8 border-t border-white/[0.07]
              pt-8
            "
          >
            <div>
              <p
                className="
                  text-4xl font-light
                  tracking-tight text-white
                "
              >
                {projectCount}
                <span className="text-[#FF541F]">.</span>
              </p>

              <p
                className="
                  mt-2 text-[10px] uppercase
                  tracking-[0.2em] text-white/40
                "
              >
                Projects
              </p>
            </div>

            <div className="h-12 w-px bg-white/10" />

            <div>
              <p className="text-sm font-medium text-white/70">
                Artificial Intelligence
              </p>

              <p className="mt-2 text-xs text-white/40">
                Software · Automation · Computer Vision
              </p>
            </div>
          </motion.div>

        </div>

        {/* Right-side illustration */}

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
            relative flex min-h-[320px]
            items-center justify-center
            md:min-h-[450px]
            lg:min-h-[550px]
          "
        >
          {/* Temporary engineering core placeholder */}

          <div
            aria-hidden="true"
            className="
              relative flex aspect-square
              w-full max-w-[420px]
              items-center justify-center
            "
          >
            <div
              className="
                absolute inset-0 rounded-full
                border border-[#FF541F]/10
              "
            />

            <div
              className="
                absolute inset-[12%] rounded-full
                border border-dashed border-[#FF541F]/20
              "
            />

            <div
              className="
                absolute inset-[25%] rounded-full
                border border-[#FF541F]/15
              "
            />

            <div
              className="
                absolute h-40 w-40
                rounded-full bg-[#FF541F]/10
                blur-[70px]
              "
            />

            <div
              className="
                relative flex h-32 w-32
                rotate-45 items-center
                justify-center rounded-xl
                border border-[#FF541F]/40
                bg-[#101014]
                shadow-[0_0_50px_rgba(255,84,31,0.1)]
              "
            >
              <div
                className="
                  h-20 w-20 rounded-lg
                  border border-[#FF541F]/30
                  bg-[#FF541F]/10
                "
              />
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}