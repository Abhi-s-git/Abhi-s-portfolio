import Image from "next/image";
import Link from "next/link";

import {
  INTERNSHIPS,
  type Internship,
} from "../../../data/internships";

import PageLayout from "../../shared/page_layout";
import SectionReveal from "../../shared/section_reveal";

import InternshipContributions from "./internship_contributions";
import InternshipTechnologies from "./internship_technologies";
import InternshipLearnings from "./internship_learnings";

interface Props {
  internship: Internship;
}

export default function InternshipDetail({
  internship,
}: Props) {
  const otherInternships = INTERNSHIPS.experiences.filter(
    (experience) => experience.id !== internship.id
  );

  const details = [
    {
      label: "Duration",
      value: internship.duration,
    },
    {
      label: "Location",
      value: internship.location,
    },
    {
      label: "Work Mode",
      value: internship.workMode,
    },
    {
      label: "Status",
      value:
        internship.status === "completed"
          ? "Completed"
          : "Ongoing",
    },
  ];

  return (
    <PageLayout planetId="internships">

      {/* Internship hero */}

      <section
        className="
          relative overflow-hidden
          border-b border-white/[0.07]
          px-6 pb-20 pt-10
          md:px-12 lg:px-20 lg:pb-28
        "
      >
        {/* Company-specific ambient glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-40
            h-[650px] w-[650px]
            rounded-full opacity-[0.09]
            blur-[150px]
          "
          style={{
            backgroundColor: internship.accent,
          }}
        />

        {/* Background grid */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(${internship.accent} 1px, transparent 1px),
              linear-gradient(90deg, ${internship.accent} 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse at 80% 30%, black, transparent 75%)",
          }}
        />

        <div className="relative mx-auto max-w-[1300px]">

          {/* Back navigation */}

          <Link
            href="/internships#professional-experience"
            className="
              inline-flex items-center gap-3
              text-xs text-white/50
              transition-colors hover:text-white
            "
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M20 12H4m7-7-7 7 7 7" />
            </svg>

            Back to Internships
          </Link>

          {/* Company identity */}

          <div
            className="
              mt-16 grid items-center gap-12
              lg:grid-cols-[1fr_300px]
            "
          >
            <SectionReveal>

              <p
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{ color: internship.accent }}
              >
                {internship.domain}
              </p>

              <h1
                className="
                  mt-6 text-[clamp(2.5rem,6vw,5.5rem)]
                  font-semibold leading-[1.08]
                  tracking-[-0.05em] text-white
                "
              >
                {internship.role}
                <span style={{ color: internship.accent }}>.</span>
              </h1>

              <h2 className="mt-5 text-2xl font-medium text-white/75 md:text-3xl">
                {internship.company}
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/55">
                {internship.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {internship.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-md border px-3 py-2 text-xs"
                    style={{
                      color: internship.accent,
                      borderColor: `${internship.accent}25`,
                      backgroundColor: `${internship.accent}08`,
                    }}
                  >
                    {highlight}
                  </span>
                ))}

              </div>

            </SectionReveal>

            {/* Company logo */}

            <SectionReveal direction="left" delay={0.2}>

              <div className="relative mx-auto w-full max-w-[260px]">

                <div
                  aria-hidden="true"
                  className="absolute -inset-8 rounded-full opacity-10 blur-[60px]"
                  style={{
                    backgroundColor: internship.accent,
                  }}
                />

                <div
                  className="
                    relative flex aspect-square
                    items-center justify-center
                    rounded-3xl border
                    bg-[#101014] p-8
                  "
                  style={{
                    borderColor: `${internship.accent}30`,
                  }}
                >
                  <div
                    className="
                      flex aspect-square w-full
                      items-center justify-center
                      overflow-hidden rounded-xl
                      bg-white p-5
                    "
                  >
                    <Image
                      src={internship.logo}
                      alt={`${internship.company} logo`}
                      width={200}
                      height={200}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

              </div>

            </SectionReveal>
          </div>

          {/* Internship metadata */}

          <SectionReveal delay={0.2}>

            <div
              className="
                mt-16 grid grid-cols-1 gap-px
                overflow-hidden rounded-xl
                border border-white/[0.08]
                bg-white/[0.08]
                sm:grid-cols-2 lg:grid-cols-4
              "
            >
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="bg-[#101014] p-6"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                    {detail.label}
                  </p>

                  <p className="mt-3 text-sm font-medium text-white/85">
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>

          </SectionReveal>

        </div>
      </section>

      {/* Main content */}

      <div className="mx-auto max-w-[1300px] px-6 md:px-12 lg:px-20">

        {/* Internship overview */}

        <section className="border-b border-white/[0.07] py-16 md:py-24">

          <SectionReveal>

            <p
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ color: internship.accent }}
            >
              The Experience
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Internship Overview
              <span style={{ color: internship.accent }}>.</span>
            </h2>

            <p
              className="
                mt-8 max-w-4xl
                text-base leading-9
                text-white/60 md:text-lg
              "
            >
              {internship.overview}
            </p>

          </SectionReveal>

        </section>

        <InternshipContributions internship={internship} />

        <InternshipTechnologies internship={internship} />

        <InternshipLearnings internship={internship} />

        {/* Other internship navigation */}

        <section className="border-t border-white/[0.07] py-16 md:py-24">

          <SectionReveal>

            <p
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ color: internship.accent }}
            >
              Continue Exploring
            </p>

            <h2 className="mt-5 text-3xl font-semibold text-white">
              Other Experiences
              <span style={{ color: internship.accent }}>.</span>
            </h2>

          </SectionReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">

            {otherInternships.map((experience) => (
              <SectionReveal key={experience.id}>

                <Link
                  href={`/internships/${experience.slug}`}
                  className="
                    group flex items-center gap-5
                    rounded-xl border border-white/10
                    bg-[#101014] p-6
                    transition-colors hover:bg-[#17171D]
                  "
                >
                  <div
                    className="
                      flex h-16 w-16 shrink-0
                      items-center justify-center
                      rounded-lg bg-white p-2
                    "
                  >
                    <Image
                      src={experience.logo}
                      alt={`${experience.company} logo`}
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p
                      className="text-xs"
                      style={{ color: experience.accent }}
                    >
                      {experience.role}
                    </p>

                    <h3 className="mt-2 text-base font-medium text-white">
                      {experience.company}
                    </h3>

                    <p className="mt-2 text-xs text-white/40">
                      {experience.duration}
                    </p>

                  </div>

                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className="
                      shrink-0 transition-transform
                      group-hover:translate-x-1
                      motion-reduce:transform-none
                    "
                    style={{ color: experience.accent }}
                  >
                    <path d="M4 12h16m-7-7 7 7-7 7" />
                  </svg>

                </Link>

              </SectionReveal>
            ))}

          </div>

          <div className="mt-10">

            <Link
              href="/internships#professional-experience"
              className="
                inline-flex items-center gap-3
                rounded-lg border border-white/10
                px-6 py-4 text-sm text-white/70
                transition-colors hover:border-white/30
                hover:text-white
              "
            >
              ← All Internships
            </Link>

          </div>

        </section>

      </div>

    </PageLayout>
  );
}