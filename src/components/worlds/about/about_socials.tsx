"use client";

import { motion, useReducedMotion } from "motion/react";

import { PROFILE } from "../../../data/profile";
import SectionReveal from "../../shared/section_reveal";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-9 w-9"
      aria-hidden="true"
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-9 w-9"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9.5h3ZM6.5 8.2a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46V19h-3V9.5h2.88v1.3h.04a3.15 3.15 0 0 1 2.83-1.55c3.03 0 3.59 2 3.59 4.59Z" />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="
        transition-transform duration-300
        group-hover:-translate-y-1
        group-hover:translate-x-1
        motion-reduce:transform-none
      "
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

const SOCIALS = [
  {
    ...PROFILE.socials.github,
    id: "github",
    category: "CODE & INNOVATION",
    icon: GitHubIcon,
    action: "Explore GitHub",
    glow: "rgba(255, 255, 255, 0.07)",
    border: "hover:border-white/30",
  },
  {
    ...PROFILE.socials.linkedin,
    id: "linkedin",
    category: "PROFESSIONAL NETWORK",
    icon: LinkedInIcon,
    action: "Connect on LinkedIn",
    glow: "rgba(10, 102, 194, 0.15)",
    border: "hover:border-[#0A66C2]/60",
  },
];

export default function AboutSocials() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="socials-heading"
      className="relative px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section divider */}

        <div className="mb-16 h-px bg-gradient-to-r from-[#E89A56]/40 via-white/10 to-transparent" />

        {/* Section heading */}

        <SectionReveal>
          <div className="mb-12">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#E89A56]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#E89A56]">
                02 / Digital Presence
              </span>
            </div>

            <h2
              id="socials-heading"
              className="text-4xl font-semibold tracking-tight md:text-5xl"
            >
              Connect with{" "}
              <span className="text-[#E89A56]">me.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/45 md:text-base">
              Explore what I build, discover my work, and
              connect with me professionally.
            </p>

          </div>
        </SectionReveal>

        {/* Social cards */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {SOCIALS.map((social, index) => {
            const Icon = social.icon;

            return (
              <SectionReveal
                key={social.id}
                delay={index * 0.15}
                className="h-full"
              >
                <motion.a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${social.name} profile (opens in a new tab)`}
                  whileHover={
                    reducedMotion ? undefined : { y: -6 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.985 }
                  }
                  transition={{
                    duration: reducedMotion ? 0 : 0.25,
                  }}
                  className={`
                    group relative flex h-full min-h-[280px]
                    flex-col overflow-hidden rounded-3xl
                    border border-white/10 bg-white/[0.025]
                    p-7 backdrop-blur-xl
                    transition-colors duration-300 md:p-9
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#E89A56]
                    ${social.border}
                  `}
                >

                  {/* Brand-specific background glow */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute inset-0
                      opacity-60 transition-opacity duration-500
                      group-hover:opacity-100
                    "
                    style={{
                      background: `radial-gradient(
                        circle at 85% 15%,
                        ${social.glow},
                        transparent 65%
                      )`,
                    }}
                  />

                  {/* Card header */}

                  <div className="relative flex items-start justify-between">

                    <div
                      className="
                        flex h-16 w-16 items-center
                        justify-center rounded-2xl
                        border border-white/10 bg-white/5
                      "
                      style={{ color: social.color }}
                    >
                      <Icon />
                    </div>

                    <div className="text-white/35 group-hover:text-white">
                      <ExternalArrow />
                    </div>

                  </div>

                  {/* Profile details */}

                  <div className="relative mb-8 mt-7">

                    <p
                      className="mb-3 text-[9px] font-medium tracking-[0.25em]"
                      style={{ color: social.color }}
                    >
                      {social.category}
                    </p>

                    <h3 className="text-2xl font-semibold tracking-tight">
                      {social.name}
                    </h3>

                    <p className="mt-2 text-sm text-white/50">
                      {social.id === "github"
                        ? `@${social.username}`
                        : social.username}
                    </p>

                    <p className="mt-4 text-sm leading-6 text-white/40">
                      {social.description}
                    </p>

                  </div>

                  {/* Card footer */}

                  <div
                    className="
                      relative mt-auto flex items-center
                      justify-between border-t
                      border-white/[0.08] pt-5
                    "
                  >
                    <span className="text-xs font-medium text-white/65 group-hover:text-white">
                      {social.action}
                    </span>

                    <span className="flex items-center gap-2">

                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                      <span className="text-[10px] uppercase tracking-widest text-white/35">
                        Profile
                      </span>

                    </span>
                  </div>

                </motion.a>
              </SectionReveal>
            );
          })}

        </div>

        {/* Section footer */}

        <SectionReveal delay={0.2}>
          <p className="mt-8 text-center text-xs tracking-wide text-white/30">
            Open to collaboration, innovation, and meaningful
            professional connections.
          </p>
        </SectionReveal>

      </div>
    </section>
  );
}