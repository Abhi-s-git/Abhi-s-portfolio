"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import { LOCATION } from "../../../data/location";
import SectionReveal from "../../shared/section_reveal";

const PARTICLES = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  x: (index * 37.13) % 100,
  y: (index * 23.71) % 100,
  size: 2 + (index % 3),
  duration: 5 + (index % 6),
  delay: (index % 8) * 0.6,
}));

export default function MysoreDasara() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-8%", "8%"]
  );

  return (
    <section
      ref={sectionRef}
      id="mysore-dasara"
      aria-labelledby="dasara-heading"
      className="
        relative overflow-hidden bg-[#050505]
        px-6 py-24 md:px-12 lg:px-20 lg:py-32
      "
    >
      {/* Festive background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          right-0 top-1/3 h-[500px] w-[500px]
          rounded-full bg-[#E8A33D]/[0.06]
          blur-[150px]
        "
      />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section heading */}

        <SectionReveal>
          <div className="mb-14 text-center">

            <div className="mb-6 flex items-center justify-center gap-4">

              <span className="h-px w-12 bg-[#D4AF37]/50" />

              <span
                className="
                  text-[10px] uppercase
                  tracking-[0.35em] text-[#D4AF37]
                "
              >
                A Celebration of Heritage
              </span>

              <span className="h-px w-12 bg-[#D4AF37]/50" />

            </div>

            <h2
              id="dasara-heading"
              className="
                font-serif
                text-[clamp(3rem,7vw,7rem)]
                leading-tight text-[#F5E6C8]
              "
            >
              Mysore{" "}
              <span className="text-[#D4AF37]">
                Dasara.
              </span>
            </h2>

            <p
              lang="kn"
              className="
                mt-5 text-2xl font-medium
                text-[#D4AF37] md:text-3xl
              "
            >
              ಮೈಸೂರು ದಸರಾ
            </p>

          </div>
        </SectionReveal>

        {/* Cinematic festival image */}

        <SectionReveal duration={1}>
          <div
            className="
              relative aspect-[4/3]
              overflow-hidden rounded-sm
              border border-[#D4AF37]/25
              bg-[#10100E] md:aspect-[21/9]
            "
          >
            <motion.div
              style={{
                y: reducedMotion ? 0 : imageY,
              }}
              className="absolute -inset-[10%]"
            >
              <Image
                src={LOCATION.images.dasara}
                alt="AI-generated artistic depiction of Mysore Dasara celebrations"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Cinematic gradient */}

            <div
              aria-hidden="true"
              className="
                absolute inset-0 bg-gradient-to-t
                from-black/80 via-transparent
                to-black/15
              "
            />

            {/* Golden atmospheric glow */}

            <motion.div
              aria-hidden="true"
              animate={{
                opacity: reducedMotion
                  ? 0.12
                  : [0.08, 0.2, 0.08],
              }}
              transition={{
                duration: 6,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="
                pointer-events-none absolute
                inset-x-0 bottom-0 h-1/2
                bg-[#D4AF37] blur-[100px]
                mix-blend-screen
              "
            />

            {/* Festive particles */}

            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  inset-0 overflow-hidden
                "
              >
                {PARTICLES.map((particle) => (
                  <motion.span
                    key={particle.id}
                    animate={{
                      opacity: [0, 0.7, 0.3, 0],
                      y: [20, -30, -80, -120],
                      x: [0, 10, -10, 15],
                    }}
                    transition={{
                      duration: particle.duration,
                      delay: particle.delay,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      left: `${particle.x}%`,
                      top: `${particle.y}%`,
                      width: particle.size,
                      height: particle.size,
                      boxShadow: "0 0 10px #D4AF37",
                    }}
                    className="
                      absolute rounded-full
                      bg-[#F5D77B]
                    "
                  />
                ))}
              </div>
            )}

            {/* Decorative royal corners */}

            <div
              aria-hidden="true"
              className="
                absolute left-5 top-5 h-12 w-12
                border-l border-t border-[#D4AF37]
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute right-5 top-5 h-12 w-12
                border-r border-t border-[#D4AF37]
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute bottom-5 left-5 h-12 w-12
                border-b border-l border-[#D4AF37]
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute bottom-5 right-5 h-12 w-12
                border-b border-r border-[#D4AF37]
              "
            />

            {/* Image caption */}

            <div className="absolute bottom-8 left-10">

              <p
                className="
                  font-serif text-2xl
                  text-[#F5E6C8] md:text-4xl
                "
              >
                The Royal Celebration
              </p>

              <p
                className="
                  mt-3 text-[10px] uppercase
                  tracking-[0.3em] text-[#D4AF37]
                "
              >
                Karnataka&apos;s Nada Habba
              </p>

            </div>

          </div>

          <p className="mt-3 text-right text-xs text-white/40">
            AI-generated artistic representation
          </p>
        </SectionReveal>

        {/* Cultural description */}

        <SectionReveal delay={0.15}>
          <div className="mx-auto mt-12 max-w-3xl text-center">

            <p
              className="
                text-base leading-8
                text-white/60 md:text-lg
              "
            >
              Mysore Dasara brings the Royal City to life
              through magnificent processions, illuminated
              streets, traditional performances and cultural
              celebrations. It is a reflection of Karnataka&apos;s
              heritage and the enduring spirit of Mysore.
            </p>

          </div>
        </SectionReveal>

        {/* Cultural highlights */}

        <div className="mt-12 grid gap-4 sm:grid-cols-3">

          {[
            {
              title: "Jamboo Savari",
              description: "The grand royal procession.",
              symbol: "◇",
            },
            {
              title: "Royal Illumination",
              description: "A city transformed by golden lights.",
              symbol: "✧",
            },
            {
              title: "Nada Habba",
              description: "Celebrating Karnataka's cultural identity.",
              symbol: "✦",
            },
          ].map((item, index) => (
            <SectionReveal
              key={item.title}
              delay={index * 0.12}
              className="h-full"
            >
              <motion.div
                whileHover={
                  reducedMotion ? undefined : { y: -5 }
                }
                className="
                  group h-full rounded-xl
                  border border-[#D4AF37]/15
                  bg-[#D4AF37]/[0.025]
                  p-7 text-center
                  transition-colors duration-300
                  hover:border-[#D4AF37]/50
                  hover:bg-[#D4AF37]/[0.05]
                "
              >
                <span
                  aria-hidden="true"
                  className="text-3xl text-[#D4AF37]"
                >
                  {item.symbol}
                </span>

                <h3
                  className="
                    mt-4 font-serif text-xl
                    text-[#F5E6C8]
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  {item.description}
                </p>

              </motion.div>
            </SectionReveal>
          ))}

        </div>
      </div>
    </section>
  );
}