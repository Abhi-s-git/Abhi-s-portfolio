"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { PLANETS } from "../../data/planets";

import {
  useNavigationStore,
} from "../../stores/navigation_store";

import {
  useTransitionStore,
} from "../../stores/transition_store";

export default function WorldTransition() {
  const router = useRouter();

  const selectedPlanet = useNavigationStore(
    (state) => state.selectedPlanet
  );

  const entryComplete = useTransitionStore(
    (state) => state.entryComplete
  );

  useEffect(() => {
    if (!entryComplete || !selectedPlanet) {
      return;
    }

    const planet = PLANETS.find(
      (item) => item.id === selectedPlanet
    );

    if (!planet) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = window.setTimeout(() => {
      router.push(planet.route);
    }, reducedMotion ? 0 : 700);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    entryComplete,
    selectedPlanet,
    router,
  ]);

  return null;
}