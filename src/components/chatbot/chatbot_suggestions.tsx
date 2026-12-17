"use client";

import { CONTACT } from "../../data/contact";

interface ChatbotSuggestionsProps {
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export default function ChatbotSuggestions({
  onSelect,
  disabled = false,
}: ChatbotSuggestionsProps) {
  return (
    <div className="pl-9">

      <p
        className="
          mb-3 text-[10px] uppercase
          tracking-[0.15em] text-white/40
        "
      >
        Suggested Questions
      </p>

      <div className="flex flex-wrap gap-2">

        {CONTACT.assistant.suggestedQuestions.map(
          (suggestion) => (
            <button
              key={suggestion.id}
              type="button"
              disabled={disabled}
              onClick={() =>
                onSelect(suggestion.question)
              }
              className="
                rounded-lg border
                border-[#C0D4E8]/15
                bg-[#C0D4E8]/[0.04]
                px-3 py-2 text-[11px]
                text-[#C0D4E8]
                transition-colors duration-200
                hover:border-[#C0D4E8]/40
                hover:bg-[#C0D4E8]/10
                disabled:cursor-not-allowed
                disabled:opacity-40
                focus-visible:outline-2
                focus-visible:outline-[#C0D4E8]
              "
            >
              {suggestion.label}
            </button>
          )
        )}

      </div>
    </div>
  );
}