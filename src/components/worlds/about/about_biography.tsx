import { PROFILE } from "../../../data/profile";
import SectionReveal from "../../shared/section_reveal";

export default function AboutBiography() {
  return (
    <section
      aria-labelledby="biography-heading"
      className="relative px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">

        <div className="mb-12 h-px bg-gradient-to-r from-[#E89A56]/40 via-white/10 to-transparent" />

        <SectionReveal>
          <div className="mb-10">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#E89A56]" />

              <span className="text-[10px] uppercase tracking-[0.3em] text-[#E89A56]">
                03 / My Story
              </span>
            </div>

            <h2
              id="biography-heading"
              className="text-4xl font-semibold tracking-tight md:text-5xl"
            >
              Beyond the{" "}
              <span className="text-[#E89A56]">
                introduction.
              </span>
            </h2>

          </div>
        </SectionReveal>

        <div className="grid gap-6 md:grid-cols-2">

          {PROFILE.biography.map((paragraph, index) => (
            <SectionReveal
              key={index}
              delay={index * 0.15}
              className="h-full"
            >
              <div
                className="
                  group h-full rounded-2xl
                  border border-white/10
                  bg-white/[0.025] p-7
                  transition-colors duration-300
                  hover:border-[#E89A56]/30
                  md:p-9
                "
              >
                

                <p className="text-base leading-8 text-white/65">
                  {paragraph}
                </p>

              </div>
            </SectionReveal>
          ))}

        </div>
      </div>
    </section>
  );
}