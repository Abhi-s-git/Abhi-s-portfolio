"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  PROJECTS,
  type ProjectCategory,
} from "../../../data/projects";

export type FilterCategory =
  | ProjectCategory
  | "All Projects";

interface ProjectFiltersProps {
  activeCategory: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
  visibleCount: number;
}

export default function ProjectFilters({
  activeCategory,
  onCategoryChange,
  visibleCount,
}: ProjectFiltersProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full">

      {/* Category buttons */}

      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-3"
      >
        {PROJECTS.categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
              className={`
                relative isolate overflow-hidden
                rounded-lg border px-5 py-3
                text-xs font-medium
                transition-colors duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#FF8A50]
                sm:text-sm
                ${
                  isActive
                    ? "border-[#FF541F]/50 text-[#FF9A55]"
                    : "border-white/10 bg-[#101014] text-white/50 hover:border-white/25 hover:text-white"
                }
              `}
            >
              {/* Animated active background */}

              {isActive && (
                <motion.span
                  layoutId={
                    reducedMotion
                      ? undefined
                      : "active-project-filter"
                  }
                  className="
                    absolute inset-0 -z-10
                    rounded-lg bg-[#FF541F]/[0.12]
                  "
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 35,
                  }}
                />
              )}

              <span className="relative flex items-center gap-2">

                {/* Active indicator */}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="
                      h-1.5 w-1.5 rounded-full
                      bg-[#FF541F]
                      shadow-[0_0_10px_rgba(255,84,31,0.7)]
                    "
                  />
                )}

                {category}

              </span>
            </button>
          );
        })}
      </div>

      {/* Filter information */}

      <div
        className="
          mt-7 flex flex-wrap items-center
          justify-between gap-4
          border-b border-white/[0.07]
          pb-5
        "
      >
        <p
          aria-live="polite"
          className="text-xs text-white/40"
        >
          Showing{" "}

          <span className="font-medium text-[#FF8A50]">
            {visibleCount}
          </span>

          {" "}
          {visibleCount === 1 ? "project" : "projects"}
        </p>

        {activeCategory !== "All Projects" && (
          <button
            type="button"
            onClick={() =>
              onCategoryChange("All Projects")
            }
            className="
              inline-flex items-center gap-2
              text-xs text-white/40
              transition-colors
              hover:text-[#FF8A50]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#FF8A50]
            "
          >
            Clear Filter

            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        )}
      </div>

    </div>
  );
}