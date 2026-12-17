"use client";

import { motion, useReducedMotion } from "motion/react";
import ContactIllustration from "./contact_illustration";
import { CONTACT } from "../../../data/contact";

export default function ContactHero() {
  const reducedMotion = useReducedMotion();

  function scrollToContact() {
    document
      .getElementById("contact-channels")
      ?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
  }

  return (
    <section
      className="
        relative flex min-h-[calc(85dvh-80px)]
        items-center overflow-hidden
        bg-[#050507] px-6 py-20
        md:px-12 lg:px-20 lg:py-24
      "
    >

      {/* Silver ambient illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-1/2
          h-[700px] w-[700px]
          -translate-y-1/2 rounded-full
          bg-[#94A3B8]/[0.07]
          blur-[160px]
        "
      />

      {/* Background communication grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 opacity-[0.035]
        "
        style={{
          backgroundImage: `
            linear-gradient(#C0D4E8 1px, transparent 1px),
            linear-gradient(90deg, #C0D4E8 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at 75% 50%, black, transparent 75%)",
        }}
      />

      {/* Main hero layout */}

      <div
        className="
          relative mx-auto grid w-full
          max-w-[1400px] items-center
          gap-12 lg:grid-cols-2 lg:gap-16
        "
      >

        {/* Left-side content */}

        <div>

          {/* Section label */}

          <motion.div
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
            }}
            className="flex items-center gap-4"
          >
            <span
              aria-hidden="true"
              className="
                h-px w-10 bg-[#C0D4E8]
                shadow-[0_0_10px_#C0D4E8]
              "
            />

            <p
              className="
                text-[10px] font-medium uppercase
                tracking-[0.3em] text-[#C0D4E8]
              "
            >
              Communication
            </p>
          </motion.div>

          {/* Main title */}

          <motion.h1
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              delay: reducedMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-7 text-[clamp(3.5rem,8vw,8rem)]
              font-semibold leading-none
              tracking-[-0.06em] text-white
            "
          >
            {CONTACT.title}
            <span className="text-[#C0D4E8]">.</span>
          </motion.h1>

          {/* Subtitle */}

          <motion.h2
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.2,
            }}
            className="
              mt-7 max-w-xl text-2xl
              font-light leading-relaxed
              tracking-tight text-white/85
              md:text-3xl
            "
          >
            Great Ideas Begin

            <br />

            <span className="text-[#C0D4E8]">
              with a Conversation.
            </span>
          </motion.h2>

          {/* Introduction */}

          <motion.p
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion ? 0 : 0.3,
            }}
            className="
              mt-6 max-w-md text-sm
              leading-8 text-white/60
              md:text-base
            "
          >
            {CONTACT.introduction}
          </motion.p>

          {/* Connect button */}

          <motion.div
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.4,
            }}
            className="mt-9"
          >
            <button
              type="button"
              onClick={scrollToContact}
              className="
                group inline-flex items-center
                gap-5 rounded-lg border
                border-[#C0D4E8]/35
                bg-[#C0D4E8]/[0.06]
                px-7 py-4 text-sm
                font-medium text-[#C0D4E8]
                transition-all duration-300
                hover:border-[#C0D4E8]/70
                hover:bg-[#C0D4E8]/10
                hover:shadow-[0_0_30px_rgba(192,212,232,0.12)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#C0D4E8]
              "
            >
              Connect With Me

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  group-hover:translate-y-1
                  motion-reduce:transform-none
                "
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>

            </button>
          </motion.div>

        </div>

        {/* Right-side communication illustration */}

<motion.div
  initial={{
    opacity: 0,
    scale: reducedMotion ? 1 : 0.92,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: reducedMotion ? 0 : 1.2,
    delay: reducedMotion ? 0 : 0.3,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="
    relative flex min-h-[320px]
    min-w-0 items-center justify-center
    md:min-h-[450px]
    lg:min-h-[550px]
  "
>
  <ContactIllustration />
</motion.div>

      </div>

    </section>
  );
}