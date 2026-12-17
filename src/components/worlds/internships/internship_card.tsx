"use client";

import type { CSSProperties } from "react";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import type { Internship } from "../../../data/internships";

interface InternshipCardProps {
  internship: Internship;
}

export default function InternshipCard({
  internship,
}: InternshipCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={
        reducedMotion ? undefined : { y: -6 }
      }
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      style={
        {
          "--internship-accent": internship.accent,
        } as CSSProperties
      }
      className="group relative h-full"
    >
      <Link
        href={`/internships/${internship.slug}`}
        className="
          relative flex h-full flex-col
          overflow-hidden rounded-2xl
          border border-white/10
          bg-[#101014] p-6
          transition-all duration-500
          hover:border-[var(--internship-accent)]/50
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[var(--internship-accent)]
          sm:p-8
        "
      >
        {/* Ambient hover glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-24 -top-24
            h-64 w-64 rounded-full
            opacity-0 blur-[100px]
            transition-opacity duration-500
            group-hover:opacity-20
          "
          style={{
            backgroundColor: internship.accent,
          }}
        />

        {/* Top accent line */}

        <div
          aria-hidden="true"
          className="
            absolute left-8 right-8 top-0
            h-px opacity-40
            transition-opacity duration-500
            group-hover:opacity-100
          "
          style={{
            background: `linear-gradient(
              90deg,
              transparent,
              ${internship.accent},
              transparent
            )`,
          }}
        />

        {/* Company header */}

        <div className="relative flex items-start justify-between gap-4">

          {/* Company logo */}

          <div
            className="
              relative flex h-24 w-24
              shrink-0 items-center
              justify-center overflow-hidden
              rounded-xl bg-white p-3
              sm:h-28 sm:w-28
            "
          >
            <Image
              src={internship.logo}
              alt={`${internship.company} logo`}
              width={112}
              height={112}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Status badge */}

          <div
            className="
              inline-flex items-center gap-2
              rounded-full border
              border-emerald-400/15
              bg-emerald-400/[0.06]
              px-3 py-1.5
            "
          >
            <span
              className="
                h-1.5 w-1.5 rounded-full
                bg-emerald-400
              "
            />

            <span
              className="
                text-[9px] uppercase
                tracking-wider text-emerald-400
              "
            >
              {internship.status === "completed"
                ? "Completed"
                : "Ongoing"}
            </span>
          </div>

        </div>

        {/* Role and company information */}

        <div className="relative mt-7">

          <p
            className="
              text-[10px] uppercase
              tracking-[0.2em]
            "
            style={{ color: internship.accent }}
          >
            {internship.domain}
          </p>

          <h3
            className="
              mt-3 text-3xl font-semibold
              tracking-tight text-white
            "
          >
            {internship.role}
          </h3>

          <p className="mt-2 text-lg text-white/65">
            {internship.company}
          </p>

        </div>

        {/* Internship metadata */}

        <div
          className="
            relative mt-6 flex flex-wrap
            gap-x-5 gap-y-3
            border-y border-white/[0.07]
            py-5 text-xs text-white/50
          "
        >
          {/* Duration */}

          <div className="flex items-center gap-2">

            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="2"
              />

              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>

            <span>{internship.duration}</span>

          </div>

          {/* Location */}

          <div className="flex items-center gap-2">

            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                d="
                  M20 10c0 5-8 11-8 11
                  S4 15 4 10a8 8 0 1 1 16 0Z
                "
              />

              <circle cx="12" cy="10" r="2.5" />
            </svg>

            <span>
              {internship.location.split(",")[0]}
            </span>

          </div>

          {/* Work mode */}

          <div className="flex items-center gap-2">

            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="7"
                width="18"
                height="14"
                rx="2"
              />

              <path d="M8 7V4h8v3M3 13h18" />
            </svg>

            <span>{internship.workMode}</span>

          </div>

        </div>

        {/* Description */}

        <p
          className="
            relative mt-6 text-sm
            leading-7 text-white/55
          "
        >
          {internship.summary}
        </p>

        {/* Technical highlights */}

        <div
          className="
            relative mb-8 mt-6
            flex flex-wrap gap-2
          "
        >
          {internship.highlights.map((highlight) => (
            <span
              key={highlight}
              className="
                rounded-md border
                border-white/[0.08]
                bg-white/[0.025]
                px-3 py-2
                text-[11px] text-white/60
                transition-colors duration-300
                group-hover:border-[var(--internship-accent)]/20
              "
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* Card footer */}

        <div
          className="
            relative mt-auto flex items-center
            justify-between
            border-t border-white/[0.07]
            pt-6
          "
        >
          <span
            className="text-sm font-medium"
            style={{ color: internship.accent }}
          >
            View Internship Details
          </span>

          <div
            className="
              flex h-10 w-10 items-center
              justify-center rounded-full
              border border-white/10
              transition-all duration-300
              group-hover:border-[var(--internship-accent)]
              group-hover:bg-[var(--internship-accent)]/10
            "
            style={{ color: internship.accent }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="
                transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transform-none
              "
            >
              <path d="M6 18 18 6M7 6h11v11" />
            </svg>
          </div>

        </div>

      </Link>
    </motion.article>
  );
}