import SectionReveal from "../../shared/section_reveal";

import { getSkillGroups } from "../../../data/skills";

import SkillCard from "./skill_card";

export default function SkillGrid() {
  const groups = getSkillGroups();

  return (
    <section
      id="skill-showcase"
      className="
        relative scroll-mt-20
        border-t border-white/[0.07]
        bg-[#050507] px-6 py-20
        md:px-12 lg:px-20 lg:py-28
      "
    >

      <div className="mx-auto max-w-[1400px]">

        {/* Section heading */}

        <SectionReveal>

          <div className="flex items-center gap-4">

            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#38BDF8]"
            />

            <p
              className="
                text-[10px] font-medium uppercase
                tracking-[0.3em] text-[#38BDF8]
              "
            >
              Technical Expertise
            </p>

          </div>

          <h2
            className="
              mt-5 text-4xl font-semibold
              tracking-[-0.04em] text-white
              md:text-5xl
            "
          >
            Technology Stack
            <span className="text-[#38BDF8]">.</span>
          </h2>

        </SectionReveal>

        {/* Responsive category grid */}

        <div
          className="
            mt-10 grid grid-cols-1
            gap-5 lg:grid-cols-2 lg:gap-6
          "
        >
          {groups.map((group, index) => (
            <SectionReveal
              key={group.id}
              delay={index * 0.07}
              distance={20}
              duration={0.6}
              className="h-full min-w-0"
            >
              <SkillCard group={group} />
            </SectionReveal>
          ))}
        </div>

      </div>

    </section>
  );
}