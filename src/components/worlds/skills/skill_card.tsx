"use client";

import { motion, useReducedMotion } from "motion/react";

import type { SkillGroup } from "../../../data/skills";

import SkillIcon from "./skill_icon";

interface SkillCardProps {
  group: SkillGroup;
}

export default function SkillCard({
  group,
}: SkillCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={
        reducedMotion ? undefined : { y: -4 }
      }
      transition={{
        duration: reducedMotion ? 0 : 0.25,
        ease: "easeOut",
      }}
      className="
        group relative h-full min-w-0
        overflow-hidden rounded-2xl
        border border-white/[0.08]
        bg-[#101014] p-6
        transition-colors duration-300
        hover:border-white/[0.16]
        md:p-8
      "
    >

      {/* Subtle accent illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-16 -top-16
          h-48 w-48 rounded-full
          opacity-[0.035] blur-[70px]
          transition-opacity duration-500
          group-hover:opacity-[0.09]
        "
        style={{
          backgroundColor: group.accent,
        }}
      />

      {/* Category heading */}

      <div className="relative flex items-center gap-3">

        <span
          aria-hidden="true"
          className="h-5 w-[3px] shrink-0 rounded-full"
          style={{
            backgroundColor: group.accent,
            boxShadow: `0 0 12px ${group.accent}40`,
          }}
        />

        <h3
          className="
            text-base font-medium
            tracking-tight text-white/90
            md:text-lg
          "
        >
          {group.title}
        </h3>

      </div>

      {/* Divider */}

      <div
        aria-hidden="true"
        className="relative mt-6 h-px w-full bg-white/[0.07]"
      />

      {/* Technology grid */}

      <ul
        className="
          relative mt-6 grid
          grid-cols-2 gap-3
          sm:grid-cols-4
        "
      >
        {group.skills.map((skill) => (
          <li
            key={skill.id}
            className="
              group/technology flex min-w-0
              flex-col items-center
              rounded-xl px-2 py-4
              transition-colors duration-300
              hover:bg-white/[0.035]
            "
          >

            {/* Technology logo */}

            <div
              className="
                flex h-12 w-12
                items-center justify-center
              "
            >
              <SkillIcon
                skill={skill}
                size={34}
                className="
                  transition-transform duration-300
                  group-hover/technology:scale-110
                  motion-reduce:transform-none
                "
              />
            </div>

            {/* Technology name */}

            <span
              className="
                mt-3 max-w-full break-words
                text-center text-xs
                font-medium leading-5
                text-white/60
                transition-colors duration-300
                group-hover/technology:text-white/90
              "
            >
              {skill.name}
            </span>

          </li>
        ))}
      </ul>

    </motion.article>
  );
}