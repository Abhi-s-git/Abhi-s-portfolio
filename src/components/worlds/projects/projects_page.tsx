import PageLayout from "../../shared/page_layout";

import ProjectsHero from "./projects_hero";

export default function ProjectsPage() {
  return (
    <PageLayout planetId="projects">

      <ProjectsHero />

      {/* Temporary project showcase section */}

      <section
        id="project-showcase"
        className="
          min-h-[50dvh] scroll-mt-20
          border-t border-white/[0.07]
          bg-[#050507]
          px-6 py-24 md:px-12 lg:px-20
        "
      >
        <div className="mx-auto max-w-[1400px]">

          <p
            className="
              text-[10px] uppercase
              tracking-[0.3em] text-[#FF8A50]
            "
          >
            Engineering Portfolio
          </p>

          <h2
            className="
              mt-5 text-4xl font-semibold
              tracking-tight text-white md:text-5xl
            "
          >
            Selected Projects
            <span className="text-[#FF541F]">.</span>
          </h2>

        </div>
      </section>

    </PageLayout>
  );
}