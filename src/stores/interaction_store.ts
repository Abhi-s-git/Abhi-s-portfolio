import { create } from "zustand";

import type { PlanetId } from "../types/planet";

interface InteractionState {
  hoveredPlanet: PlanetId | null;

  setHoveredPlanet: (planet: PlanetId | null) => void;

  clearHover: (planet: PlanetId) => void;
}

export const useInteractionStore =
  create<InteractionState>((set) => ({
    hoveredPlanet: null,

    setHoveredPlanet: (planet) =>
      set({
        hoveredPlanet: planet,
      }),

    clearHover: (planet) =>
      set((state) => ({
        hoveredPlanet:
          state.hoveredPlanet === planet
            ? null
            : state.hoveredPlanet,
      })),
  }));