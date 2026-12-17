"use client";

import { useEffect } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { useChatbotStore } from "../../stores/chatbot_store";

import ChatbotLauncher from "./chatbot_launcher";
import ChatbotPanel from "./chatbot_panel";

export default function ChatbotWidget() {
  const isOpen = useChatbotStore(
    (state) => state.isOpen
  );

  const closeChat = useChatbotStore(
    (state) => state.closeChat
  );

  const reducedMotion = useReducedMotion();

  /* Escape keyboard support */

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeChat();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen, closeChat]);

  return (
    <div
      className="
        pointer-events-none fixed
        bottom-[max(1rem,env(safe-area-inset-bottom))]
        right-[max(1rem,env(safe-area-inset-right))]
        z-[90] flex flex-col
        items-end gap-4
        md:bottom-6 md:right-6
      "
    >

      {/* Expandable chatbot panel */}

      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="portfolio-chatbot-panel"
            role="region"
            aria-labelledby="chatbot-title"
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 20,
              scale: reducedMotion ? 1 : 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: reducedMotion ? 0 : 15,
              scale: reducedMotion ? 1 : 0.95,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              pointer-events-auto
              h-[560px]
              max-h-[calc(100dvh-8rem)]
              w-[calc(100vw-2rem)]
              max-w-[400px]
              origin-bottom-right
              overflow-hidden rounded-2xl
              border border-[#C0D4E8]/20
              bg-[#101014]
              shadow-[0_15px_80px_rgba(0,0,0,0.6)]
            "
          >

            <ChatbotPanel />

          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating launcher */}

      <div className="pointer-events-auto">
        <ChatbotLauncher />
      </div>

    </div>
  );
}