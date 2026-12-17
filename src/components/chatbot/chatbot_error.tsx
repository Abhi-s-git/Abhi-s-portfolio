"use client";

import Link from "next/link";
import { useChatbotStore } from "../../stores/chatbot_store";

export default function ChatbotError() {
  const error = useChatbotStore(
    (state) => state.error
  );

  const clearError = useChatbotStore(
    (state) => state.clearError
  );

  const closeChat = useChatbotStore(
    (state) => state.closeChat
  );

  if (!error) return null;

  const unavailable =
    error.code === "SERVICE_UNAVAILABLE";

  return (
    <div
      role="alert"
      className="
        relative rounded-xl border
        border-amber-400/15
        bg-amber-400/[0.04] p-4
      "
    >
      <div className="flex items-start gap-3">

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-amber-400"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v6M12 16v1" />
        </svg>

        <div className="min-w-0 flex-1">

          <p className="text-xs font-medium text-amber-200">
            {error.message}
          </p>

          {unavailable && (
            <>
              <p className="mt-2 text-xs leading-6 text-white/50">
                Please try again later or contact
                Abhi directly.
              </p>

              <Link
                href="/contact"
                onClick={closeChat}
                className="
                  mt-3 inline-block text-xs
                  text-[#C0D4E8] underline
                  underline-offset-4
                "
              >
                Contact Abhi
              </Link>
            </>
          )}

        </div>

        <button
          type="button"
          onClick={clearError}
          aria-label="Dismiss error"
          className="
            shrink-0 rounded p-1
            text-white/40 hover:text-white
          "
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M6 6L18 18M18 6L6 18" />
          </svg>
        </button>

      </div>
    </div>
  );
}