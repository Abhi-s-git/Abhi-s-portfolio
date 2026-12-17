import type { Internship } from "../../../data/internships";

import SectionReveal from "../../shared/section_reveal";

interface Props {
  internship: Internship;
}

export default function InternshipTechnologies({
  internship,
}: Props) {
  return (
    <section className="border-t border-white/[0.07] py-16 md:py-24">

      <SectionReveal>
        <p
          className="text-[10px] uppercase tracking-[0.3em]"
          style={{ color: internship.accent }}
        >
          Technical Foundation
        </p>

        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Technologies & Techniques
          <span style={{ color: internship.accent }}>.</span>
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50">
          Technologies, methodologies and engineering
          techniques applied throughout the internship.
        </p>
      </SectionReveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {internship.technologies.map((technology, index) => (
          <SectionReveal
            key={technology.name}
            delay={index * 0.06}
            className="h-full"
          >
            <article
              className="
                group relative h-full rounded-xl
                border border-white/[0.08]
                bg-[#101014] p-6
                transition-colors duration-300
                hover:bg-[#17171D]
              "
            >
              <div
                aria-hidden="true"
                className="h-2 w-2 rotate-45"
                style={{
                  backgroundColor: internship.accent,
                  boxShadow: `0 0 12px ${internship.accent}60`,
                }}
              />

              <h3 className="mt-6 text-base font-medium text-white">
                {technology.name}
              </h3>

              <p
                className="mt-3 text-xs leading-5"
                style={{
                  color: `${internship.accent}BB`,
                }}
              >
                {technology.category}
              </p>

            </article>
          </SectionReveal>
        ))}

      </div>
    </section>
  );
}