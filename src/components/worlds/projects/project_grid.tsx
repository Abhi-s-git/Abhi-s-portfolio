"use client";

import { useState } from "react";
import FeaturedProject from "./featured_project";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  getProjectsByCategory,
} from "../../../data/projects";

import SectionReveal from "../../shared/section_reveal";

import ProjectFilters, {
  type FilterCategory,
} from "./project_filters";

export default function ProjectGrid() {
  const reducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>("All Projects");

  const filteredProjects =
    getProjectsByCategory(activeCategory);

  return (
    <section
      id="project-showcase"
      className="
        relative scroll-mt-20
        border-t border-white/[0.07]
        bg-[#050507]
        px-6 py-24
        md:px-12 lg:px-20 lg:py-32
      "
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section introduction */}

        <SectionReveal>

          <p
            className="
              text-[10px] uppercase
              tracking-[0.3em] text-[#FF8A50]
            "
          >
            Engineering Portfolio
          </p>

          <h2
            className="
              mt-5 text-4xl font-semibold
              tracking-tight text-white
              md:text-5xl
            "
          >
            Selected Projects
            <span className="text-[#FF541F]">.</span>
          </h2>

          <p
            className="
              mt-5 max-w-2xl text-sm
              leading-7 text-white/50
              md:text-base
            "
          >
            A collection of engineering projects exploring
            artificial intelligence, intelligent automation,
            software development and computer vision.
          </p>

        </SectionReveal>

        {/* Category filtering */}

        <div className="mt-10">

          <ProjectFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            visibleCount={filteredProjects.length}
          />

        </div>

        {/* Animated project grid */}

       <div
  className="
    relative mt-10 grid grid-cols-1
    gap-6 md:grid-cols-2
  "
>
          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project) =>
  project.featured ? (
    <motion.div
      key={project.id}
      layout={!reducedMotion}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.35,
      }}
      className="md:col-span-2"
    >
      <FeaturedProject project={project} />
    </motion.div>
  ) : (
              <motion.article
                key={project.id}
                layout={!reducedMotion}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: reducedMotion ? 1 : 0.96,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.3,
                  layout: {
                    duration: reducedMotion ? 0 : 0.35,
                  },
                }}
                className="
                  relative flex h-full flex-col
                  overflow-hidden rounded-2xl
                  border border-white/10
                  bg-[#101014] p-7 md:p-9
                "
              >
                {/* Project accent */}

                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-px w-full"
                  style={{
                    background: `linear-gradient(
                      90deg,
                      transparent,
                      ${project.accent}80,
                      transparent
                    )`,
                  }}
                />

                {/* Categories */}

                <div className="flex flex-wrap gap-2">

                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="
                        rounded-md border
                        px-3 py-1.5 text-[10px]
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

                {/* Project title */}

                <h3
                  className="
                    mt-7 text-2xl font-semibold
                    tracking-tight text-white
                  "
                >
                  {project.title}
                </h3>

                <p
                  className="mt-3 text-sm"
                  style={{ color: project.accent }}
                >
                  {project.subtitle}
                </p>

                {/* Description */}

                <p
                  className="
                    mt-5 flex-1 text-sm
                    leading-7 text-white/50
                  "
                >
                  {project.description}
                </p>

                {/* External project link */}

                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.externalLabel}: ${project.title} (opens in a new tab)`}
                  className="
                    mt-8 inline-flex w-fit
                    items-center gap-3 rounded-lg
                    border px-5 py-3 text-xs
                    font-medium transition-colors
                    hover:bg-white/5
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                  "
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}40`,
                  }}
                >
                  {project.externalLabel}

                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>

              </motion.article>
            ))}

          </AnimatePresence>
        </div>

        {/* Empty state */}

        {filteredProjects.length === 0 && (
          <div
            className="
              mt-10 rounded-xl border
              border-white/10 bg-[#101014]
              px-6 py-16 text-center
            "
          >
            <p className="text-lg text-white/70">
              No projects in this category.
            </p>

            <button
              type="button"
              onClick={() =>
                setActiveCategory("All Projects")
              }
              className="
                mt-5 text-sm text-[#FF8A50]
                hover:underline
              "
            >
              View All Projects
            </button>
          </div>
        )}

      </div>
    </section>
  );
}