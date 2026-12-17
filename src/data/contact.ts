/* ========================================
   CONTACT TYPES
======================================== */

export type ContactChannelType =
  | "github"
  | "linkedin"
  | "email";

export interface ContactChannel {
  id: ContactChannelType;
  title: string;
  description: string;
  value: string;
  href: string;
  actionLabel: string;
  accent: string;
  external: boolean;
}

/* ========================================
   PROFESSIONAL CONTACT INFORMATION
======================================== */

const EMAIL = "abhi.s.09.2005@gmail.com";

const GITHUB_URL =
  "https://github.com/abhi-s-git";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/abhi-s-30b41332b/";

/* ========================================
   CONTACT PAGE CONFIGURATION
======================================== */

export const CONTACT = {
  title: "Contact",

  subtitle:
    "Great Ideas Begin with a Conversation.",

  introduction:
    "Open to opportunities, collaborations and meaningful conversations in artificial intelligence, software engineering and emerging technologies.",

  name: "Abhi S",

  email: EMAIL,

  theme: {
    primary: "#C0D4E8",
    secondary: "#94A3B8",
    background: "#050507",
    surface: "#101014",
  },

  /* ========================================
     CONTACT CHANNELS
  ======================================== */

  channels: [
    {
      id: "github",
      title: "GitHub",
      description: "Explore my projects and repositories.",
      value: "abhi-s-git",
      href: GITHUB_URL,
      actionLabel: "View Profile",
      accent: "#FFFFFF",
      external: true,
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      description: "Connect with me professionally.",
      value: "Abhi S",
      href: LINKEDIN_URL,
      actionLabel: "Connect",
      accent: "#0A66C2",
      external: true,
    },
    {
      id: "email",
      title: "Email",
      description: "Let's start a conversation.",
      value: EMAIL,
      href: EMAIL ? `mailto:${EMAIL}` : "",
      actionLabel: "Send Email",
      accent: "#C0D4E8",
      external: false,
    },
  ] satisfies ContactChannel[],

  /* ========================================
     PORTFOLIO AI ASSISTANT
  ======================================== */

  assistant: {
    name: "Portfolio AI",

    title: "Explore My Work Through AI.",

    description:
      "An AI assistant designed to help you discover my projects, professional experience and technical background.",

    welcomeMessage:
      "Hello! I'm Abhi's portfolio AI assistant. Ask me about his projects, internships, education or technical expertise.",

    placeholder:
      "Ask me about Abhi...",

    suggestedQuestions: [
      {
        id: "projects",
        label: "Explore Projects",
        question: "Tell me about Abhi's projects.",
      },
      {
        id: "skills",
        label: "Technical Skills",
        question: "What are Abhi's technical skills?",
      },
      {
        id: "experience",
        label: "Work Experience",
        question: "Tell me about Abhi's internships.",
      },
      {
        id: "education",
        label: "Education",
        question: "What is Abhi's educational background?",
      },
    ],
  },

} as const;

/* ========================================
   HELPER FUNCTIONS
======================================== */

export function getContactChannels():
  readonly ContactChannel[] {
  return CONTACT.channels;
}

export function getContactChannel(
  id: ContactChannelType
): ContactChannel | undefined {
  return CONTACT.channels.find(
    (channel) => channel.id === id
  );
}

export function getContactEmail(): string {
  return CONTACT.email;
}