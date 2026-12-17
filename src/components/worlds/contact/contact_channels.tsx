import SectionReveal from "../../shared/section_reveal";

import {
  getContactChannels,
} from "../../../data/contact";

import ContactCard from "./contact_card";

export default function ContactChannels() {
  const channels = getContactChannels();

  return (
    <section
      id="contact-channels"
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
              className="h-px w-8 bg-[#C0D4E8]"
            />

            <p
              className="
                text-[10px] font-medium
                uppercase tracking-[0.3em]
                text-[#C0D4E8]
              "
            >
              Communication Channels
            </p>

          </div>

          <h2
            className="
              mt-5 text-4xl font-semibold
              tracking-[-0.04em] text-white
              md:text-5xl
            "
          >
            Let&apos;s Connect
            <span className="text-[#C0D4E8]">
              .
            </span>
          </h2>

        </SectionReveal>

        {/* Contact cards */}

        <div
          className="
            mt-10 grid grid-cols-1 gap-5
            md:grid-cols-2
            lg:grid-cols-3 lg:gap-6
          "
        >
          {channels.map((channel, index) => (
            <SectionReveal
              key={channel.id}
              delay={index * 0.1}
              distance={20}
              duration={0.6}
              className="
                h-full min-w-0
                md:last:col-span-2
                lg:last:col-span-1
              "
            >
              <ContactCard channel={channel} />
            </SectionReveal>
          ))}
        </div>

      </div>

    </section>
  );
}