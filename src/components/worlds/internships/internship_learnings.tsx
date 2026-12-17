import type { Internship } from "../../../data/internships";

import SectionReveal from "../../shared/section_reveal";

interface Props {
  internship: Internship;
}

export default function InternshipLearnings({
  internship,
}: Props) {
  return (
    <section className="border-t border-white/[0.07] py-16 md:py-24">

      <SectionReveal>
        <p
          className="text-[10px] uppercase tracking-[0.3em]"
          style={{ color: internship.accent }}
        >
          Professional Growth
        </p>

        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Knowledge Gained
          <span style={{ color: internship.accent }}>.</span>
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50">
          Technical understanding and practical engineering
          skills strengthened through hands-on experience.
        </p>
      </SectionReveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">

        {internship.learnings.map((learning, index) => (
          <SectionReveal
            key={learning}
            delay={index * 0.08}
          >
            <div
              className="
                flex h-full items-center gap-5
                rounded-xl border border-white/[0.08]
                bg-[#101014] px-6 py-5
              "
            >
              <div
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full border
                "
                style={{
                  color: internship.accent,
                  borderColor: `${internship.accent}30`,
                  backgroundColor: `${internship.accent}10`,
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </div>

              <p className="text-sm leading-6 text-white/75">
                {learning}
              </p>
            </div>
          </SectionReveal>
        ))}

      </div>
    </section>
  );
}