import {
  siPython,
  siJavascript,
  siTypescript,
  siPytorch,
  siScikitlearn,
  siOpencv,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siFlutter,
  siMongodb,
  siGit,
  siVercel,
  siRailway,
  siArduino,
  siEspressif,
} from "simple-icons";

import type { Skill } from "../../../data/skills";

/* ========================================
   COMPONENT TYPES
======================================== */

interface SkillIconProps {
  skill: Skill;
  size?: number;
  className?: string;
}

interface BrandIcon {
  path: string;
}

/* ========================================
   BRAND ICON REGISTRY
======================================== */

const BRAND_ICONS: Record<string, BrandIcon> = {
  python: siPython,
  javascript: siJavascript,
  typescript: siTypescript,
  pytorch: siPytorch,
  scikitlearn: siScikitlearn,
  opencv: siOpencv,
  react: siReact,
  nextdotjs: siNextdotjs,
  nodedotjs: siNodedotjs,
  flutter: siFlutter,
  mongodb: siMongodb,
  git: siGit,
  vercel: siVercel,
  railway: siRailway,
  arduino: siArduino,
  espressif: siEspressif,
};

/* ========================================
   CUSTOM TECHNOLOGY ICONS
======================================== */

function CustomIcon({
  name,
}: {
  name: string;
}) {
  switch (name) {

    /* Large Language Models */

    case "language-model":
      return (
        <>
          <rect
            x="3"
            y="4"
            width="18"
            height="14"
            rx="3"
          />

          <path d="M7 18v3l4-3" />

          <path d="M7 8h10" />
          <path d="M7 11h7" />
          <path d="M7 14h5" />

          <path d="M17 12v4M15 14h4" />
        </>
      );

    /* Transformer architecture */

    case "transformer":
      return (
        <>
          <rect x="3" y="3" width="5" height="5" rx="1" />
          <rect x="16" y="3" width="5" height="5" rx="1" />

          <rect x="3" y="16" width="5" height="5" rx="1" />
          <rect x="16" y="16" width="5" height="5" rx="1" />

          <circle cx="12" cy="12" r="2.5" />

          <path d="M8 8l2.2 2.2" />
          <path d="M16 8l-2.2 2.2" />
          <path d="M8 16l2.2-2.2" />
          <path d="M16 16l-2.2-2.2" />
        </>
      );

    /* Diffusion Models */

    case "diffusion":
      return (
        <>
          <circle cx="12" cy="12" r="2" />

          <circle
            cx="12"
            cy="12"
            r="5"
            opacity="0.7"
          />

          <circle
            cx="12"
            cy="12"
            r="8"
            strokeDasharray="2 3"
            opacity="0.5"
          />

          <circle cx="3" cy="5" r="0.6" />
          <circle cx="20" cy="4" r="0.6" />
          <circle cx="21" cy="18" r="0.6" />
          <circle cx="5" cy="21" r="0.6" />
        </>
      );

    /* LangGraph workflow fallback */

    case "langgraph":
      return (
        <>
          <rect x="9" y="2" width="6" height="4" rx="1" />

          <rect x="2" y="10" width="6" height="4" rx="1" />
          <rect x="16" y="10" width="6" height="4" rx="1" />

          <rect x="9" y="18" width="6" height="4" rx="1" />

          <path d="M12 6v2H5v2" />
          <path d="M12 8h7v2" />

          <path d="M5 14v2h7v2" />
          <path d="M19 14v2h-7" />

          <path d="M8 12h8" strokeDasharray="2 2" />
        </>
      );

    /* Generic fallback */

    default:
      return (
        <>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
          />

          <path d="M9 8l-4 4 4 4" />
          <path d="M15 8l4 4-4 4" />
          <path d="M13 7l-2 10" />
        </>
      );
  }
}

/* ========================================
   MAIN SKILL ICON COMPONENT
======================================== */

export default function SkillIcon({
  skill,
  size = 36,
  className = "",
}: SkillIconProps) {
  const brandIcon =
    skill.iconType === "brand"
      ? BRAND_ICONS[skill.icon]
      : undefined;

  /* Technology brand logo */

  if (brandIcon) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={`shrink-0 ${className}`}
        style={{
          color: skill.color,
        }}
      >
        <path d={brandIcon.path} />
      </svg>
    );
  }

  /* Custom technology illustration */

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
      style={{
        color: skill.color,
      }}
    >
      <CustomIcon name={skill.icon} />
    </svg>
  );
}