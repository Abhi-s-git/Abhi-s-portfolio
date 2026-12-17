"use client";

import { useState } from "react";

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

import FeaturedProject from "./featured_project";
import ProjectCard from "./project_card";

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
        bg-[#050507] px-6 py-24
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
              tracking-tight text-white md:text-5xl
            "
          >
            Selected Projects
            <span className="text-[#FF541F]">.</span>
          </h2>

          <p
            className="
              mt-5 max-w-2xl text-sm
              leading-7 text-white/50 md:text-base
            "
          >
            A collection of engineering projects exploring
            artificial intelligence, intelligent automation,
            software development and computer vision.
          </p>
        </SectionReveal>

        {/* Category filters */}

        <div className="mt-10">
          <ProjectFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            visibleCount={filteredProjects.length}
          />
        </div>

        {/* Final project grid */}

        <div
          className="
            relative mt-10 grid grid-cols-1
            gap-6 md:grid-cols-2 lg:gap-8
          "
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const fullWidth =
                project.featured ||
                project.id === "opencv-gesture-systems";

              return (
                <motion.div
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
                  className={
                    fullWidth
                      ? "h-full min-w-0 md:col-span-2"
                      : "h-full min-w-0"
                  }
                >
                  {project.featured ? (
                    <FeaturedProject project={project} />
                  ) : (
                    <ProjectCard project={project} />
                  )}
                </motion.div>
              );
            })}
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

        {/* Closing statement */}

        <SectionReveal>
          <div
            className="
              mt-20 border-t border-white/[0.07]
              pt-12 text-center
            "
          >
            <p
              className="
                text-xl font-light tracking-tight
                text-white/70 md:text-2xl
              "
            >
              Built through curiosity.
              <span className="text-[#FF8A50]">
                {" "}Driven by innovation.
              </span>
            </p>

            <p className="mt-4 text-sm text-white/35">
              Continuously exploring, experimenting and
              building intelligent systems.
            </p>
          </div>
        </SectionReveal>

      </div>
    </section>
  );
}