import { create } from "zustand";

import { persist } from "zustand/middleware";

interface AudioState {
  enabled: boolean;
  volume: number;

  setEnabled: (enabled: boolean) => void;
  setVolume: (volume: number) => void;
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      enabled: false,

      volume: 0.25,

      setEnabled: (enabled) =>
        set({ enabled }),

      setVolume: (volume) =>
        set({
          volume: Math.max(0, Math.min(1, volume)),
        }),
    }),
    {
      name: "abhi-universe-audio",

      partialize: (state) => ({
        volume: state.volume,
      }),
    }
  )
);