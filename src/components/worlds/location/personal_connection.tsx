"use client";

import Link from "next/link";

import SectionReveal from "../../shared/section_reveal";

export default function PersonalConnection() {
  return (
    <section
      id="personal-connection"
      className="
        relative overflow-hidden bg-[#050505]
        px-6 py-24 md:px-12 lg:py-32
      "
    >
      {/* Subtle golden background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[400px] w-[400px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-[#D4AF37]/[0.04]
          blur-[140px]
        "
      />

      <div className="relative mx-auto max-w-3xl text-center">

        {/* Decorative divider */}

        <SectionReveal>
          <div className="mb-10 flex items-center justify-center gap-5">

            <span className="h-px w-20 bg-[#D4AF37]/30" />

            <span
              className="
                h-3 w-3 rotate-45
                border border-[#D4AF37]
              "
            />

            <span className="h-px w-20 bg-[#D4AF37]/30" />

          </div>
        </SectionReveal>

        {/* Personal heading */}

        <SectionReveal delay={0.1}>
          <p
            className="
              text-[10px] uppercase
              tracking-[0.4em] text-[#D4AF37]
            "
          >
            My Roots
          </p>

          <h2
            className="
              mt-6 font-serif
              text-[clamp(2.5rem,6vw,5rem)]
              leading-tight text-[#F5E6C8]
            "
          >
            The Place I
            <br />

            <span className="text-[#D4AF37]">
              Call Home.
            </span>
          </h2>
        </SectionReveal>

        {/* Personal statement */}

        <SectionReveal delay={0.2}>
          <p
            className="
              mx-auto mt-8 max-w-xl
              text-base leading-8
              text-white/55 md:text-lg
            "
          >
            Mysore is more than just my hometown.
            Its rich heritage, culture and timeless
            beauty are a source of pride and an
            integral part of my identity.
          </p>
        </SectionReveal>

        {/* Location signature */}

        <SectionReveal delay={0.3}>
          <p
            lang="kn"
            className="
              mt-8 text-xl
              text-[#D4AF37]/80
            "
          >
            ನನ್ನ ಮೈಸೂರು, ನನ್ನ ಹೆಮ್ಮೆ.
          </p>

          <p
            className="
              mt-3 text-[10px] uppercase
              tracking-[0.3em] text-white/35
            "
          >
            My Mysore. My Pride.
          </p>
        </SectionReveal>

        {/* Next destination */}

        <SectionReveal delay={0.4}>
          <div className="mt-14">

            <Link
              href="/education"
              className="
                group inline-flex items-center gap-5
                rounded-full border border-[#D4AF37]/40
                bg-[#D4AF37]/[0.04]
                px-8 py-4 text-sm text-[#D4AF37]
                transition-colors duration-300
                hover:border-[#D4AF37]
                hover:bg-[#D4AF37]
                hover:text-black
              "
            >
              Explore My Education

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                className="
                  transition-transform
                  group-hover:translate-x-1
                  motion-reduce:transform-none
                "
              >
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>

            </Link>

          </div>
        </SectionReveal>

      </div>
    </section>
  );
}