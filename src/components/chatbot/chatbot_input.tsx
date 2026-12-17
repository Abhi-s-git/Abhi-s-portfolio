"use client";

import type { FormEvent } from "react";

import { CONTACT } from "../../data/contact";
import { useChatbotStore } from "../../stores/chatbot_store";

interface ChatbotInputProps {
  onSend: (message: string) => void;
  onCancel: () => void;
}

export default function ChatbotInput({
  onSend,
  onCancel,
}: ChatbotInputProps) {
  const input = useChatbotStore(
    (state) => state.input
  );

  const setInput = useChatbotStore(
    (state) => state.setInput
  );

  const status = useChatbotStore(
    (state) => state.status
  );

  const isLoading = status === "loading";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading || !input.trim()) return;

    onSend(input);
  }

  return (
    <div
      className="
        shrink-0 border-t border-white/[0.08]
        bg-[#10141C] p-4
      "
    >

      <form onSubmit={handleSubmit}>

        <div
          className="
            flex items-end gap-2
            rounded-xl border border-white/10
            bg-white/[0.025] p-2
            transition-colors
            focus-within:border-[#C0D4E8]/35
          "
        >

          <textarea
            rows={1}
            maxLength={1000}
            value={input}
            disabled={isLoading}
            aria-label="Chat message"
            placeholder={CONTACT.assistant.placeholder}
            onChange={(event) =>
              setInput(event.target.value)
            }
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();

                if (!isLoading && input.trim()) {
                  onSend(input);
                }
              }
            }}
            className="
              min-h-10 min-w-0 flex-1
              resize-none bg-transparent
              px-2 py-2.5 text-base
              leading-6 text-white outline-none
              placeholder:text-white/35
              disabled:opacity-50
              md:text-sm
            "
          />

          {isLoading ? (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Stop waiting for response"
              title="Stop response"
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-lg bg-white/10
                text-white transition-colors
                hover:bg-white/15
              "
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect
                  x="6"
                  y="6"
                  width="12"
                  height="12"
                  rx="2"
                />
              </svg>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-lg bg-[#C0D4E8]
                text-[#10141C]
                transition-colors
                hover:bg-white
                disabled:cursor-not-allowed
                disabled:opacity-30
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#C0D4E8]
              "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          )}

        </div>

        <div
          className="
            mt-2 flex items-center
            justify-between gap-3
            text-[10px] text-white/35
          "
        >
          <span>AI-powered portfolio assistant</span>

          <span>{input.length}/1000</span>
        </div>

      </form>

      <p
        className="
          mt-2 text-center text-[10px]
          leading-4 text-white/35
        "
      >
        AI responses may be inaccurate.
        Please avoid sharing sensitive information.
      </p>

    </div>
  );
}