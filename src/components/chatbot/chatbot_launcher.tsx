"use client";

import { motion, useReducedMotion } from "motion/react";

import { useChatbotStore } from "../../stores/chatbot_store";

/* ========================================
   AI ASSISTANT ICON
======================================== */

function AssistantIcon() {
  return (
    <svg
      width="29"
      height="29"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 3L19.5 12.5L29 16L19.5 19.5L16 29L12.5 19.5L3 16L12.5 12.5L16 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      <circle
        cx="16"
        cy="16"
        r="3"
        fill="currentColor"
      />

      <path
        d="M25 3V9M22 6H28"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ========================================
   CLOSE ICON
======================================== */

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

/* ========================================
   FLOATING CHATBOT LAUNCHER
======================================== */

export default function ChatbotLauncher() {
  const isOpen = useChatbotStore(
    (state) => state.isOpen
  );

  const toggleChat = useChatbotStore(
    (state) => state.toggleChat
  );

  const reducedMotion = useReducedMotion();

  return (
    <div className="group relative">

      {/* Hover tooltip */}

      {!isOpen && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            right-full top-1/2 mr-4
            hidden -translate-y-1/2
            whitespace-nowrap rounded-lg
            border border-white/10
            bg-[#101014]/95 px-4 py-2.5
            text-xs font-medium text-white/80
            opacity-0 backdrop-blur-xl
            transition-opacity duration-300
            group-hover:opacity-100
            group-focus-within:opacity-100
            md:block
          "
        >
          Ask about me
        </div>
      )}

      {/* Ambient illumination */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-0 rounded-full
          bg-[#C0D4E8]/20 blur-xl
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Main launcher button */}

      <motion.button
        type="button"
        onClick={toggleChat}
        aria-label={
          isOpen
            ? "Close AI assistant"
            : "Open Abhi's AI assistant"
        }
        aria-expanded={isOpen}
        aria-controls="portfolio-chatbot-panel"
        whileHover={
          reducedMotion
            ? undefined
            : { scale: 1.08 }
        }
        whileTap={
          reducedMotion
            ? undefined
            : { scale: 0.95 }
        }
        transition={{
          duration: reducedMotion ? 0 : 0.2,
        }}
        className="
          relative flex h-14 w-14
          items-center justify-center
          rounded-full border
          border-[#C0D4E8]/35
          bg-[#10141C]/95
          text-[#C0D4E8]
          shadow-[0_0_25px_rgba(192,212,232,0.15)]
          backdrop-blur-xl
          transition-colors duration-300
          hover:border-[#C0D4E8]/70
          hover:bg-[#192330]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#C0D4E8]
          md:h-16 md:w-16
        "
      >

        <motion.span
          key={isOpen ? "close" : "assistant"}
          initial={{
            opacity: 0,
            rotate: reducedMotion ? 0 : -30,
          }}
          animate={{
            opacity: 1,
            rotate: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.2,
          }}
          className="flex items-center justify-center"
        >
          {isOpen ? (
            <CloseIcon />
          ) : (
            <AssistantIcon />
          )}
        </motion.span>

      </motion.button>

    </div>
  );
}