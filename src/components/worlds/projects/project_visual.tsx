"use client";

import { motion, useReducedMotion } from "motion/react";

import type { Project } from "../../../data/projects";

interface VisualProps {
  accent: string;
  reducedMotion: boolean;
}

/* ========================================
   TEXT-TO-VIDEO
======================================== */

function TextToVideoVisual({
  accent,
  reducedMotion,
}: VisualProps) {
  return (
    <svg viewBox="0 0 360 200" className="h-full w-full">
      {/* Video frames */}

      {[0, 1, 2].map((index) => (
        <motion.g
          key={index}
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: [0.4, 1, 0.4] }
          }
          transition={{
            duration: 3,
            delay: index * 0.5,
            repeat: reducedMotion ? 0 : Infinity,
          }}
        >
          <rect
            x={30 + index * 105}
            y="55"
            width="90"
            height="75"
            rx="7"
            fill={`${accent}08`}
            stroke={accent}
            strokeOpacity="0.5"
          />

          <circle
            cx={85 + index * 105}
            cy="76"
            r="9"
            fill={accent}
            opacity="0.5"
          />

          <path
            d={`
              M ${35 + index * 105} 120
              L ${60 + index * 105} ${90 - index * 4}
              L ${80 + index * 105} 108
              L ${100 + index * 105} 88
              L ${115 + index * 105} 120
              Z
            `}
            fill={`${accent}30`}
            stroke={accent}
            strokeWidth="0.8"
          />

          <text
            x={75 + index * 105}
            y="148"
            textAnchor="middle"
            fontSize="8"
            fill={accent}
            opacity="0.6"
          >
            FRAME 0{index + 1}
          </text>
        </motion.g>
      ))}

      {/* Connecting arrows */}

      {[125, 230].map((x) => (
        <path
          key={x}
          d={`M${x} 92h7m-3-3 3 3-3 3`}
          stroke={accent}
          fill="none"
          opacity="0.6"
        />
      ))}

      {/* Generation progress */}

      <rect
        x="30"
        y="169"
        width="300"
        height="2"
        rx="1"
        fill={`${accent}20`}
      />

      <motion.rect
        x="30"
        y="169"
        height="2"
        rx="1"
        fill={accent}
        animate={{
          width: reducedMotion ? 300 : [0, 300],
        }}
        transition={{
          duration: 4,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "linear",
        }}
      />
    </svg>
  );
}

/* ========================================
   ASSETGUARD AI
======================================== */

function AssetGuardVisual({
  accent,
  reducedMotion,
}: VisualProps) {
  const nodes = [
    [145, 68],
    [220, 75],
    [205, 140],
    [130, 125],
  ];

  return (
    <svg viewBox="0 0 360 200" className="h-full w-full">
      {/* Radar rings */}

      {[25, 45, 65, 85].map((radius) => (
        <circle
          key={radius}
          cx="180"
          cy="100"
          r={radius}
          fill="none"
          stroke={accent}
          strokeOpacity="0.18"
        />
      ))}

      {/* Radar crosshair */}

      <path
        d="M95 100H265M180 15V185"
        stroke={accent}
        strokeOpacity="0.15"
        strokeDasharray="4 5"
      />

      {/* Radar sweep */}

      <motion.g
        style={{
          transformOrigin: "180px 100px",
        }}
        animate={{
          rotate: reducedMotion ? 45 : [0, 360],
        }}
        transition={{
          duration: 6,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "linear",
        }}
      >
        <path
          d="M180 100L180 15A85 85 0 0 1 230 31Z"
          fill={`${accent}20`}
        />

        <line
          x1="180"
          y1="100"
          x2="180"
          y2="15"
          stroke={accent}
          strokeWidth="1.5"
        />
      </motion.g>

      {/* Detected signals */}

      {nodes.map(([x, y], index) => (
        <g key={index}>
          <circle
            cx={x}
            cy={y}
            r="4"
            fill={accent}
          />

          <motion.circle
            cx={x}
            cy={y}
            fill="none"
            stroke={accent}
            animate={{
              r: reducedMotion ? 8 : [4, 14],
              opacity: reducedMotion ? 0.5 : [0.8, 0],
            }}
            transition={{
              duration: 2,
              delay: index * 0.4,
              repeat: reducedMotion ? 0 : Infinity,
            }}
          />
        </g>
      ))}

      {/* Central tracker */}

      <rect
        x="171"
        y="91"
        width="18"
        height="18"
        rx="4"
        fill="#101014"
        stroke={accent}
      />

      <circle
        cx="180"
        cy="100"
        r="3"
        fill={accent}
      />

      <text
        x="24"
        y="28"
        fontSize="8"
        fill={accent}
        opacity="0.7"
      >
        BLE + WI-FI
      </text>

      <text
        x="336"
        y="180"
        textAnchor="end"
        fontSize="8"
        fill={accent}
        opacity="0.7"
      >
        SIGNAL TRACKING
      </text>
    </svg>
  );
}

/* ========================================
   AGENT CHARLIE
======================================== */

function CharlieVisual({
  accent,
  reducedMotion,
}: VisualProps) {
  const nodes = [
    { x: 65, y: 45, label: "VOICE" },
    { x: 295, y: 45, label: "BROWSER" },
    { x: 65, y: 155, label: "DESKTOP" },
    { x: 295, y: 155, label: "PLANNER" },
  ];

  return (
    <svg viewBox="0 0 360 200" className="h-full w-full">
      {nodes.map((node, index) => (
        <g key={node.label}>
          {/* Connections */}

          <line
            x1="180"
            y1="100"
            x2={node.x}
            y2={node.y}
            stroke={accent}
            strokeOpacity="0.3"
            strokeDasharray="4 5"
          />

          {/* Data pulses */}

          <motion.circle
            r="3"
            fill={accent}
            animate={{
              cx: reducedMotion
                ? (180 + node.x) / 2
                : [180, node.x],
              cy: reducedMotion
                ? (100 + node.y) / 2
                : [100, node.y],
            }}
            transition={{
              duration: 2,
              delay: index * 0.35,
              repeat: reducedMotion ? 0 : Infinity,
              ease: "linear",
            }}
          />

          {/* Tool node */}

          <rect
            x={node.x - 36}
            y={node.y - 16}
            width="72"
            height="32"
            rx="7"
            fill="#14141D"
            stroke={accent}
            strokeOpacity="0.5"
          />

          <text
            x={node.x}
            y={node.y + 3}
            textAnchor="middle"
            fontSize="8"
            fill={accent}
          >
            {node.label}
          </text>
        </g>
      ))}

      {/* Central AI agent */}

      <motion.circle
        cx="180"
        cy="100"
        r="40"
        fill={`${accent}10`}
        stroke={accent}
        animate={{
          strokeOpacity: reducedMotion
            ? 0.6
            : [0.3, 0.9, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: reducedMotion ? 0 : Infinity,
        }}
      />

      <circle
        cx="180"
        cy="100"
        r="29"
        fill={`${accent}15`}
        stroke={accent}
        strokeOpacity="0.5"
      />

      <text
        x="180"
        y="98"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill={accent}
      >
        CHARLIE
      </text>

      <text
        x="180"
        y="112"
        textAnchor="middle"
        fontSize="7"
        fill={accent}
        opacity="0.6"
      >
        AI AGENT
      </text>
    </svg>
  );
}

/* ========================================
   LANGGRAPH CHATBOT
======================================== */

function LangGraphVisual({
  accent,
  reducedMotion,
}: VisualProps) {
  const nodes = [
    { x: 180, y: 25, label: "INPUT" },
    { x: 180, y: 80, label: "CONTEXT" },
    { x: 90, y: 130, label: "STATE" },
    { x: 270, y: 130, label: "REASONING" },
    { x: 180, y: 175, label: "RESPONSE" },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
  ];

  return (
    <svg viewBox="0 0 360 200" className="h-full w-full">
      {edges.map(([from, to], index) => {
        const start = nodes[from];
        const end = nodes[to];

        return (
          <g key={index}>
            <line
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke={accent}
              strokeOpacity="0.35"
            />

            <motion.circle
              r="2.5"
              fill={accent}
              animate={{
                cx: reducedMotion
                  ? (start.x + end.x) / 2
                  : [start.x, end.x],
                cy: reducedMotion
                  ? (start.y + end.y) / 2
                  : [start.y, end.y],
              }}
              transition={{
                duration: 1.8,
                delay: index * 0.3,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "linear",
              }}
            />
          </g>
        );
      })}

      {nodes.map((node) => (
        <g key={node.label}>
          <rect
            x={node.x - 42}
            y={node.y - 12}
            width="84"
            height="24"
            rx="6"
            fill="#10191A"
            stroke={accent}
            strokeOpacity="0.5"
          />

          <text
            x={node.x}
            y={node.y + 3}
            textAnchor="middle"
            fontSize="8"
            fill={accent}
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ========================================
   OPENCV GESTURE TRACKING
======================================== */

function OpenCVVisual({
  accent,
  reducedMotion,
}: VisualProps) {
  const points = [
    [180, 166],
    [151, 140],
    [132, 116],
    [119, 96],
    [110, 77],
    [154, 110],
    [148, 76],
    [144, 49],
    [141, 29],
    [180, 105],
    [180, 66],
    [180, 39],
    [180, 18],
    [204, 110],
    [211, 76],
    [215, 52],
    [219, 33],
    [225, 124],
    [239, 100],
    [247, 81],
    [252, 65],
  ];

  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17],
  ];

  return (
    <svg viewBox="0 0 360 200" className="h-full w-full">
      {/* Detection boundary */}

      <rect
        x="85"
        y="10"
        width="190"
        height="180"
        rx="8"
        fill={`${accent}04`}
        stroke={accent}
        strokeOpacity="0.25"
        strokeDasharray="5 5"
      />

      {/* Hand landmarks */}

      <motion.g
        style={{
          transformOrigin: "180px 166px",
        }}
        animate={{
          rotate: reducedMotion ? 0 : [-5, 5, -5],
        }}
        transition={{
          duration: 5,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {connections.map(([from, to], index) => (
          <line
            key={index}
            x1={points[from][0]}
            y1={points[from][1]}
            x2={points[to][0]}
            y2={points[to][1]}
            stroke={accent}
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
        ))}

        {points.map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="3.5"
            fill={accent}
          />
        ))}
      </motion.g>

      {/* Scanning line */}

      <motion.line
        x1="85"
        x2="275"
        stroke={accent}
        strokeOpacity="0.4"
        animate={{
          y1: reducedMotion ? 100 : [10, 190, 10],
          y2: reducedMotion ? 100 : [10, 190, 10],
        }}
        transition={{
          duration: 5,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "linear",
        }}
      />

      <text
        x="15"
        y="25"
        fontSize="8"
        fill={accent}
      >
        TRACKING
      </text>

      <text
        x="345"
        y="185"
        textAnchor="end"
        fontSize="8"
        fill={accent}
      >
        21 LANDMARKS
      </text>
    </svg>
  );
}

/* ========================================
   MAIN PROJECT VISUAL
======================================== */

export default function ProjectVisual({
  project,
}: {
  project: Project;
}) {
  const reducedMotion = Boolean(useReducedMotion());

  const props = {
    accent: project.accent,
    reducedMotion,
  };

  function renderVisual() {
    switch (project.id) {
      case "text-to-video":
        return <TextToVideoVisual {...props} />;

      case "assetguard-ai":
        return <AssetGuardVisual {...props} />;

      case "agent-charlie":
        return <CharlieVisual {...props} />;

      case "langgraph-chatbot":
        return <LangGraphVisual {...props} />;

      case "opencv-gesture-systems":
        return <OpenCVVisual {...props} />;

      default:
        return null;
    }
  }

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none relative
        h-[220px] overflow-hidden
        rounded-xl border bg-[#09090D]
        sm:h-[250px]
      "
      style={{
        borderColor: `${project.accent}15`,
      }}
    >
      {/* Background grid */}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(${project.accent} 1px, transparent 1px),
            linear-gradient(90deg, ${project.accent} 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient glow */}

      <div
        className="
          absolute left-1/2 top-1/2
          h-40 w-40 -translate-x-1/2
          -translate-y-1/2 rounded-full
          blur-[70px]
        "
        style={{
          backgroundColor: `${project.accent}15`,
        }}
      />

      <div className="relative h-full w-full p-5">
        {renderVisual()}
      </div>
    </div>
  );
}