import type { Metadata } from "next";

import ProjectsPage from "../../components/worlds/projects/projects_page";

export const metadata: Metadata = {
  title: "Projects | Abhi S",

  description:
    "Explore Abhi S's engineering projects in generative AI, agentic AI, machine learning, software engineering and computer vision.",

  keywords: [
    "Abhi S",
    "AI Game Builder",
    "Text to Video",
    "AssetGuard AI",
    "Agent Charlie",
    "LangGraph",
    "OpenCV",
    "Generative AI",
    "Agentic AI",
    "Machine Learning",
    "Computer Vision",
  ],
};

export default function Page() {
  return <ProjectsPage />;
}