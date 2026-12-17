import { INTERNSHIPS } from "../../../data/internships";

import SectionReveal from "../../shared/section_reveal";

import InternshipCard from "./internship_card";

export default function InternshipGrid() {
  return (
    <section
      id="professional-experience"
      className="
        relative scroll-mt-20
        overflow-hidden bg-[#050507]
        px-6 py-24
        md:px-12 lg:px-20 lg:py-32
      "
    >
      {/* Background ambient glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[500px] w-[700px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#7650B5]/[0.035]
          blur-[150px]
        "
      />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section heading */}

        <SectionReveal>

          <div className="mb-14">

            <div className="flex items-center gap-4">

              <span className="h-px w-10 bg-[#A77AFF]" />

              <p
                className="
                  text-[10px] uppercase
                  tracking-[0.3em] text-[#A77AFF]
                "
              >
                Professional Journey
              </p>

            </div>

            <h2
              className="
                mt-6 text-4xl font-semibold
                tracking-[-0.04em] text-white
                md:text-5xl lg:text-6xl
              "
            >
              My Experiences
              <span className="text-[#A77AFF]">.</span>
            </h2>

            <p
              className="
                mt-5 max-w-2xl
                text-sm leading-7
                text-white/50 md:text-base
              "
            >
              Practical engineering experiences that
              shaped my technical foundation, strengthened
              my problem-solving abilities and expanded
              my understanding of real-world systems.
            </p>

          </div>

        </SectionReveal>

        {/* Internship cards */}

        <div
          className="
            grid items-stretch gap-7
            lg:grid-cols-2
          "
        >
          {INTERNSHIPS.experiences.map(
            (internship, index) => (
              <SectionReveal
                key={internship.id}
                delay={index * 0.15}
                className="h-full"
              >
                <InternshipCard
                  internship={internship}
                />
              </SectionReveal>
            )
          )}
        </div>

        {/* Closing statement */}

        <SectionReveal delay={0.2}>

          <div
            className="
              mt-16 flex flex-col
              items-center gap-5
              border-t border-white/[0.06]
              pt-12 text-center
            "
          >
            <div
              className="
                h-2 w-2 rotate-45
                bg-[#A77AFF]
                shadow-[0_0_20px_#A77AFF]
              "
            />

            <p
              className="
                max-w-xl text-sm
                leading-7 text-white/40
              "
            >
              From understanding electronic systems
              to developing intelligent models,
              every experience contributes to my
              evolution as an engineer.
            </p>

          </div>

        </SectionReveal>

      </div>
    </section>
  );
}