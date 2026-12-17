import type { Internship } from "../../../data/internships";

import SectionReveal from "../../shared/section_reveal";

interface Props {
  internship: Internship;
}

export default function InternshipContributions({
  internship,
}: Props) {
  return (
    <section className="py-16 md:py-24">

      <SectionReveal>
        <p
          className="text-[10px] uppercase tracking-[0.3em]"
          style={{ color: internship.accent }}
        >
          Responsibilities
        </p>

        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Technical Contributions
          <span style={{ color: internship.accent }}>.</span>
        </h2>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50">
          Key areas of work and practical engineering
          responsibilities undertaken during the internship.
        </p>
      </SectionReveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">

        {internship.contributions.map((contribution, index) => (
          <SectionReveal
            key={contribution.title}
            delay={index * 0.1}
            className="h-full"
          >
            <article
              className="
                group relative h-full overflow-hidden
                rounded-xl border border-white/10
                bg-[#101014] p-7
                transition-colors duration-300
                hover:bg-[#15151B] md:p-9
              "
            >
              {/* Decorative accent */}

              <div
                aria-hidden="true"
                className="absolute left-0 top-8 h-12 w-[2px]"
                style={{
                  backgroundColor: internship.accent,
                }}
              />

              {/* Technical icon */}

              <div
                className="
                  flex h-12 w-12 items-center
                  justify-center rounded-lg border
                "
                style={{
                  color: internship.accent,
                  borderColor: `${internship.accent}30`,
                  backgroundColor: `${internship.accent}10`,
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="5" y="5" width="14" height="14" rx="2" />

                  <rect x="9" y="9" width="6" height="6" rx="1" />

                  <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
                </svg>
              </div>

              <h3 className="mt-6 text-xl font-medium text-white">
                {contribution.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/55">
                {contribution.description}
              </p>

            </article>
          </SectionReveal>
        ))}

      </div>
    </section>
  );
}