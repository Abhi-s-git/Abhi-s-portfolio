import { create } from "zustand";

import type { PlanetId } from "../types/planet";

export type ExplorationMode =
  | "guided"
  | "free";

export type NavigationStatus =
  | "idle"
  | "selected"
  | "travelling"
  | "arriving";

interface NavigationState {
  selectedPlanet: PlanetId | null;

  explorationMode: ExplorationMode;

  status: NavigationStatus;

  startExploration: () => void;

  selectPlanet: (planet: PlanetId) => void;

  setStatus: (status: NavigationStatus) => void;

  resetNavigation: () => void;
}

export const useNavigationStore =
  create<NavigationState>((set) => ({
    selectedPlanet: null,

    explorationMode: "free",

    status: "idle",

    startExploration: () =>
      set((state) => {
        if (
          state.status === "travelling" ||
          state.status === "arriving"
        ) {
          return state;
        }

        return {
          selectedPlanet: "about",
          explorationMode: "guided",
          status: "selected",
        };
      }),

    selectPlanet: (planet) =>
      set((state) => {
        if (
          state.status === "travelling" ||
          state.status === "arriving"
        ) {
          return state;
        }

        return {
          selectedPlanet: planet,
          explorationMode: "free",
          status: "selected",
        };
      }),

    setStatus: (status) =>
      set({ status }),

    resetNavigation: () =>
      set({
        selectedPlanet: null,
        explorationMode: "free",
        status: "idle",
      }),
  }));