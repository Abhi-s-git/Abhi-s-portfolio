import type { Metadata } from "next";

import EducationPage from "../../components/worlds/education/education_page";

export const metadata: Metadata = {
  title: "Education | Abhi S",

  description:
    "Explore Abhi S's academic journey from Electronics and Communication Engineering to Artificial Intelligence and Machine Learning.",

  keywords: [
    "Abhi S",
    "Education",
    "Artificial Intelligence",
    "Machine Learning",
    "Electronics and Communication",
    "NIE Mysuru",
    "JSS Polytechnic",
  ],
};

export default function Page() {
  return <EducationPage />;
}