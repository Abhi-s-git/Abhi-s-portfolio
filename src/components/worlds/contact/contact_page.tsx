import PageLayout from "../../shared/page_layout";

import ContactHero from "./contact_hero";
import ContactChannels from "./contact_channels";

export default function ContactPage() {
  return (
    <PageLayout planetId="contact">
      <ContactHero />
      <ContactChannels />
    </PageLayout>
  );
}