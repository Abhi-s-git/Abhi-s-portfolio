import type { Metadata } from "next";

import InternshipsPage from "../../components/worlds/internships/internships_page";

export const metadata: Metadata = {
  title: "Internships | Abhi S",

  description:
    "Explore Abhi S's professional experience in artificial intelligence, generative AI and electronics engineering.",
};

export default function Page() {
  return <InternshipsPage />;
}