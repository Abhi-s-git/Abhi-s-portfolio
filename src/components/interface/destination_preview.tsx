"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { PLANETS } from "../../data/planets";

import { useInteractionStore } from "../../stores/interaction_store";

import { useNavigationStore } from "../../stores/navigation_store";

export default function DestinationPreview() {
  const reducedMotion = useReducedMotion();

  const hoveredPlanet = useInteractionStore(
    (state) => state.hoveredPlanet
  );

  const selectedPlanet = useNavigationStore(
    (state) => state.selectedPlanet
  );

  const activePlanet = hoveredPlanet ?? selectedPlanet;

  const planet = PLANETS.find(
    (item) => item.id === activePlanet
  );

  const isSelected =
    planet?.id === selectedPlanet;

  return (
    <div className="pointer-events-none absolute left-1/2 top-24 z-20 w-max max-w-[90vw] -translate-x-1/2 lg:top-9">

      <AnimatePresence mode="wait">
        {planet && (
          <motion.div
            key={planet.id}
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : -12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: reducedMotion ? 0 : -12,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            className="
              relative
              flex
              items-center
              gap-3
              overflow-hidden
              rounded-sm
              border
              border-white/15
              bg-black/50
              px-4
              py-2.5
              backdrop-blur-md
            "
          >

            {/* Miniature planet */}

            <div
              className="h-7 w-7 shrink-0 rounded-full"
              style={{
                background: `radial-gradient(
                  circle at 30% 25%,
                  ${planet.atmosphereColor},
                  ${planet.color} 45%,
                  #030303 100%
                )`,
                boxShadow: `0 0 12px ${planet.color}55`,
              }}
            />

            {/* Destination information */}

            <div className="min-w-0">

              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-white">
                {planet.name}
              </h2>

              <p className="mt-1 hidden max-w-[220px] truncate text-[10px] text-white/50 sm:block">
                {planet.description}
              </p>

            </div>

            {/* Separator */}

            <div className="h-7 w-px shrink-0 bg-white/15" />

            {/* Navigation status */}

            <div className="flex shrink-0 items-center gap-2">

              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: planet.atmosphereColor,
                  boxShadow: `0 0 8px ${planet.atmosphereColor}`,
                }}
              />

              <span className="text-[9px] uppercase tracking-[0.15em] text-orange-200">
                {isSelected
                  ? "Target locked"
                  : "Detected"}
              </span>

            </div>

            {/* Bottom accent line */}

            <div
              className="absolute bottom-0 left-0 h-px w-full"
              style={{
                background: `linear-gradient(
                  90deg,
                  transparent,
                  ${planet.atmosphereColor},
                  transparent
                )`,
              }}
            />

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}