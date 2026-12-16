"use client";

import { useEffect, useState } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { useAudioStore } from "../../stores/audio_store";

import { ambientAudio } from "../../lib/ambient_audio";

export default function SoundToggle() {
  const reducedMotion = useReducedMotion();

  const [pending, setPending] = useState(false);

  const enabled = useAudioStore(
    (state) => state.enabled
  );

  const volume = useAudioStore(
    (state) => state.volume
  );

  const setEnabled = useAudioStore(
    (state) => state.setEnabled
  );

  useEffect(() => {
    ambientAudio.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();

      useAudioStore.getState().setEnabled(false);
    };
  }, []);

  async function toggleSound() {
    if (pending) return;

    if (enabled) {
      ambientAudio.pause();

      setEnabled(false);

      return;
    }

    setPending(true);

    try {
      await ambientAudio.play(volume);

      setEnabled(true);
    } catch (error) {
      console.error(
        "Unable to start ambient audio:",
        error
      );

      setEnabled(false);
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleSound}
      disabled={pending}
      aria-label={
        enabled
          ? "Mute ambient sound"
          : "Enable ambient sound"
      }
      aria-pressed={enabled}
      className="
        pointer-events-auto
        flex
        cursor-pointer
        items-center
        gap-3
        rounded-sm
        border
        border-white/15
        bg-black/30
        px-4
        py-3
        backdrop-blur-md
        transition-colors
        hover:border-white/50
        focus-visible:outline-2
        focus-visible:outline-orange-300
        disabled:opacity-50
      "
    >
      {/* Animated audio waveform */}

      <div
        aria-hidden="true"
        className="flex h-4 items-center gap-[3px]"
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <motion.span
            key={index}
            animate={
              enabled && !reducedMotion
                ? {
                    height: [4, 14, 6, 12, 4],
                  }
                : {
                    height: enabled ? 10 : 3,
                  }
            }
            transition={{
              duration: enabled && !reducedMotion
                ? 0.9
                : 0,
              repeat:
                enabled && !reducedMotion
                  ? Infinity
                  : 0,
              delay:
                enabled && !reducedMotion
                  ? index * 0.12
                  : 0,
              ease: "easeInOut",
            }}
            className={`
              w-[2px]
              rounded-full
              ${
                enabled
                  ? "bg-orange-300"
                  : "bg-white/40"
              }
            `}
          />
        ))}
      </div>

      {/* Sound status */}

      <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/70 sm:inline">
        Sound {enabled ? "On" : "Off"}
      </span>
    </button>
  );
}