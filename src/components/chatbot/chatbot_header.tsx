"use client";

import { CONTACT } from "../../data/contact";
import { useChatbotStore } from "../../stores/chatbot_store";

export default function ChatbotHeader() {
  const closeChat = useChatbotStore(
    (state) => state.closeChat
  );

  const clearConversation = useChatbotStore(
    (state) => state.clearConversation
  );

  const status = useChatbotStore(
    (state) => state.status
  );

  const isLoading = status === "loading";

  return (
    <header
      className="
        flex shrink-0 items-center gap-3
        border-b border-white/[0.08]
        bg-[#151922] px-4 py-4
      "
    >

      {/* Assistant icon */}

      <div
        aria-hidden="true"
        className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-xl border
          border-[#C0D4E8]/20
          bg-[#C0D4E8]/10
          text-[#C0D4E8]
        "
      >
        <svg
          width="25"
          height="25"
          viewBox="0 0 32 32"
          fill="none"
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
        </svg>
      </div>

      {/* Assistant identity */}

      <div className="min-w-0 flex-1">

        <h2
          id="chatbot-title"
          className="
            text-sm font-semibold
            tracking-tight text-white
          "
        >
          {CONTACT.assistant.name}
        </h2>

        <p className="mt-1 text-[11px] text-white/50">
          {CONTACT.assistant.title}
        </p>

      </div>

      {/* Clear conversation */}

      <button
        type="button"
        onClick={clearConversation}
        disabled={isLoading}
        aria-label="Clear conversation"
        title="Clear conversation"
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center
          rounded-lg text-white/50
          transition-colors
          hover:bg-white/[0.07]
          hover:text-white
          disabled:cursor-not-allowed
          disabled:opacity-30
          focus-visible:outline-2
          focus-visible:outline-[#C0D4E8]
        "
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 1 2.6 6.4" />
          <path d="M3 4v8h8" />
        </svg>
      </button>

      {/* Close panel */}

      <button
        type="button"
        onClick={closeChat}
        aria-label="Close assistant"
        title="Close assistant"
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center
          rounded-lg text-white/50
          transition-colors
          hover:bg-white/[0.07]
          hover:text-white
          focus-visible:outline-2
          focus-visible:outline-[#C0D4E8]
        "
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6L18 18M18 6L6 18" />
        </svg>
      </button>

    </header>
  );
}