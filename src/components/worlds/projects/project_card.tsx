"use client";

import { motion, useReducedMotion } from "motion/react";

import type { Project } from "../../../data/projects";

import ProjectVisual from "./project_visual";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={
        reducedMotion ? undefined : { y: -5 }
      }
      transition={{ duration: 0.25 }}
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-white/10 bg-[#101014]
        p-5 transition-colors duration-300
        hover:border-white/25 sm:p-7
      "
    >
      {/* Top accent line */}

      <div
        aria-hidden="true"
        className="
          absolute left-0 top-0 h-px w-full
        "
        style={{
          background: `linear-gradient(
            90deg,
            transparent,
            ${project.accent}90,
            transparent
          )`,
        }}
      />

      {/* Hover illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-20 -top-20 h-64 w-64
          rounded-full opacity-0 blur-[90px]
          transition-opacity duration-500
          group-hover:opacity-100
        "
        style={{
          backgroundColor: `${project.accent}12`,
        }}
      />

      {/* Animated project illustration */}

      <ProjectVisual project={project} />

      {/* Project information */}

      <div className="relative flex flex-1 flex-col pt-7">

        {/* Categories */}

        <div className="flex flex-wrap gap-2">
          {project.categories.map((category) => (
            <span
              key={category}
              className="
                rounded-md border px-3 py-1.5
                text-[10px] font-medium
              "
              style={{
                color: project.accent,
                borderColor: `${project.accent}25`,
                backgroundColor: `${project.accent}08`,
              }}
            >
              {category}
            </span>
          ))}
        </div>

        {/* Title */}

        <h3
          className="
            mt-6 text-2xl font-semibold
            leading-tight tracking-tight
            text-white md:text-3xl
          "
        >
          {project.title}
        </h3>

        {/* Subtitle */}

        <p
          className="mt-3 text-sm font-medium leading-6"
          style={{ color: project.accent }}
        >
          {project.subtitle}
        </p>

        {/* Description */}

        <p
          className="
            mt-5 flex-1 text-sm
            leading-7 text-white/55
          "
        >
          {project.description}
        </p>

        {/* OpenCV project modules */}

        {project.id === "opencv-gesture-systems" && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">

            <div
              className="
                rounded-lg border border-white/10
                bg-white/[0.02] p-4
              "
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke={project.accent}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 9h4l5-4v14l-5-4H3z" />
                <path d="M16 9a4 4 0 0 1 0 6" />
                <path d="M19 6a8 8 0 0 1 0 12" />
              </svg>

              <p className="mt-3 text-xs font-medium text-white/80">
                Gesture-Based Volume Controller
              </p>
            </div>

            <div
              className="
                rounded-lg border border-white/10
                bg-white/[0.02] p-4
              "
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke={project.accent}
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01" />
                <path d="M6 12h.01M10 12h.01M14 12h.01M18 12h.01" />
                <path d="M7 16h10" />
              </svg>

              <p className="mt-3 text-xs font-medium text-white/80">
                Gesture-Controlled Virtual Keyboard
              </p>
            </div>

          </div>
        )}

        {/* Technology stack */}

        <div className="mt-7">

          <p
            className="
              text-[10px] uppercase
              tracking-[0.2em] text-white/35
            "
          >
            Technologies
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="
                  rounded-md border border-white/[0.08]
                  bg-white/[0.03] px-3 py-1.5
                  text-[11px] text-white/60
                "
              >
                {technology}
              </span>
            ))}
          </div>

        </div>

        {/* Card footer */}

        <div
          className="
            mt-8 flex flex-wrap items-center
            justify-between gap-4
            border-t border-white/[0.07] pt-6
          "
        >
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.externalLabel}: ${project.title} (opens in a new tab)`}
            className="
              group/link inline-flex items-center
              gap-3 rounded-lg border px-5 py-3
              text-xs font-medium
              transition-colors duration-300
              hover:bg-white/5
              focus-visible:outline-2
              focus-visible:outline-offset-4
            "
            style={{
              color: project.accent,
              borderColor: `${project.accent}35`,
            }}
          >
            {/* GitHub icon */}

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.74 10.74 0 0 1 5.62 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.24 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
            </svg>

            {project.externalLabel}

            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="
                transition-transform duration-300
                group-hover/link:translate-x-0.5
                group-hover/link:-translate-y-0.5
                motion-reduce:transform-none
              "
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>

          </a>

          <span
            className="
              text-[10px] uppercase
              tracking-widest text-white/30
            "
          >
            Repository
          </span>
        </div>

      </div>
    </motion.article>
  );
}