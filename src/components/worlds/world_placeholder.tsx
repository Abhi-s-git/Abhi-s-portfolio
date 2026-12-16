"use client";

import { useEffect } from "react";

import Link from "next/link";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { PLANETS } from "../../data/planets";

import type {
  PlanetId,
} from "../../types/planet";

import {
  useNavigationStore,
} from "../../stores/navigation_store";

import {
  useTransitionStore,
} from "../../stores/transition_store";

import {
  useInteractionStore,
} from "../../stores/interaction_store";

interface WorldPlaceholderProps {
  planetId: PlanetId;
}

export default function WorldPlaceholder({
  planetId,
}: WorldPlaceholderProps) {
  const reducedMotion = useReducedMotion();

  const planet = PLANETS.find(
    (item) => item.id === planetId
  );

  useEffect(() => {
    useNavigationStore
      .getState()
      .resetNavigation();

    useTransitionStore
      .getState()
      .resetTransition();

    useInteractionStore
      .getState()
      .setHoveredPlanet(null);
  }, []);

  if (!planet) return null;

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-black text-white">

      {/* Atmospheric background */}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at 50% 60%,
              ${planet.color}30,
              transparent 65%
            )
          `,
        }}
      />

      {/* Return navigation */}

      <Link
        href="/"
        className="absolute left-8 top-8 z-20 border border-white/15 bg-white/5 px-5 py-3 text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
      >
        ← Return to universe
      </Link>

      {/* Destination content */}

      <motion.div
        initial={{
          opacity: reducedMotion ? 1 : 0,
          y: reducedMotion ? 0 : 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 1.5,
          ease: "easeOut",
        }}
        className="relative z-10 px-6 text-center"
      >
        <div
          className="mx-auto mb-10 h-px w-24"
          style={{
            backgroundColor:
              planet.atmosphereColor,

            boxShadow:
              `0 0 20px ${planet.atmosphereColor}`,
          }}
        />

        <p
          className="mb-6 text-xs uppercase tracking-[0.5em]"
          style={{
            color: planet.atmosphereColor,
          }}
        >
          Multiverse entered
        </p>

        <h1 className="text-5xl font-light uppercase tracking-[0.15em] md:text-8xl">
          {planet.name}
        </h1>

        <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-white/50">
          {planet.description}
        </p>

        <div className="mt-12 inline-flex items-center gap-3 border border-white/10 px-5 py-3">

          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor:
                planet.atmosphereColor,

              boxShadow:
                `0 0 10px ${planet.atmosphereColor}`,
            }}
          />

          <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
            World under development
          </span>

        </div>
      </motion.div>

      {/* World identifier */}

      <div className="absolute bottom-8 right-8 text-[10px] uppercase tracking-[0.3em] text-white/30">
        The Abhi Universe / {planet.id}
      </div>

    </main>
  );
}