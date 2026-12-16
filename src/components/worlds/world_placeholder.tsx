"use client";

import { PLANETS } from "../../data/planets";

import type { PlanetId } from "../../types/planet";

import PageLayout from "../shared/page_layout";

import SectionReveal from "../shared/section_reveal";

interface WorldPlaceholderProps {
  planetId: PlanetId;
}

export default function WorldPlaceholder({
  planetId,
}: WorldPlaceholderProps) {
  const planet = PLANETS.find(
    (item) => item.id === planetId
  );

  const planetIndex = PLANETS.findIndex(
    (item) => item.id === planetId
  );

  if (!planet) return null;

  return (
    <PageLayout planetId={planetId}>

      <section
        className="
          relative flex
          min-h-[calc(100dvh-80px)]
          items-center justify-center
          overflow-hidden
          px-6 py-24
        "
      >
        {/* Subtle background illumination */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
          "
          style={{
            background: `
              radial-gradient(
                ellipse at 50% 40%,
                ${planet.atmosphereColor}12,
                transparent 65%
              )
            `,
          }}
        />

        {/* Destination information */}

        <div className="relative z-10 max-w-3xl text-center">

          <SectionReveal delay={0.1}>

            <div className="mb-8 flex items-center justify-center gap-4">

              <span
                className="h-px w-10"
                style={{
                  backgroundColor:
                    planet.atmosphereColor,
                }}
              />

              <span
                className="text-[10px] uppercase tracking-[0.4em]"
                style={{
                  color: planet.atmosphereColor,
                }}
              >
                Destination{" "}
                {String(planetIndex + 1).padStart(2, "0")}
              </span>

              <span
                className="h-px w-10"
                style={{
                  backgroundColor:
                    planet.atmosphereColor,
                }}
              />

            </div>

          </SectionReveal>

          <SectionReveal delay={0.2}>

            <h1
              className="
                text-[clamp(3rem,8vw,8rem)]
                font-semibold
                leading-none
                tracking-[-0.05em]
              "
            >
              {planet.name}
            </h1>

          </SectionReveal>

          <SectionReveal delay={0.35}>

            <p
              className="
                mx-auto mt-8 max-w-lg
                text-sm leading-7
                text-white/50
                md:text-base
              "
            >
              {planet.description}
            </p>

          </SectionReveal>

          <SectionReveal delay={0.5}>

            <div
              className="
                mt-12 inline-flex
                items-center gap-3
                border border-white/10
                bg-white/[0.02]
                px-5 py-3
              "
            >

              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor:
                    planet.atmosphereColor,

                  boxShadow:
                    `0 0 12px ${planet.atmosphereColor}`,
                }}
              />

              <span
                className="
                  text-[9px] uppercase
                  tracking-[0.25em]
                  text-white/40
                "
              >
                Page under development
              </span>

            </div>

          </SectionReveal>

        </div>

      </section>

    </PageLayout>
  );
}