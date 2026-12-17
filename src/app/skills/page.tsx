import type { Metadata } from "next";

import SkillsPage from "../../components/worlds/skills/skills_page";

export const metadata: Metadata = {
  title: "Skills | Abhi S",

  description:
    "Explore Abhi S's technical skills across artificial intelligence, machine learning, generative AI, agentic AI, software engineering and embedded systems.",

  keywords: [
    "Abhi S",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Agentic AI",
    "Python",
    "Software Engineering",
    "DevOps",
    "MLOps",
    "Embedded Systems",
  ],
};

export default function Page() {
  return <SkillsPage />;
}