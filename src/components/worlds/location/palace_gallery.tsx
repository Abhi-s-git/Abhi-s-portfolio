"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import { LOCATION } from "../../../data/location";
import SectionReveal from "../../shared/section_reveal";

interface PalacePanelProps {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  reverse?: boolean;
}

function PalacePanel({
  image,
  title,
  subtitle,
  description,
  reverse = false,
}: PalacePanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-8%", "8%"]
  );

  return (
    <article
      ref={panelRef}
      className="
        grid items-center gap-8
        lg:grid-cols-2 lg:gap-16
      "
    >
      {/* Cinematic image */}

      <SectionReveal
        direction={reverse ? "left" : "right"}
        className={reverse ? "lg:order-2" : ""}
      >
        <div
          className="
            group relative aspect-[16/10]
            overflow-hidden rounded-sm
            border border-[#D4AF37]/20
            bg-[#10100E]
          "
        >
          <motion.div
            style={{
              y: reducedMotion ? 0 : imageY,
            }}
            className="absolute -inset-[10%]"
          >
            <Image
              src={image}
              alt={`AI-generated artistic depiction of ${title}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="
                object-cover object-center
                transition-transform duration-1000
                group-hover:scale-105
                motion-reduce:transform-none
              "
            />
          </motion.div>

          {/* Image shading */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              bg-gradient-to-t
              from-black/50 via-transparent to-transparent
            "
          />

          {/* Royal corner decorations */}

          <div
            aria-hidden="true"
            className="
              absolute left-4 top-4 h-8 w-8
              border-l border-t border-[#D4AF37]/80
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute bottom-4 right-4 h-8 w-8
              border-b border-r border-[#D4AF37]/80
            "
          />

          <span
            className="
              absolute bottom-5 left-5
              text-[10px] uppercase tracking-[0.2em]
              text-[#F5E6C8]/80
            "
          >
            Mysuru · Karnataka
          </span>
        </div>
      </SectionReveal>

      {/* Architectural description */}

      <SectionReveal
        direction={reverse ? "right" : "left"}
        delay={0.15}
        className={reverse ? "lg:order-1" : ""}
      >
        <div className="py-4 lg:px-5">

          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF37]" />

            <span
              className="
                text-[10px] uppercase
                tracking-[0.3em] text-[#D4AF37]
              "
            >
              {subtitle}
            </span>
          </div>

          <h3
            className="
              font-serif text-4xl leading-tight
              text-[#F5E6C8] md:text-5xl lg:text-6xl
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-6 max-w-lg text-base
              leading-8 text-white/55
            "
          >
            {description}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-12 bg-[#D4AF37]/40" />

            <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
          </div>

        </div>
      </SectionReveal>
    </article>
  );
}

export default function PalaceGallery() {
  return (
    <section
      id="explore-mysore"
      aria-labelledby="palace-gallery-heading"
      className="
        relative overflow-hidden bg-[#050505]
        px-6 py-24 md:px-12 lg:px-20 lg:py-32
      "
    >
      {/* Ambient background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-0 top-1/3 h-[500px] w-[500px]
          rounded-full bg-[#D4AF37]/[0.035]
          blur-[150px]
        "
      />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section heading */}

        <SectionReveal>
          <div className="mb-20 text-center">

            <div className="mb-6 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#D4AF37]/50" />

              <span
                className="
                  text-[10px] uppercase
                  tracking-[0.4em] text-[#D4AF37]
                "
              >
                Royal Heritage
              </span>

              <span className="h-px w-12 bg-[#D4AF37]/50" />
            </div>

            <h2
              id="palace-gallery-heading"
              className="
                font-serif text-5xl
                text-[#F5E6C8] md:text-7xl
              "
            >
              The Palace.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/45">
              An enduring symbol of Mysore&apos;s royal identity,
              architectural beauty and cultural heritage.
            </p>

          </div>
        </SectionReveal>

        {/* Palace showcases */}

        <div className="space-y-24 lg:space-y-36">

          <PalacePanel
            image={LOCATION.images.palace.secondary}
            title="Timeless Grandeur"
            subtitle="Royal Architecture"
            description="Magnificent domes, intricate arches and majestic corridors reflect the architectural legacy that defines the Royal City."
          />

          <PalacePanel
            image={LOCATION.images.palace.tertiary}
            title="A Royal Legacy"
            subtitle="The Spirit of Mysore"
            description="Beyond its architecture, the palace represents the traditions, cultural identity and enduring pride of Mysore."
            reverse
          />

        </div>

        <p className="mt-12 text-center text-xs text-white/40">
          AI-generated artistic representations of Mysore.
        </p>

      </div>
    </section>
  );
}