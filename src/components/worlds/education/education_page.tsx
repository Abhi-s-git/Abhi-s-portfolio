import PageLayout from "../../shared/page_layout";

import EducationHero from "./education_hero";
import AcademicTimeline from "./academic_timeline";
import EngineeringEvolution from "./engineering_evolution";

export default function EducationPage() {
  return (
    <PageLayout planetId="education">
      <EducationHero />

      <AcademicTimeline />

      <EngineeringEvolution />
    </PageLayout>
  );
}