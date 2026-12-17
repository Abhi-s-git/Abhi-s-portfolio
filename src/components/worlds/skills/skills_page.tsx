import PageLayout from "../../shared/page_layout";

import SkillsHero from "./skills_hero";
import SkillGrid from "./skill_grid";

export default function SkillsPage() {
  return (
    <PageLayout planetId="skills">

      <SkillsHero />

      <SkillGrid />

    </PageLayout>
  );
}