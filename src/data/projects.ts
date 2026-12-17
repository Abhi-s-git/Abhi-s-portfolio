export type ProjectCategory =
  | "Generative AI"
  | "Agentic AI"
  | "Machine Learning"
  | "Full Stack"
  | "Computer Vision"
  | "IoT";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: readonly ProjectCategory[];
  technologies: readonly string[];
  accent: string;
  featured: boolean;
  externalUrl: string;
  externalLabel: string;
  externalType: "live" | "github";
}

export const PROJECTS = {
  title: "Projects",

  subtitle: "From Ideas to Intelligent Systems.",

  introduction:
    "Exploring artificial intelligence, software engineering and intelligent automation through practical engineering projects.",

  theme: {
    primary: "#FF541F",
    secondary: "#FF8A50",
    background: "#050507",
    surface: "#101014",
  },

  categories: [
    "All Projects",
    "Generative AI",
    "Agentic AI",
    "Machine Learning",
    "Full Stack",
    "Computer Vision",
    "IoT",
  ],

  items: [
    {
      id: "ai-game-builder",

      title: "AI Game Builder",

      subtitle:
        "Transforming Natural Language into Playable Games",

      description:
        "An AI-powered platform that transforms natural-language instructions into playable browser-based games through intelligent code generation and execution.",

      categories: [
        "Generative AI",
        "Agentic AI",
        "Full Stack",
      ],

      technologies: [
        "Generative AI",
        "LLMs",
        "Agentic AI",
        "Next.js",
        "Daytona",
      ],

      accent: "#A78BFA",

      featured: true,

      externalUrl:
        "https://sandbox2-88sd.vercel.app/sign-in?redirect_url=https%3A%2F%2Fsandbox2-88sd.vercel.app%2F",

      externalLabel: "Launch Application",

      externalType: "live",
    },

    {
      id: "text-to-video",

      title: "Text-to-Video Foundational Model",

      subtitle:
        "Building Generative Models from Scratch",

      description:
        "A deep learning project focused on developing a text-conditioned video generation model from scratch, exploring generative architectures and video synthesis.",

      categories: [
        "Generative AI",
        "Machine Learning",
      ],

      technologies: [
        "Python",
        "PyTorch",
        "Deep Learning",
        "Generative Models",
        "Video Generation",
      ],

      accent: "#EC4899",

      featured: false,

      externalUrl:
        "https://github.com/Abhi-s-git/Text_to_video",

      externalLabel: "View GitHub",

      externalType: "github",
    },

    {
      id: "assetguard-ai",

      title: "AssetGuard AI",

      subtitle:
        "Intelligent Indoor Asset Tracking",

      description:
        "An intelligent indoor asset tracking framework combining Bluetooth Low Energy, Wi-Fi fingerprinting and machine learning to support room-level asset localization and recovery.",

      categories: [
        "Machine Learning",
        "IoT",
        "Full Stack",
      ],

      technologies: [
        "Python",
        "Scikit-learn",
        "ESP32",
        "BLE",
        "Flutter",
        "Node.js",
        "MongoDB",
      ],

      accent: "#38BDF8",

      featured: false,

      externalUrl:
        "https://github.com/Abhi-s-git/Assetguard-AI",

      externalLabel: "View GitHub",

      externalType: "github",
    },

    {
      id: "agent-charlie",

      title: "Personalized AI Agent — Charlie",

      subtitle:
        "Beyond Conversation. Intelligent Action.",

      description:
        "A personalized voice-controlled AI agent designed to understand natural-language commands, automate desktop applications, interact with browsers and execute permission-aware tasks.",

      categories: [
        "Agentic AI",
        "Generative AI",
      ],

      technologies: [
        "Python",
        "Whisper",
        "LLMs",
        "Function Calling",
        "Windows UI Automation",
        "Agentic AI",
      ],

      accent: "#8B5CF6",

      featured: false,

      externalUrl:
        "https://github.com/Abhi-s-git/Personalized_AI_Agent",

      externalLabel: "View GitHub",

      externalType: "github",
    },

    {
      id: "langgraph-chatbot",

      title: "Domain-Specific AI Chatbot",

      subtitle:
        "Context-Aware Conversational Intelligence",

      description:
        "A domain-specific conversational AI system using LangGraph to orchestrate intelligent conversational workflows and deliver context-aware responses.",

      categories: [
        "Agentic AI",
        "Generative AI",
      ],

      technologies: [
        "Python",
        "LangGraph",
        "LLMs",
        "NLP",
        "Conversational AI",
      ],

      accent: "#34D399",

      featured: false,

      externalUrl:
        "https://github.com/Abhi-s-git/Gen_AI",

      externalLabel: "View GitHub",

      externalType: "github",
    },

    {
      id: "opencv-gesture-systems",

      title: "OpenCV Gesture-Based Systems",

      subtitle:
        "Bridging Human Gestures and Digital Interfaces",

      description:
        "A collection of computer vision applications featuring a gesture-based volume controller and a gesture-controlled virtual keyboard, enabling touchless human-computer interaction.",

      categories: [
        "Computer Vision",
      ],

      technologies: [
        "Python",
        "OpenCV",
        "Computer Vision",
        "Hand Tracking",
        "Gesture Recognition",
      ],

      accent: "#FBBF24",

      featured: false,

      externalUrl:
        "https://github.com/Abhi-s-git/OpenCV_projects",

      externalLabel: "View GitHub",

      externalType: "github",
    },
  ] satisfies Project[],
} as const;

export function getFeaturedProject(): Project | undefined {
  return PROJECTS.items.find(
    (project) => project.featured
  );
}

export function getAllProjects(): readonly Project[] {
  return PROJECTS.items;
}

export function getProjectCount(): number {
  return PROJECTS.items.length;
}

export function getProjectsByCategory(
  category: ProjectCategory | "All Projects"
): readonly Project[] {
  if (category === "All Projects") {
    return PROJECTS.items;
  }

  return getAllProjects().filter((project) =>
    project.categories.includes(category)
  );
}