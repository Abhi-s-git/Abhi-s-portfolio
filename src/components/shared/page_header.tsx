"use client";

import Link from "next/link";

import PageNavigation from "./page_navigation";

import { PLANETS } from "../../data/planets";

import type { PlanetId } from "../../types/planet";

interface PageHeaderProps {
  planetId: PlanetId;
}

export default function PageHeader({
  planetId,
}: PageHeaderProps) {
  const planet = PLANETS.find(
    (item) => item.id === planetId
  );

  const planetIndex = PLANETS.findIndex(
    (item) => item.id === planetId
  );

  if (!planet) return null;

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-white/[0.06]
        bg-[#050507]/80
        backdrop-blur-xl
      "
    >
      <div
        className="
          mx-auto flex min-h-20
          max-w-[1600px]
          items-center justify-between
          gap-4 px-5
          md:px-10 lg:px-16
        "
      >
        {/* Return to main universe */}

        <Link
          href="/"
          className="
            group flex items-center gap-3
            text-white/60
            transition-colors
            hover:text-white
          "
        >
          <span
            className="
              flex h-9 w-9
              items-center justify-center
              border border-white/15
              transition-colors
              group-hover:border-white/40
            "
          >
            ←
          </span>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] sm:block">
            Back to universe
          </span>
        </Link>

        {/* Current page identity */}

        <div className="text-center">
          <Link
            href="/"
            className="text-lg font-semibold tracking-[0.35em] text-white"
          >
            ABHI
          </Link>

          <div className="mt-1 flex items-center justify-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor:
                  planet.atmosphereColor,
              }}
            />

            <span
              className="
                text-[9px] uppercase
                tracking-[0.2em]
              "
              style={{
                color: planet.atmosphereColor,
              }}
            >
              {String(planetIndex + 1).padStart(2, "0")}
              {" / "}
              {planet.name}
            </span>
          </div>
        </div>

        {/* Destination navigation */}

        <PageNavigation
          currentPlanet={planetId}
        />
      </div>
    </header>
  );
}