import PageLayout from "../../shared/page_layout";

import InternshipsHero from "./internships_hero";
import InternshipGrid from "./internship_grid";

export default function InternshipsPage() {
  return (
    <PageLayout planetId="internships">

      <InternshipsHero />

      <InternshipGrid />

    </PageLayout>
  );
}