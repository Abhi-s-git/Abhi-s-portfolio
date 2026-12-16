import PageLayout from "../../shared/page_layout";

import AboutHero from "./about_hero";
import AboutSocials from "./about_socials";
import AboutBiography from "./about_biography";
import AboutInterests from "./about_interests";

export default function AboutPage() {
  return (
    <PageLayout planetId="about">

      <AboutHero />

      <AboutSocials />

      <AboutBiography />

      <AboutInterests />

    </PageLayout>
  );
}