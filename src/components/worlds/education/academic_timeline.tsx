"use client";

import { useRef } from "react";

import {
  motion,
  useScroll,
  useReducedMotion,
} from "motion/react";

import { EDUCATION } from "../../../data/education";

import SectionReveal from "../../shared/section_reveal";
import InstitutionCard from "./institution_card";

export default function AcademicTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 65%"],
  });

  return (
    <section
      id="academic-journey"
      aria-labelledby="academic-heading"
      className="
        relative scroll-mt-20 overflow-hidden
        bg-[#050507] px-6 py-24
        md:px-12 lg:px-20 lg:py-32
      "
    >
      {/* Background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-0 top-1/3 h-[500px] w-[500px]
          rounded-full bg-[#E6C88B]/[0.035]
          blur-[150px]
        "
      />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section heading */}

        <SectionReveal>
          <div className="mb-16 md:mb-24">

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-[#E6C88B]" />

              <span
                className="
                  text-[10px] uppercase
                  tracking-[0.35em]
                  text-[#E6C88B]
                "
              >
                Academic Journey
              </span>

            </div>

            <h2
              id="academic-heading"
              className="
                text-[clamp(2.5rem,6vw,5.5rem)]
                font-semibold leading-tight
                tracking-[-0.05em] text-white
              "
            >
              My Qualifications
              <span className="text-[#E6C88B]">.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">
              An academic journey connecting electronics,
              engineering and artificial intelligence.
            </p>

          </div>
        </SectionReveal>

        {/* Timeline */}

        <div ref={timelineRef} className="relative">

          {/* Static timeline track */}

          <div
            aria-hidden="true"
            className="
              absolute bottom-0 left-[7px]
              top-0 w-px bg-[#E6C88B]/15
              md:left-[159px]
            "
          />

          {/* Animated timeline progression */}

          <motion.div
            aria-hidden="true"
            style={{
              scaleY: reducedMotion
                ? 1
                : scrollYProgress,
            }}
            className="
              absolute bottom-0 left-[7px]
              top-0 w-px origin-top
              bg-gradient-to-b
              from-[#F5E6C8] via-[#E6C88B]
              to-[#C9A46B]
              shadow-[0_0_12px_#E6C88B]
              md:left-[159px]
            "
          />

          {/* Academic entries */}

          <div className="space-y-16 md:space-y-24">

            {EDUCATION.institutions.map(
              (institution, index) => (
                <article
                  key={institution.id}
                  className="
                    relative grid gap-6 pl-8
                    md:grid-cols-[130px_minmax(0,1fr)]
                    md:gap-16 md:pl-0
                  "
                >

                  {/* Academic period */}

                  <SectionReveal
                    direction="right"
                    delay={index * 0.1}
                  >
                    <div className="md:pt-8">

                      <p
                        className="
                          font-mono text-lg
                          font-medium text-[#E6C88B]
                        "
                      >
                        {institution.startYear}
                        {" — "}
                        {institution.endYear}
                      </p>

                      <p
                        className="
                          mt-2 text-[10px] uppercase
                          tracking-[0.2em]
                          text-white/40
                        "
                      >
                        {institution.qualification}
                      </p>

                    </div>
                  </SectionReveal>

                  {/* Timeline marker */}

                  <div
                    aria-hidden="true"
                    className="
                      absolute left-0 top-1
                      z-10 flex h-4 w-4
                      items-center justify-center
                      md:left-[152px] md:top-9
                    "
                  >
                    {institution.status === "pursuing" &&
                      !reducedMotion && (
                        <motion.span
                          animate={{
                            scale: [1, 2.2, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="
                            absolute h-4 w-4
                            rounded-full
                            border border-[#E6C88B]
                          "
                        />
                      )}

                    <span
                      className="
                        relative h-3 w-3 rounded-full
                        border-2 border-[#F5E6C8]
                        bg-[#E6C88B]
                        shadow-[0_0_12px_#E6C88B]
                      "
                    />

                  </div>

                  {/* Premium institution card */}

                  <SectionReveal
                    direction="left"
                    delay={index * 0.15}
                    className="min-w-0"
                  >
                    <InstitutionCard
                      institution={institution}
                    />
                  </SectionReveal>

                </article>
              )
            )}

          </div>
        </div>

        {/* Timeline ending */}

        <SectionReveal>
          <div
            className="
              mt-16 flex items-center gap-4
              pl-8 md:pl-[194px]
            "
          >
            <span className="h-px w-10 bg-[#E6C88B]/30" />

            <p
              className="
                text-[10px] uppercase
                tracking-[0.25em]
                text-white/35
              "
            >
              The Journey Continues
            </p>
          </div>
        </SectionReveal>

      </div>
    </section>
  );
}