"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

import { useChatbotStore } from "../../stores/chatbot_store";

import ChatbotSuggestions from "./chatbot_suggestions";
import ChatbotError from "./chatbot_error";

interface ChatbotMessagesProps {
  onSend: (message: string) => void;
}

export default function ChatbotMessages({
  onSend,
}: ChatbotMessagesProps) {
  const messages = useChatbotStore(
    (state) => state.messages
  );

  const status = useChatbotStore(
    (state) => state.status
  );

  const error = useChatbotStore(
    (state) => state.error
  );

  const reducedMotion = useReducedMotion();

  const scrollRef = useRef<HTMLDivElement>(null);

  const isLoading = status === "loading";

  const showSuggestions =
    messages.length === 1 &&
    messages[0].id === "welcome-message";

  /* Automatically scroll to the latest message */

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }, [messages, status, error, reducedMotion]);

  return (
    <div
      ref={scrollRef}
      role="log"
      aria-label="Chat conversation"
      aria-live="polite"
      className="
        min-h-0 flex-1 space-y-5
        overflow-y-auto overscroll-contain
        px-4 py-5 touch-pan-y
        [scrollbar-width:thin]
        [scrollbar-color:#334155_transparent]
      "
    >

      {/* Conversation messages */}

      {messages.map((message) => (
        <div
          key={message.id}
          className={`
            flex items-start gap-2.5
            ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }
          `}
        >

          {message.role === "assistant" && (
            <div
              aria-hidden="true"
              className="
                flex h-7 w-7 shrink-0
                items-center justify-center
                rounded-lg border
                border-[#C0D4E8]/15
                bg-[#C0D4E8]/10
                text-sm text-[#C0D4E8]
              "
            >
              ✦
            </div>
          )}

          <div
            className={`
              max-w-[88%] rounded-2xl
              px-4 py-3 text-[13px]
              leading-7 whitespace-pre-wrap
              [overflow-wrap:anywhere]
              ${
                message.role === "user"
                  ? `
                    rounded-tr-sm
                    bg-[#C0D4E8]
                    text-[#10141C]
                  `
                  : `
                    rounded-tl-sm
                    border border-white/[0.07]
                    bg-white/[0.04]
                    text-white/80
                  `
              }
            `}
          >
            <span className="sr-only">
              {message.role === "user"
                ? "You: "
                : "Assistant: "}
            </span>

            {message.content}
          </div>

        </div>
      ))}

      {/* Suggested questions */}

      {showSuggestions && (
        <ChatbotSuggestions
          onSelect={onSend}
          disabled={isLoading}
        />
      )}

      {/* Thinking indicator */}

      {isLoading && (
        <div
          role="status"
          className="flex items-start gap-2.5"
        >

          <div
            aria-hidden="true"
            className="
              flex h-7 w-7 shrink-0
              items-center justify-center
              rounded-lg bg-[#C0D4E8]/10
              text-[#C0D4E8]
            "
          >
            ✦
          </div>

          <div
            className="
              flex items-center gap-3
              rounded-xl border border-white/[0.07]
              bg-white/[0.04] px-4 py-3
            "
          >

            <div
              aria-hidden="true"
              className="flex items-center gap-1"
            >
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className="
                    h-1.5 w-1.5 rounded-full
                    bg-[#C0D4E8]
                    motion-safe:animate-pulse
                  "
                  style={{
                    animationDelay: `${index * 150}ms`,
                  }}
                />
              ))}
            </div>

            <span className="text-xs text-white/50">
              Thinking...
            </span>

          </div>
        </div>
      )}

      {/* API and network errors */}

      <ChatbotError />

    </div>
  );
}