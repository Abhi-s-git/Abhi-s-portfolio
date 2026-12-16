import { create } from "zustand";

interface TransitionState {
  entryProgress: number;

  fadeProgress: number;

  entryComplete: boolean;

  setEntryProgress: (progress: number) => void;

  setFadeProgress: (progress: number) => void;

  setEntryComplete: (complete: boolean) => void;

  resetTransition: () => void;
}

export const useTransitionStore =
  create<TransitionState>((set) => ({
    entryProgress: 0,

    fadeProgress: 0,

    entryComplete: false,

    setEntryProgress: (progress) =>
      set({
        entryProgress: Math.max(
          0,
          Math.min(1, progress)
        ),
      }),

    setFadeProgress: (progress) =>
      set({
        fadeProgress: Math.max(
          0,
          Math.min(1, progress)
        ),
      }),

    setEntryComplete: (complete) =>
      set({
        entryComplete: complete,
      }),

    resetTransition: () =>
      set({
        entryProgress: 0,
        fadeProgress: 0,
        entryComplete: false,
      }),
  }));