import "server-only";

import type {
  ChatRequest,
  ChatApiMessage,
  ChatbotError,
} from "../../types/chatbot";

import {
  CHATBOT_LIMITS,
  GUARDRAIL_RESPONSES,
  normalizeMessage,
} from "./guardrails";

/* ========================================
   VALIDATION RESULT
======================================== */

export type ChatValidationResult =
  | {
      valid: true;
      data: ChatRequest;
    }
  | {
      valid: false;
      error: ChatbotError;
    };

/* ========================================
   INVALID REQUEST HELPER
======================================== */

function invalidRequest(
  message: string =
    GUARDRAIL_RESPONSES.INVALID_MESSAGE
): ChatValidationResult {
  return {
    valid: false,

    error: {
      code: "INVALID_REQUEST",
      message,
      retryable: false,
    },
  };
}

/* ========================================
   OBJECT VALIDATION
======================================== */

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

/* ========================================
   VALIDATE CHAT REQUEST
======================================== */

export function validateChatRequest(
  body: unknown
): ChatValidationResult {
  if (!isRecord(body)) {
    return invalidRequest();
  }

  /* Reject unexpected top-level fields */

  const allowedFields = [
    "message",
    "history",
  ];

  if (
    Object.keys(body).some(
      (key) => !allowedFields.includes(key)
    )
  ) {
    return invalidRequest();
  }

  /* Validate current message */

  if (typeof body.message !== "string") {
    return invalidRequest();
  }

  if (
    body.message.length >
    CHATBOT_LIMITS.MAX_MESSAGE_LENGTH
  ) {
    return {
      valid: false,

      error: {
        code: "MESSAGE_TOO_LONG",

        message:
          GUARDRAIL_RESPONSES.MESSAGE_TOO_LONG,

        retryable: false,
      },
    };
  }

  const message =
    normalizeMessage(body.message);

  if (!message) {
    return invalidRequest();
  }

  if (
    message.length >
    CHATBOT_LIMITS.MAX_MESSAGE_LENGTH
  ) {
    return {
      valid: false,

      error: {
        code: "MESSAGE_TOO_LONG",

        message:
          GUARDRAIL_RESPONSES.MESSAGE_TOO_LONG,

        retryable: false,
      },
    };
  }

  /* Validate conversation history */

  if (!Array.isArray(body.history)) {
    return invalidRequest(
      "Invalid conversation history."
    );
  }

  if (
    body.history.length >
    CHATBOT_LIMITS.MAX_HISTORY_MESSAGES
  ) {
    return invalidRequest(
      "Conversation history exceeds the allowed limit."
    );
  }

  const history: ChatApiMessage[] = [];

  let totalHistoryLength = 0;

  for (const entry of body.history) {
    if (!isRecord(entry)) {
      return invalidRequest(
        "Invalid conversation history."
      );
    }

    /* Reject unexpected history fields */

    if (
      Object.keys(entry).some(
        (key) =>
          key !== "role" &&
          key !== "content"
      )
    ) {
      return invalidRequest(
        "Invalid conversation history."
      );
    }

    /* Only allow visitor and assistant roles */

    if (
      entry.role !== "user" &&
      entry.role !== "assistant"
    ) {
      return invalidRequest(
        "Invalid conversation role."
      );
    }

    if (
      typeof entry.content !== "string"
    ) {
      return invalidRequest(
        "Invalid conversation content."
      );
    }

    const maximumLength =
      entry.role === "user"
        ? CHATBOT_LIMITS.MAX_MESSAGE_LENGTH
        : CHATBOT_LIMITS.MAX_HISTORY_MESSAGE_LENGTH;

    if (
      entry.content.length >
      maximumLength
    ) {
      return invalidRequest(
        "Conversation message exceeds the allowed limit."
      );
    }

    const content =
      normalizeMessage(entry.content);

    if (
      !content ||
      content.length > maximumLength
    ) {
      return invalidRequest(
        "Invalid conversation content."
      );
    }

    totalHistoryLength += content.length;

    if (
      totalHistoryLength >
      CHATBOT_LIMITS.MAX_HISTORY_TOTAL_LENGTH
    ) {
      return invalidRequest(
        "Conversation history exceeds the allowed size."
      );
    }

    history.push({
      role: entry.role,
      content,
    });
  }

  /* Return validated request */

  return {
    valid: true,

    data: {
      message,
      history,
    },
  };
}