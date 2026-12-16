"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { PLANETS } from "../../data/planets";

import {
  useNavigationStore,
} from "../../stores/navigation_store";

import {
  useTransitionStore,
} from "../../stores/transition_store";

export default function TravelOverlay() {
  const reducedMotion = useReducedMotion();

  const selectedPlanet = useNavigationStore(
    (state) => state.selectedPlanet
  );

  const fadeProgress = useTransitionStore(
    (state) => state.fadeProgress
  );

  const entryComplete = useTransitionStore(
    (state) => state.entryComplete
  );

  const planet = PLANETS.find(
    (item) => item.id === selectedPlanet
  );

  if (fadeProgress <= 0) return null;

  return (
    <div
      className="absolute inset-0 z-[100] flex items-center justify-center bg-black"
      style={{
        opacity: fadeProgress,
      }}
    >
      {entryComplete && planet && (
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
          }}
          className="text-center"
        >
          <div
            className="mx-auto mb-8 h-px w-20"
            style={{
              backgroundColor:
                planet.atmosphereColor,

              boxShadow:
                `0 0 20px ${planet.atmosphereColor}`,
            }}
          />

          <p className="mb-5 text-[10px] uppercase tracking-[0.5em] text-white/40">
            Destination reached
          </p>

          <h1 className="text-4xl font-light uppercase tracking-[0.2em] text-white md:text-6xl">
            {planet.name}
          </h1>

          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-white/40">
            Entering multiverse
          </p>

          <div
            className="mx-auto mt-10 h-px w-24 overflow-hidden bg-white/10"
            role="status"
            aria-label="Entering destination"
          >
            <motion.div
              initial={{
                scaleX: reducedMotion ? 1 : 0,
              }}
              animate={{
                scaleX: 1,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                ease: "linear",
              }}
              className="h-full w-full origin-left"
              style={{
                backgroundColor:
                  planet.atmosphereColor,
              }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}