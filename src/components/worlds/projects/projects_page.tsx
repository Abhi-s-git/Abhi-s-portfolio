import PageLayout from "../../shared/page_layout";

import ProjectsHero from "./projects_hero";
import ProjectGrid from "./project_grid";

export default function ProjectsPage() {
  return (
    <PageLayout planetId="projects">

      <ProjectsHero />

      <ProjectGrid />

    </PageLayout>
  );
}