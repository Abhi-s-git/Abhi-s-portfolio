import type { Metadata } from "next";

import ContactPage from "../../components/worlds/contact/contact_page";

export const metadata: Metadata = {
  title: "Contact | Abhi S",

  description:
    "Connect with Abhi S for professional opportunities, collaborations and conversations in AI and software engineering.",
};

export default function Page() {
  return <ContactPage />;
}