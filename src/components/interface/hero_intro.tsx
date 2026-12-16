"use client";

import { motion, useReducedMotion } from "motion/react";

import { useNavigationStore } from "../../stores/navigation_store";

import ExploreButton from "./explore_button";

export default function HeroIntro() {
  const reducedMotion = useReducedMotion();

  const status = useNavigationStore(
    (state) => state.status
  );

  const isTravelling =
    status === "travelling" ||
    status === "arriving";

  const reveal = (delay: number) => ({
    initial: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 20,
    },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.8,
      delay: reducedMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <motion.section
      initial={false}
      animate={{
        opacity: isTravelling ? 0 : 1,
        x: isTravelling && !reducedMotion ? -40 : 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        ease: "easeInOut",
      }}
      aria-hidden={isTravelling}
      inert={isTravelling}
      className="max-w-xl select-none"
    >
      {/* Welcome message */}

      <motion.div
        {...reveal(0.6)}
        className="mb-7 flex items-center gap-3"
      >
        <motion.span
          initial={{
            scaleX: reducedMotion ? 1 : 0,
          }}
          animate={{
            scaleX: 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            delay: reducedMotion ? 0 : 0.6,
          }}
          className="h-px w-8 origin-left bg-orange-400/80"
        />

        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-orange-300 sm:text-xs">
          Welcome to my universe
        </p>
      </motion.div>

      {/* Greeting */}

      <motion.p
        {...reveal(0.9)}
        className="mb-3 text-2xl font-light tracking-wide text-white/70 md:text-4xl"
      >
        Hi, I&apos;m
      </motion.p>

      {/* Animated name */}

      <h1 className="text-[clamp(3rem,6vw,7rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">

        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={{
              y: reducedMotion ? 0 : "110%",
              opacity: reducedMotion ? 1 : 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1,
              delay: reducedMotion ? 0 : 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block"
          >
            ABHI
          </motion.span>
        </span>

      </h1>

      {/* Professional introduction */}

      <motion.div
        {...reveal(1.9)}
        className="mt-8 space-y-2"
      >
        <p className="text-base font-light leading-relaxed text-white/85 md:text-xl">
          An AI developer, engineer
          <br />
          and lifelong learner.
        </p>

        <p className="mt-4 text-sm leading-relaxed tracking-wide text-white/50 md:text-base">
          Explore my journey through the stars.
        </p>
      </motion.div>

      {/* Start Exploring */}

      <motion.div {...reveal(2.3)}>
        <ExploreButton />
      </motion.div>

      {/* Universe status */}

      <motion.div
        {...reveal(2.6)}
        className="mt-6 flex items-center gap-2"
      >
        <motion.span
          animate={
            reducedMotion || isTravelling
              ? {
                  opacity: 1,
                  scale: 1,
                }
              : {
                  opacity: [1, 0.4, 1],
                  scale: [1, 0.85, 1],
                }
          }
          transition={{
            duration:
              reducedMotion || isTravelling ? 0 : 2,

            repeat:
              reducedMotion || isTravelling
                ? 0
                : Infinity,

            ease: "easeInOut",
          }}
          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
        />

        <span className="text-[9px] uppercase tracking-[0.25em] text-white/35">
          Universe online
        </span>
      </motion.div>

    </motion.section>
  );
}