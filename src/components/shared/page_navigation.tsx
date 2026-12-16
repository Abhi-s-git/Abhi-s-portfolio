"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { PLANETS } from "../../data/planets";
import type { PlanetId } from "../../types/planet";

interface PageNavigationProps {
  currentPlanet: PlanetId;
}

export default function PageNavigation({
  currentPlanet,
}: PageNavigationProps) {
  const [open, setOpen] = useState(false);

  const reducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="interior-navigation"
        className="
          flex items-center gap-3
          border border-white/15
          bg-white/[0.03]
          px-4 py-3
          text-[10px] uppercase
          tracking-[0.2em]
          text-white/80
          transition-colors
          hover:border-white/40
        "
      >
        <span className="hidden sm:inline">
          Navigation
        </span>

        <div className="flex w-4 flex-col gap-[5px]">
          <span className="h-px w-full bg-white" />
          <span className="h-px w-full bg-white" />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="interior-navigation"
            aria-label="Portfolio navigation"
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: reducedMotion ? 0 : -10,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            className="
              absolute right-0 top-full z-50 mt-3
              w-64 border border-white/10
              bg-[#09090d]/95 p-3
              shadow-2xl backdrop-blur-xl
            "
          >
            <p className="px-3 pb-3 pt-2 text-[9px] uppercase tracking-[0.3em] text-white/40">
              Explore the universe
            </p>

            {PLANETS.map((planet, index) => {
              const active =
                currentPlanet === planet.id;

              return (
                <Link
                  key={planet.id}
                  href={planet.route}
                  onClick={() => setOpen(false)}
                  aria-current={
                    active ? "page" : undefined
                  }
                  className={`
                    flex items-center gap-3
                    px-3 py-3
                    transition-colors
                    ${
                      active
                        ? "bg-white/[0.08] text-white"
                        : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                    }
                  `}
                >
                  <span className="text-[10px] text-white/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        planet.atmosphereColor,
                      boxShadow:
                        `0 0 10px ${planet.atmosphereColor}`,
                    }}
                  />

                  <span className="text-sm">
                    {planet.name}
                  </span>

                  {active && (
                    <span className="ml-auto text-[9px] uppercase tracking-widest text-white/40">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}