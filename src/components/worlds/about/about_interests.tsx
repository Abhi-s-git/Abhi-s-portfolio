"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

import { PROFILE } from "../../../data/profile";
import SectionReveal from "../../shared/section_reveal";

function InterestIcon({ id }: { id: string }) {
  const icons: Record<string, React.ReactNode> = {
    aiml: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="4" cy="5" r="2" />
        <circle cx="20" cy="5" r="2" />
        <circle cx="4" cy="19" r="2" />
        <circle cx="20" cy="19" r="2" />
        <path d="m6 7 4 3m8-3-4 3M6 17l4-3m8 3-4-3" />
      </>
    ),

    "agentic-ai": (
      <>
        <rect x="5" y="7" width="14" height="12" rx="3" />
        <path d="M12 3v4M2 12h3m14 0h3" />
        <circle cx="9" cy="12" r="1" />
        <circle cx="15" cy="12" r="1" />
        <path d="M9 16h6" />
      </>
    ),

    llm: (
      <>
        <path d="M4 4h16v12H9l-5 4V4Z" />
        <path d="M8 8h8M8 12h5" />
      </>
    ),

    nlp: (
      <>
        <path d="M3 5h18M3 10h12M3 15h18M3 20h9" />
        <circle cx="19" cy="10" r="2" />
        <circle cx="16" cy="20" r="2" />
      </>
    ),

    devops: (
      <>
        <path d="M12 12c-3-5-5-6-7-4-5 5 1 12 5 7l4-6c4-5 10 2 5 7-2 2-4 1-7-4Z" />
      </>
    ),

    mlops: (
      <>
        <path d="M4 7h16M4 17h16M7 4v6m10 4v6" />
        <circle cx="7" cy="7" r="3" />
        <circle cx="17" cy="17" r="3" />
        <path d="M12 10v4" />
      </>
    ),

    electronics: (
      <>
        <path d="m13 2-9 12h7l-1 8 10-13h-8l1-7Z" />
      </>
    ),

    embedded: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
        <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
      </>
    ),
  };

  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[id] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}

export default function AboutInterests() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="interests-heading"
      className="relative overflow-hidden px-6 pb-24 pt-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section divider */}

        <div className="mb-12 h-px bg-gradient-to-r from-[#E89A56]/40 via-white/10 to-transparent" />

        {/* Heading */}

        <SectionReveal>
          <div className="mb-10">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#E89A56]" />

              <span className="text-[10px] uppercase tracking-[0.3em] text-[#E89A56]">
                04 / Areas of Interest
              </span>
            </div>

            <h2
              id="interests-heading"
              className="text-4xl font-semibold tracking-tight md:text-5xl"
            >
              What drives my{" "}
              <span className="text-[#E89A56]">
                curiosity.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/45">
              Technologies and engineering domains I enjoy exploring.
            </p>

          </div>
        </SectionReveal>

        {/* Compact interests grid */}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {PROFILE.interests.map((interest, index) => (
            <SectionReveal
              key={interest.id}
              delay={index * 0.06}
              className="h-full"
            >
              <motion.div
                whileHover={
                  reducedMotion ? undefined : { y: -5 }
                }
                transition={{ duration: 0.25 }}
                style={
                  {
                    "--interest-color": interest.color,
                  } as CSSProperties
                }
                className="
                  group relative flex h-full
                  min-h-[165px] flex-col
                  overflow-hidden rounded-2xl
                  border border-white/10
                  bg-white/[0.025] p-5
                  transition-colors duration-300
                  hover:border-[var(--interest-color)]
                  md:p-6
                "
              >

                {/* Hover glow */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0
                    opacity-0 transition-opacity duration-500
                    group-hover:opacity-100
                  "
                  style={{
                    background: `radial-gradient(
                      circle at 15% 10%,
                      ${interest.color}18,
                      transparent 75%
                    )`,
                  }}
                />

                {/* Icon and number */}

                <div className="relative flex items-start justify-between">

                  <div
                    className="
                      flex h-12 w-12 items-center
                      justify-center rounded-xl
                    "
                    style={{
                      color: interest.color,
                      backgroundColor: `${interest.color}12`,
                      border: `1px solid ${interest.color}25`,
                    }}
                  >
                    <InterestIcon id={interest.id} />
                  </div>

                  <span className="font-mono text-[10px] text-white/25">
                    {interest.number}
                  </span>

                </div>

                {/* Interest name */}

                <div className="relative mt-auto pt-6">

                  <h3 className="text-sm font-semibold text-white/85 md:text-base">
                    {interest.shortTitle}
                  </h3>

                  <div
                    className="
                      mt-3 h-px w-6
                      transition-all duration-300
                      group-hover:w-12
                    "
                    style={{
                      backgroundColor: interest.color,
                    }}
                  />

                </div>

              </motion.div>
            </SectionReveal>
          ))}

        </div>

      </div>
    </section>
  );
}