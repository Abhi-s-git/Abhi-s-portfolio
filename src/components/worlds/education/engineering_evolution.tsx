"use client";

import { motion, useReducedMotion } from "motion/react";

import { EDUCATION } from "../../../data/education";
import SectionReveal from "../../shared/section_reveal";

function StageIcon({ id }: { id: string }) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "electronics" && (
        <>
          <rect x="12" y="12" width="24" height="24" rx="3" />
          <rect x="18" y="18" width="12" height="12" rx="2" />

          <path d="
            M18 5v7 M24 5v7 M30 5v7
            M18 36v7 M24 36v7 M30 36v7
            M5 18h7 M5 24h7 M5 30h7
            M36 18h7 M36 24h7 M36 30h7
          " />
        </>
      )}

      {id === "embedded" && (
        <>
          <rect x="7" y="7" width="34" height="34" rx="4" />

          <rect x="16" y="16" width="16" height="16" rx="2" />

          <path d="
            M16 20H11 M16 28H11
            M32 20H37 M32 28H37
            M20 16V11 M28 16V11
            M20 32V37 M28 32V37
          " />

          <circle cx="24" cy="24" r="3" />
        </>
      )}

      {id === "software" && (
        <>
          <rect x="4" y="8" width="40" height="32" rx="4" />

          <path d="M4 16h40" />

          <path d="
            M17 23l-6 5 6 5
            M31 23l6 5-6 5
            M27 21l-6 14
          " />

          <circle cx="10" cy="12" r="0.8" />
          <circle cx="15" cy="12" r="0.8" />
          <circle cx="20" cy="12" r="0.8" />
        </>
      )}

      {id === "intelligence" && (
        <>
          <path d="
            M24 8L10 17
            M24 8L38 17
            M10 17L10 33
            M38 17L38 33
            M10 33L24 40
            M38 33L24 40
            M10 17L24 24
            M38 17L24 24
            M10 33L24 24
            M38 33L24 24
            M24 8V40
          " />

          {[
            [24, 8],
            [10, 17],
            [38, 17],
            [24, 24],
            [10, 33],
            [38, 33],
            [24, 40],
          ].map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="3"
              fill="#101014"
            />
          ))}
        </>
      )}
    </svg>
  );
}

export default function EngineeringEvolution() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="engineering-evolution"
      aria-labelledby="evolution-heading"
      className="
        relative overflow-hidden
        bg-[#050507] px-6 py-20
        md:px-12 lg:px-20 lg:py-28
      "
    >
      {/* Background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[450px] w-[700px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#E6C88B]/[0.025]
          blur-[150px]
        "
      />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section heading */}

        <SectionReveal>
          <div className="mb-14 text-center">

            <p
              className="
                text-[10px] uppercase
                tracking-[0.35em]
                text-[#E6C88B]
              "
            >
              {EDUCATION.evolution.title}
            </p>

            <h2
              id="evolution-heading"
              className="
                mt-6 text-[clamp(2rem,5vw,4.5rem)]
                font-semibold leading-tight
                tracking-[-0.05em] text-white
              "
            >
              From Hardware to

              <span className="text-[#E6C88B]">
                {" "}Intelligence.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-xl
                text-sm leading-7 text-white/50
              "
            >
              {EDUCATION.evolution.description}
            </p>

          </div>
        </SectionReveal>

        {/* Evolution stages */}

        <div
          className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2 lg:grid-cols-4
          "
        >
          {EDUCATION.evolution.stages.map(
            (stage, index) => (
              <SectionReveal
                key={stage.id}
                delay={index * 0.12}
                className="h-full"
              >
                <div className="relative h-full">

                  <motion.div
                    whileHover={
                      reducedMotion
                        ? undefined
                        : { y: -5 }
                    }
                    transition={{ duration: 0.3 }}
                    className="
                      group relative flex h-full
                      min-h-[220px] flex-col
                      items-center justify-center
                      overflow-hidden rounded-2xl
                      border border-[#E6C88B]/15
                      bg-[#101014] p-6 text-center
                      transition-colors duration-300
                      hover:border-[#E6C88B]/40
                    "
                  >
                    {/* Card glow */}

                    <div
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        left-1/2 top-0
                        h-32 w-32 -translate-x-1/2
                        rounded-full opacity-0
                        blur-[65px]
                        transition-opacity duration-500
                        group-hover:opacity-10
                      "
                      style={{
                        backgroundColor: stage.color,
                      }}
                    />

                    {/* Icon */}

                    <div
                      style={{ color: stage.color }}
                      className="
                        relative mb-6 flex h-20 w-20
                        items-center justify-center
                        rounded-2xl
                        border border-[#E6C88B]/15
                        bg-[#E6C88B]/[0.04]
                      "
                    >
                      <StageIcon id={stage.id} />
                    </div>

                    {/* Stage title */}

                    <h3
                      className="
                        relative text-lg font-medium
                        text-white
                      "
                    >
                      {stage.title}
                    </h3>

                    <p
                      className="
                        relative mt-3 text-xs
                        leading-6 text-white/45
                      "
                    >
                      {stage.subtitle}
                    </p>

                    {/* Bottom accent */}

                    <div
                      aria-hidden="true"
                      style={{
                        backgroundColor: stage.color,
                      }}
                      className="
                        absolute bottom-0 left-1/2
                        h-px w-16 -translate-x-1/2
                        opacity-40
                      "
                    />

                  </motion.div>

                  {/* Connecting arrow */}

                  {index <
                    EDUCATION.evolution.stages.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="
                        absolute -right-[22px] top-1/2
                        z-10 hidden h-6 w-6
                        -translate-y-1/2 items-center
                        justify-center rounded-full
                        border border-[#E6C88B]/20
                        bg-[#050507]
                        text-[#E6C88B]/70 lg:flex
                      "
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M4 12h16M13 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}

                </div>
              </SectionReveal>
            )
          )}
        </div>

        {/* Closing statement */}

        <SectionReveal delay={0.2}>
          <div className="mt-12 text-center">

            <div
              aria-hidden="true"
              className="
                mx-auto mb-6 h-px w-24
                bg-gradient-to-r from-transparent
                via-[#E6C88B]/50 to-transparent
              "
            />

            <p
              className="
                text-sm tracking-wide
                text-[#E6C88B]/70
              "
            >
              Connecting hardware, software and intelligence.
            </p>

          </div>
        </SectionReveal>

      </div>
    </section>
  );
}