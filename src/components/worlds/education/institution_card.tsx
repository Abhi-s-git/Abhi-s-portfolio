"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import type { Institution } from "../../../data/education";

interface InstitutionCardProps {
  institution: Institution;
}

export default function InstitutionCard({
  institution,
}: InstitutionCardProps) {
  const reducedMotion = useReducedMotion();

  const isPursuing = institution.status === "pursuing";

  return (
    <motion.div
      whileHover={
        reducedMotion ? undefined : { y: -4 }
      }
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="
        group relative overflow-hidden rounded-2xl
        border border-[#E6C88B]/15
        bg-[#101014] p-6 md:p-9
        transition-colors duration-500
        hover:border-[#E6C88B]/40
      "
    >
      {/* Golden accent line */}

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 top-0 h-px
          bg-gradient-to-r from-transparent
          via-[#E6C88B]/70 to-transparent
        "
      />

      {/* Subtle background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          right-0 top-0 h-64 w-64
          rounded-full bg-[#E6C88B]/[0.025]
          blur-[100px]
        "
      />

      <div
        className="
          relative flex flex-col gap-6
          sm:flex-row sm:items-start md:gap-8
        "
      >
        {/* Institution logo */}

        <div
          className="
            relative h-24 w-24 shrink-0
            overflow-hidden rounded-xl
            border border-white/10 bg-white
            md:h-32 md:w-32
          "
        >
          <Image
            src={institution.logo}
            alt={`${institution.shortName} institution logo`}
            fill
            sizes="(max-width: 768px) 96px, 128px"
            className="object-contain p-3"
          />
        </div>

        {/* Academic information */}

        <div className="min-w-0 flex-1">

          {/* Institution name and status */}

          <div className="flex flex-wrap items-start justify-between gap-4">

            <h3
              className="
                text-2xl font-semibold
                leading-tight tracking-tight
                text-white md:text-3xl
              "
            >
              {institution.name}
            </h3>

            <div
              className={`
                inline-flex shrink-0 items-center
                gap-2 rounded-full border
                px-3 py-2 text-[10px] font-medium
                ${
                  isPursuing
                    ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-400"
                    : "border-[#E6C88B]/20 bg-[#E6C88B]/5 text-[#E6C88B]"
                }
              `}
            >
              <span
                className={`
                  h-1.5 w-1.5 rounded-full
                  ${
                    isPursuing
                      ? "bg-emerald-400"
                      : "bg-[#E6C88B]"
                  }
                `}
              />

              {isPursuing
                ? "Currently Pursuing"
                : "Completed"}
            </div>

          </div>

          {/* Location */}

          <div className="mt-3 flex items-center gap-2 text-xs text-white/45">

            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>

            {institution.location}

          </div>

          {/* Divider */}

          <div className="my-6 h-px bg-white/[0.07]" />

          {/* Qualification */}

          <p
            className="
              text-xs uppercase
              tracking-[0.2em] text-white/40
            "
          >
            {institution.qualification}
          </p>

          {/* Specialization */}

          <h4
            className="
              mt-3 text-xl font-medium
              leading-relaxed text-[#E6C88B]
              md:text-2xl
            "
          >
            {institution.specialization}
          </h4>

          {/* Academic duration */}

          <div className="mt-4 flex items-center gap-2 text-xs text-white/45">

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

            <span>
              {institution.startYear} — {institution.endYear}
            </span>

          </div>

          {/* Academic description */}

          <p
            className="
              mt-5 max-w-2xl text-sm
              leading-7 text-white/55
            "
          >
            {institution.description}
          </p>

          {/* Focus areas */}

          <div className="mt-6 flex flex-wrap gap-2">

            {institution.focusAreas.map((area) => (
              <span
                key={area}
                className="
                  rounded-md
                  border border-[#E6C88B]/15
                  bg-[#E6C88B]/[0.035]
                  px-3 py-2 text-[11px]
                  text-[#E6C88B]/80
                  transition-colors
                  hover:border-[#E6C88B]/40
                  hover:bg-[#E6C88B]/10
                "
              >
                {area}
              </span>
            ))}

          </div>

        </div>
      </div>
    </motion.div>
  );
}