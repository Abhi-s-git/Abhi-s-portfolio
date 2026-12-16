"use client";

import { useEffect, useRef, useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { PLANETS } from "../../data/planets";

import { useNavigationStore } from "../../stores/navigation_store";

export default function UniverseMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const reducedMotion = useReducedMotion();

  const menuRef = useRef<HTMLDivElement>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const selectPlanet = useNavigationStore(
    (state) => state.selectPlanet
  );

  const selectedPlanet = useNavigationStore(
    (state) => state.selectedPlanet
  );

  const status = useNavigationStore(
    (state) => state.status
  );



  const isTravelling =
    status === "travelling" ||
    status === "arriving";

  // Close menu when clicking outside
  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      className="pointer-events-auto relative"
    >
      {/* Menu toggle */}

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="universe-directory"
        disabled={isTravelling}
        onClick={() => setIsOpen(!isOpen)}
        className="
          group
          flex
          cursor-pointer
          items-center
          gap-4
          rounded-sm
          border
          border-white/15
          bg-black/30
          px-5
          py-3
          backdrop-blur-md
          transition-colors
          hover:border-white/50
          focus-visible:outline-2
          focus-visible:outline-orange-300
          disabled:opacity-40
        "
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/80">
          {isOpen ? "Close" : "Menu"}
        </span>

        {/* Animated hamburger icon */}

        <div className="relative h-4 w-5">
          <motion.span
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 5 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            className="absolute left-0 top-0.5 h-px w-5 bg-white"
          />

          <motion.span
            animate={{
              opacity: isOpen ? 0 : 1,
            }}
            className="absolute left-0 top-[7px] h-px w-5 bg-white"
          />

          <motion.span
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -5 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            className="absolute left-0 top-3 h-px w-5 bg-white"
          />
        </div>
      </button>

      {/* Navigation panel */}

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="universe-directory"
            aria-label="Planetary destinations"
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
              y: reducedMotion ? 0 : -8,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
            className="
              absolute
              right-0
              top-full
              z-50
              mt-4
              max-h-[75dvh]
              w-[min(320px,calc(100vw-48px))]
              overflow-y-auto
              rounded-sm
              border
              border-white/15
              bg-[#05070d]/95
              p-5
              shadow-2xl
              backdrop-blur-xl
            "
          >
            {/* Panel heading */}

            <div className="mb-5 border-b border-white/10 pb-4">
              <p className="text-[9px] uppercase tracking-[0.3em] text-orange-300">
                Navigation system
              </p>

              <h2 className="mt-2 text-sm font-medium uppercase tracking-[0.15em] text-white">
                Universe Directory
              </h2>

              <p className="mt-2 text-xs text-white/40">
                Select your destination.
              </p>
            </div>

            {/* Planet destinations */}

            <div className="space-y-1">
              {PLANETS.map((planet, index) => {
                const active =
                  selectedPlanet === planet.id;

                return (
                  <motion.button
                    key={planet.id}
                    type="button"
                    disabled={isTravelling}
                    aria-pressed={active}
                    initial={{
                      opacity: 0,
                      x: reducedMotion ? 0 : 10,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.25,
                      delay: reducedMotion
                        ? 0
                        : index * 0.05,
                    }}
                    onClick={() => {
  selectPlanet(planet.id);

  setIsOpen(false);

  buttonRef.current?.focus();
}}
                    className={`
                      group
                      flex
                      w-full
                      cursor-pointer
                      items-center
                      gap-4
                      rounded-sm
                      border
                      px-3
                      py-3
                      text-left
                      transition-colors
                      focus-visible:outline-2
                      focus-visible:outline-orange-300
                      ${
                        active
                          ? "border-white/20 bg-white/10"
                          : "border-transparent hover:border-white/10 hover:bg-white/5"
                      }
                    `}
                  >
                    {/* Planet number */}

                    <span className="text-[10px] text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Planet indicator */}

                    <span
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{
                        backgroundColor: planet.color,
                        boxShadow: `0 0 12px ${planet.color}66`,
                      }}
                    />

                    {/* Planet name */}

                    <span className="flex-1 text-sm tracking-wide text-white/80 group-hover:text-white">
                      {planet.name}
                    </span>

                    {/* Destination arrow */}

                    <span
                      aria-hidden="true"
                      className="text-white/30 transition-colors group-hover:text-orange-300"
                    >
                      →
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Exploration mode indicator */}

            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                Free exploration available
              </span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}