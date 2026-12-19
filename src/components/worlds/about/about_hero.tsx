"use client";

import Image from "next/image";
import Link from "next/link";

import { PROFILE } from "../../../data/profile";
import SectionReveal from "../../shared/section_reveal";

export default function AboutHero() {
  return (
    <section
      className="
        relative min-h-[calc(100dvh-80px)]
        overflow-hidden
        px-6 py-20
        md:px-12 lg:px-20
      "
    >
      {/* Background illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
        "
        style={{
          background: `
            radial-gradient(
              ellipse at 80% 45%,
              rgba(232,154,86,0.09),
              transparent 50%
            )
          `,
        }}
      />

      {/* Background grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(white 1px, transparent 1px),
            linear-gradient(90deg, white 1px, transparent 1px)
          `,
          backgroundSize: "65px 65px",
        }}
      />

      <div
        className="
          relative mx-auto grid
          min-h-[65vh] max-w-[1400px]
          items-center gap-16
          lg:grid-cols-[1.2fr_0.8fr]
        "
      >
        {/* Left side — Personal introduction */}

        <div>
          <SectionReveal delay={0.1}>
            <div className="mb-10 flex items-center gap-4">
              <span className="h-px w-10 bg-[#E89A56]" />

              <span className="text-[11px] uppercase tracking-[0.35em] text-[#E89A56]">
                01 / Get to know me
              </span>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <p className="mb-3 text-xl font-light text-white/50 md:text-3xl">
              Hello, I&apos;m
            </p>
          </SectionReveal>

          <SectionReveal delay={0.3}>
            <h1
              className="
                text-[clamp(4rem,9vw,9rem)]
                font-semibold uppercase
                leading-[0.95]
                tracking-[-0.06em]
                text-white
              "
            >
              {PROFILE.name}
              <span className="text-[#E89A56]">.</span>
            </h1>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <h2
              className="
                mt-8 text-lg font-medium
                leading-relaxed text-[#E89A56]
                md:text-2xl
              "
            >
              {PROFILE.title}
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.5}>
            <p
              className="
                mt-6 max-w-xl
                text-base leading-8
                text-white/55
                md:text-lg
              "
            >
              {PROFILE.introduction}
            </p>
          </SectionReveal>

          {/* Action buttons */}

          <SectionReveal delay={0.6}>
            <div className="mt-10 flex flex-wrap gap-4">

              {/* Public resume link */}

              <a
                href="/documents/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group flex items-center gap-5
                  border border-[#E89A56]
                  bg-[#E89A56]
                  px-7 py-4
                  text-xs font-medium uppercase
                  tracking-[0.15em]
                  text-black
                  transition-all duration-300
                  hover:bg-transparent
                  hover:text-[#E89A56]
                "
              >
                View Resume

                <span className="text-lg transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <Link
                href="/projects"
                className="
                  group flex items-center gap-5
                  border border-white/15
                  px-7 py-4
                  text-xs font-medium uppercase
                  tracking-[0.15em]
                  text-white/80
                  transition-all duration-300
                  hover:border-white/50
                  hover:bg-white/5
                "
              >
                View Projects

                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

            </div>
          </SectionReveal>

          {/* Location */}

          <SectionReveal delay={0.7}>
            <div className="mt-10 flex items-center gap-3">

              <span
                className="
                  h-2 w-2 rounded-full
                  bg-[#E89A56]
                  shadow-[0_0_12px_#E89A56]
                "
              />

              <span className="text-xs tracking-wider text-white/40">
                {PROFILE.location}
              </span>

            </div>
          </SectionReveal>

        </div>

        {/* Right side — Professional photograph */}

        <SectionReveal
          direction="left"
          delay={0.3}
          duration={1}
        >
          <div className="relative mx-auto w-full max-w-[420px]">

            {/* Outer glow */}

            <div
              aria-hidden="true"
              className="
                absolute -inset-6
                bg-[#E89A56]/10
                blur-[80px]
              "
            />

            {/* Photograph frame */}

            <div
              className="
                group relative
                aspect-[4/5]
                overflow-hidden
                border border-white/15
                bg-[#101014]
              "
            >
              <Image
                src={PROFILE.assets.photograph}
                alt={`Portrait of ${PROFILE.name}`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="
                  object-cover
                  object-center
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              {/* Bottom gradient */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/70
                  via-transparent
                  to-transparent
                "
              />

              {/* Photograph caption */}

              <div className="absolute bottom-0 left-0 right-0 p-6">

                <p className="text-xl font-medium tracking-wide text-white">
                  {PROFILE.name}
                </p>

                <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-[#E89A56]">
                  {PROFILE.tagline}
                </p>

              </div>
            </div>

            {/* Decorative frame corners */}

            <div className="absolute -left-2 -top-2 h-10 w-10 border-l-2 border-t-2 border-[#E89A56]" />

            <div className="absolute -right-2 -bottom-2 h-10 w-10 border-b-2 border-r-2 border-[#E89A56]" />

            {/* Portrait identifier */}

            <div className="mt-6 flex items-center justify-between">

              <span className="font-mono text-[10px] tracking-widest text-white/30">
                PROFILE / 001
              </span>

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#E89A56]">
                The Abhi Universe
              </span>

            </div>

          </div>
        </SectionReveal>

      </div>
    </section>
  );
}