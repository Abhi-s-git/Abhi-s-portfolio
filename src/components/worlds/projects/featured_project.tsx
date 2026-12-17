"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import type { Project } from "../../../data/projects";

interface FeaturedProjectProps {
  project: Project;
}

/* ========================================
   ANIMATED GAME GENERATION VISUAL
======================================== */

function GameGenerationVisual() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none relative flex
        min-h-[350px] w-full items-center
        justify-center overflow-hidden
        rounded-2xl border border-[#A78BFA]/10
        bg-[#09090F] p-6 md:min-h-[420px]
      "
    >
      {/* Background grid */}

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(#A78BFA 1px, transparent 1px),
            linear-gradient(90deg, #A78BFA 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
          maskImage:
            "radial-gradient(ellipse, black, transparent 80%)",
        }}
      />

      {/* Ambient illumination */}

      <div
        className="
          absolute left-1/2 top-1/2
          h-64 w-64 -translate-x-1/2
          -translate-y-1/2 rounded-full
          bg-[#8B5CF6]/15 blur-[90px]
        "
      />

      {/* Floating decorative elements */}

      {Array.from({ length: 12 }, (_, index) => (
        <motion.div
          key={index}
          className="
            absolute h-1 w-1 rounded-full
            bg-[#A78BFA]
          "
          style={{
            left: `${8 + ((index * 23) % 84)}%`,
            top: `${8 + ((index * 17) % 84)}%`,
          }}
          animate={
            reducedMotion
              ? { opacity: 0.4 }
              : {
                  opacity: [0.15, 0.8, 0.15],
                  y: [0, -10, 0],
                }
          }
          transition={{
            duration: 3 + (index % 3),
            delay: index * 0.15,
            repeat: reducedMotion ? 0 : Infinity,
          }}
        />
      ))}

      {/* Conceptual generation workflow */}

      <div className="relative z-10 w-full max-w-[300px]">

        {/* Stage 1 — Natural language */}

        <motion.div
          animate={
            reducedMotion
              ? { y: 0 }
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: 4,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            rounded-xl border border-white/10
            bg-[#14141D] p-5
            shadow-[0_10px_40px_rgba(0,0,0,0.3)]
          "
        >
          <div className="flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" />

            <span className="ml-2 text-[9px] uppercase tracking-widest text-white/35">
              Natural Language
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">

            <span className="font-mono text-[#A78BFA]">
              &gt;
            </span>

            <span className="font-mono text-xs text-white/75">
              Create a playable game
            </span>

            <motion.span
              className="h-4 w-px bg-[#A78BFA]"
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: [1, 0, 1] }
              }
              transition={{
                duration: 1.2,
                repeat: reducedMotion ? 0 : Infinity,
              }}
            />

          </div>
        </motion.div>

        {/* Animated connection */}

        <div className="relative mx-auto h-10 w-px bg-[#A78BFA]/20">

          <motion.div
            className="
              absolute left-0 top-0
              h-3 w-px bg-[#C4B5FD]
              shadow-[0_0_10px_#A78BFA]
            "
            animate={
              reducedMotion
                ? { y: 12 }
                : { y: [0, 28] }
            }
            transition={{
              duration: 1.5,
              repeat: reducedMotion ? 0 : Infinity,
              ease: "linear",
            }}
          />

        </div>

        {/* Stage 2 — AI generation */}

        <div
          className="
            flex items-center gap-4
            rounded-xl border border-[#A78BFA]/25
            bg-[#A78BFA]/[0.06] p-5
          "
        >
          <motion.div
            animate={
              reducedMotion
                ? { rotate: 45 }
                : { rotate: [45, 135, 225, 315, 405] }
            }
            transition={{
              duration: 12,
              repeat: reducedMotion ? 0 : Infinity,
              ease: "linear",
            }}
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-lg border border-[#A78BFA]/50
              bg-[#A78BFA]/10
            "
          >
            <div className="h-4 w-4 rounded-sm bg-[#A78BFA]/60" />
          </motion.div>

          <div>
            <p className="text-xs font-medium text-[#C4B5FD]">
              AI Generation
            </p>

            <p className="mt-2 text-[10px] text-white/40">
              Intelligent code generation
            </p>
          </div>
        </div>

        {/* Animated connection */}

        <div className="relative mx-auto h-10 w-px bg-[#A78BFA]/20">

          <motion.div
            className="
              absolute left-0 top-0
              h-3 w-px bg-[#C4B5FD]
              shadow-[0_0_10px_#A78BFA]
            "
            animate={
              reducedMotion
                ? { y: 12 }
                : { y: [0, 28] }
            }
            transition={{
              duration: 1.5,
              delay: reducedMotion ? 0 : 0.7,
              repeat: reducedMotion ? 0 : Infinity,
              ease: "linear",
            }}
          />

        </div>

        {/* Stage 3 — Playable game */}

        <div
          className="
            flex items-center gap-4
            rounded-xl border border-[#34D399]/20
            bg-[#34D399]/[0.05] p-5
          "
        >
          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-lg bg-[#34D399]/10
              text-[#34D399]
            "
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8h12a4 4 0 0 1 4 4l-1 5a3 3 0 0 1-5 1l-2-2h-4l-2 2a3 3 0 0 1-5-1l-1-5a4 4 0 0 1 4-4Z" />

              <path d="M7 10v5M4.5 12.5h5M16 11h.01M19 14h.01" />
            </svg>
          </div>

          <div>
            <p className="text-xs font-medium text-[#34D399]">
              Playable Game
            </p>

            <p className="mt-2 text-[10px] text-white/40">
              Browser-based execution
            </p>
          </div>

          <span className="ml-auto h-2 w-2 rounded-full bg-[#34D399]" />
        </div>

        <p
          className="
            mt-6 text-center text-[9px]
            uppercase tracking-[0.2em]
            text-white/30
          "
        >
          Conceptual Generation Workflow
        </p>

      </div>
    </div>
  );
}

/* ========================================
   FEATURED PROJECT CARD
======================================== */

export default function FeaturedProject({
  project,
}: FeaturedProjectProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={
        reducedMotion ? undefined : { y: -4 }
      }
      transition={{ duration: 0.3 }}
      className="
        group relative h-full overflow-hidden
        rounded-3xl border border-[#A78BFA]/20
        bg-[#101014] p-6
        transition-colors duration-300
        hover:border-[#A78BFA]/40
        md:p-10 lg:p-12
      "
    >
      {/* Top accent line */}

      <div
        aria-hidden="true"
        className="
          absolute left-0 top-0 h-px w-full
          bg-gradient-to-r from-transparent
          via-[#A78BFA]/70 to-transparent
        "
      />

      {/* Background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-32 -top-40 h-96 w-96
          rounded-full bg-[#8B5CF6]/10
          blur-[100px]
        "
      />

      <div
        className="
          relative grid items-center gap-10
          lg:grid-cols-[1.05fr_1fr]
        "
      >
        {/* Project information */}

        <div>

          {/* Featured badge */}

          <div
            className="
              inline-flex items-center gap-3
              rounded-full border border-[#A78BFA]/25
              bg-[#A78BFA]/10 px-4 py-2
            "
          >
            <span
              aria-hidden="true"
              className="
                h-2 w-2 rounded-full bg-[#A78BFA]
                shadow-[0_0_12px_#A78BFA]
              "
            />

            <span
              className="
                text-[10px] font-medium uppercase
                tracking-[0.2em] text-[#C4B5FD]
              "
            >
              Featured Project
            </span>
          </div>

          {/* Title */}

          <h3
            className="
              mt-8 text-[clamp(2.5rem,5vw,4.5rem)]
              font-semibold leading-[1.05]
              tracking-[-0.05em] text-white
            "
          >
            {project.title}
            <span className="text-[#A78BFA]">.</span>
          </h3>

          <p
            className="
              mt-5 text-lg font-medium
              leading-relaxed text-[#C4B5FD]
              md:text-xl
            "
          >
            {project.subtitle}
          </p>

          <p
            className="
              mt-6 max-w-xl text-sm
              leading-8 text-white/55
              md:text-base
            "
          >
            {project.description}
          </p>

          {/* Technology stack */}

          <div className="mt-8">

            <p
              className="
                text-[10px] uppercase
                tracking-[0.2em] text-white/35
              "
            >
              Technology Stack
            </p>

            <div className="mt-4 flex flex-wrap gap-2">

              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="
                    rounded-md border border-white/10
                    bg-white/[0.03] px-3 py-2
                    text-xs text-white/65
                  "
                >
                  {technology}
                </span>
              ))}

            </div>
          </div>

          {/* External application button */}

          <div className="mt-10">

            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.externalLabel}: ${project.title} (opens in a new tab)`}
              className="
                group/button inline-flex items-center
                gap-5 rounded-lg bg-[#A78BFA]
                px-7 py-4 text-sm font-semibold
                text-[#09090F]
                transition-all duration-300
                hover:bg-[#C4B5FD]
                hover:shadow-[0_0_35px_rgba(167,139,250,0.25)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#C4B5FD]
              "
            >
              {project.externalLabel}

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  group-hover/button:translate-x-0.5
                  group-hover/button:-translate-y-0.5
                  motion-reduce:transform-none
                "
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>

            </a>

            <p className="mt-4 text-[11px] text-white/35">
              Opens the deployed application in a new tab.
              Sign-in may be required.
            </p>

          </div>
        </div>

        {/* Procedural animated visual */}

        <GameGenerationVisual />

      </div>
    </motion.article>
  );
}