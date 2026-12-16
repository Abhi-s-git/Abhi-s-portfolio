"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  useNavigationStore,
} from "../../stores/navigation_store";

export default function ExploreButton() {
  const reducedMotion = useReducedMotion();

  const startExploration =
    useNavigationStore(
      (state) => state.startExploration
    );

  const status = useNavigationStore(
    (state) => state.status
  );

  const resetNavigation =
    useNavigationStore(
      (state) => state.resetNavigation
    );

  const isSelected = status === "selected";

  const isTravelling =
    status === "travelling" ||
    status === "arriving";

  return (
    <motion.button
      type="button"

      disabled={isTravelling}

      onClick={
        isSelected
          ? resetNavigation
          : startExploration
      }

      whileHover={
        reducedMotion || isTravelling
          ? undefined
          : { scale: 1.035 }
      }

      whileTap={
        reducedMotion || isTravelling
          ? undefined
          : { scale: 0.97 }
      }

      transition={{
        duration: 0.25,
      }}

      className="
        group
        pointer-events-auto
        relative
        mt-10
        flex
        cursor-pointer
        items-center
        gap-10
        overflow-hidden
        rounded-sm
        border
        border-orange-300/40
        bg-orange-400/5
        px-7
        py-4
        text-white
        backdrop-blur-sm
        transition-all
        duration-300
        hover:border-orange-300/80
        hover:bg-orange-400/10
        hover:shadow-[0_0_30px_rgba(255,150,50,0.2)]
        focus-visible:outline-2
        focus-visible:outline-orange-300
        focus-visible:outline-offset-4
        disabled:cursor-wait
        disabled:opacity-60
      "
    >
      {/* Animated background glow */}

      <span
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-orange-400/0
          via-orange-400/10
          to-orange-400/0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Button text */}

      <span
        className="
          relative
          z-10
          text-xs
          font-medium
          uppercase
          tracking-[0.22em]
        "
      >
        {isTravelling
          ? "Travelling"
          : isSelected
            ? "Cancel Selection"
            : "Start Exploring"}
      </span>

      {/* Animated arrow */}

      <span
        aria-hidden="true"
        className="
          relative
          z-10
          text-xl
          text-orange-200
          transition-transform
          duration-300
          group-hover:translate-x-1
          motion-reduce:transform-none
        "
      >
        {isSelected ? "×" : "→"}
      </span>

      {/* Decorative corner accents */}

      <span
        aria-hidden="true"
        className="
          absolute
          left-0
          top-0
          h-2
          w-2
          border-l
          border-t
          border-orange-200
        "
      />

      <span
        aria-hidden="true"
        className="
          absolute
          bottom-0
          right-0
          h-2
          w-2
          border-b
          border-r
          border-orange-200
        "
      />

    </motion.button>
  );
}