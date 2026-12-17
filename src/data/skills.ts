/* ========================================
   SKILL TYPES
======================================== */

export type SkillCategory =
  | "programming"
  | "ai-ml"
  | "generative-agentic-ai"
  | "development"
  | "infrastructure"
  | "embedded";

export type SkillIconType = "brand" | "custom";

export interface Skill {
  id: string;
  name: string;
  icon: string;
  iconType: SkillIconType;
  color: string;
}

export interface SkillGroup {
  id: SkillCategory;
  title: string;
  accent: string;
  skills: readonly Skill[];
}

/* ========================================
   SKILLS PAGE CONFIGURATION
======================================== */

export const SKILLS = {
  title: "Skills",

  subtitle:
    "Engineering Intelligence. Building Possibilities.",

  introduction:
    "Building intelligent systems at the intersection of artificial intelligence, software engineering and hardware.",

  theme: {
    primary: "#38BDF8",
    secondary: "#2563EB",
    background: "#050507",
    surface: "#101014",
  },

  groups: [

    /* ========================================
       PROGRAMMING
    ======================================== */

    {
      id: "programming",
      title: "Programming Languages",
      accent: "#FBBF24",

      skills: [
        {
          id: "python",
          name: "Python",
          icon: "python",
          iconType: "brand",
          color: "#3776AB",
        },
        {
          id: "javascript",
          name: "JavaScript",
          icon: "javascript",
          iconType: "brand",
          color: "#F7DF1E",
        },
        {
          id: "typescript",
          name: "TypeScript",
          icon: "typescript",
          iconType: "brand",
          color: "#3178C6",
        },
      ],
    },

    /* ========================================
       ARTIFICIAL INTELLIGENCE & ML
    ======================================== */

    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      accent: "#38BDF8",

      skills: [
        {
          id: "pytorch",
          name: "PyTorch",
          icon: "pytorch",
          iconType: "brand",
          color: "#EE4C2C",
        },
        {
          id: "scikit-learn",
          name: "Scikit-learn",
          icon: "scikitlearn",
          iconType: "brand",
          color: "#F7931E",
        },
        {
          id: "opencv",
          name: "OpenCV",
          icon: "opencv",
          iconType: "brand",
          color: "#5C9DFF",
        },
      ],
    },

    /* ========================================
       GENERATIVE & AGENTIC AI
    ======================================== */

    {
      id: "generative-agentic-ai",
      title: "Generative & Agentic AI",
      accent: "#A78BFA",

      skills: [
        {
          id: "llm",
          name: "LLMs",
          icon: "language-model",
          iconType: "custom",
          color: "#60A5FA",
        },
        {
          id: "transformers",
          name: "Transformers",
          icon: "transformer",
          iconType: "custom",
          color: "#FBBF24",
        },
        {
          id: "diffusion-models",
          name: "Diffusion Models",
          icon: "diffusion",
          iconType: "custom",
          color: "#F472B6",
        },
        {
          id: "langgraph",
          name: "LangGraph",
          icon: "langgraph",
          iconType: "brand",
          color: "#34D399",
        },
      ],
    },

    /* ========================================
       SOFTWARE DEVELOPMENT
    ======================================== */

    {
      id: "development",
      title: "Software Development",
      accent: "#22D3EE",

      skills: [
        {
          id: "react",
          name: "React",
          icon: "react",
          iconType: "brand",
          color: "#61DAFB",
        },
        {
          id: "nextjs",
          name: "Next.js",
          icon: "nextdotjs",
          iconType: "brand",
          color: "#FFFFFF",
        },
        {
          id: "nodejs",
          name: "Node.js",
          icon: "nodedotjs",
          iconType: "brand",
          color: "#5FA04E",
        },
        {
          id: "flutter",
          name: "Flutter",
          icon: "flutter",
          iconType: "brand",
          color: "#54C5F8",
        },
      ],
    },

    /* ========================================
       INFRASTRUCTURE & DATABASES
    ======================================== */

    {
      id: "infrastructure",
      title: "Infrastructure & Databases",
      accent: "#34D399",

      skills: [
        {
          id: "mongodb",
          name: "MongoDB",
          icon: "mongodb",
          iconType: "brand",
          color: "#47A248",
        },
        {
          id: "git",
          name: "Git",
          icon: "git",
          iconType: "brand",
          color: "#F05032",
        },
        {
          id: "vercel",
          name: "Vercel",
          icon: "vercel",
          iconType: "brand",
          color: "#FFFFFF",
        },
        {
          id: "railway",
          name: "Railway",
          icon: "railway",
          iconType: "brand",
          color: "#C4B5FD",
        },
      ],
    },

    /* ========================================
       EMBEDDED SYSTEMS
    ======================================== */

    {
      id: "embedded",
      title: "Embedded Systems",
      accent: "#F59E0B",

      skills: [
        {
          id: "arduino",
          name: "Arduino",
          icon: "arduino",
          iconType: "brand",
          color: "#00979D",
        },
        {
          id: "esp32",
          name: "ESP32",
          icon: "espressif",
          iconType: "brand",
          color: "#E7352C",
        },
      ],
    },

  ] satisfies SkillGroup[],

} as const;

/* ========================================
   HELPER FUNCTIONS
======================================== */

export function getSkillGroups(): readonly SkillGroup[] {
  return SKILLS.groups;
}

export function getAllSkills(): readonly Skill[] {
  return getSkillGroups().flatMap(
    (group) => group.skills
  );
}

export function getSkillGroup(
  id: SkillCategory
): SkillGroup | undefined {
  return getSkillGroups().find(
    (group) => group.id === id
  );
}

export function getSkillById(
  id: string
): Skill | undefined {
  return getAllSkills().find(
    (skill) => skill.id === id
  );
}