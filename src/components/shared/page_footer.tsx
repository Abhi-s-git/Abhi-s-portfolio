import Link from "next/link";

import { PLANETS } from "../../data/planets";

import type { PlanetId } from "../../types/planet";

interface PageFooterProps {
  planetId: PlanetId;
}

export default function PageFooter({
  planetId,
}: PageFooterProps) {
  const currentIndex = PLANETS.findIndex(
    (planet) => planet.id === planetId
  );

  if (currentIndex === -1) return null;

  const previous =
    currentIndex > 0
      ? PLANETS[currentIndex - 1]
      : null;

  const next =
    currentIndex < PLANETS.length - 1
      ? PLANETS[currentIndex + 1]
      : null;

  return (
    <footer
      className="
        border-t border-white/10
        bg-[#050507]
      "
    >
      <div className="mx-auto max-w-[1600px] px-5 py-10 md:px-10 lg:px-16">

        {/* Destination controls */}

        <div className="grid grid-cols-2 gap-4 md:gap-8">

          <Link
            href={previous?.route ?? "/"}
            className="
              group border border-white/10
              p-5 transition-colors
              hover:border-white/30
              hover:bg-white/[0.03]
              md:p-8
            "
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/40">
              ← Previous destination
            </p>

            <p
              className="mt-4 text-lg font-medium md:text-2xl"
              style={{
                color:
                  previous?.atmosphereColor ??
                  "#FFFFFF",
              }}
            >
              {previous?.name ?? "Universe"}
            </p>
          </Link>

          <Link
            href={next?.route ?? "/"}
            className="
              group border border-white/10
              p-5 text-right transition-colors
              hover:border-white/30
              hover:bg-white/[0.03]
              md:p-8
            "
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/40">
              Next destination →
            </p>

            <p
              className="mt-4 text-lg font-medium md:text-2xl"
              style={{
                color:
                  next?.atmosphereColor ??
                  "#FFFFFF",
              }}
            >
              {next?.name ?? "Universe"}
            </p>
          </Link>

        </div>

        {/* Portfolio branding */}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">

          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
            The Abhi Universe
          </p>

          <p className="text-[10px] tracking-wider text-white/30">
            Designed to explore.
            Built to inspire.
          </p>

        </div>
      </div>
    </footer>
  );
}