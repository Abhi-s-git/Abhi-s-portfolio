import type {
  ChatRequest,
  ChatResponse,
  ChatbotErrorCode,
} from "../../types/chatbot";

const REQUEST_TIMEOUT = 25000;

/* ========================================
   SAFE ERROR MESSAGES
======================================== */

function createErrorResponse(
  code: ChatbotErrorCode,
  message: string,
  retryable = true
): ChatResponse {
  return {
    success: false,
    error: {
      code,
      message,
      retryable,
    },
  };
}

function unavailableResponse(): ChatResponse {
  return createErrorResponse(
    "SERVICE_UNAVAILABLE",
    "Chatbot unavailable right now."
  );
}

/* ========================================
   SEND CHAT REQUEST
======================================== */

export async function sendChatRequest(
  request: ChatRequest,
  signal?: AbortSignal
): Promise<ChatResponse> {
  const controller = new AbortController();

  let timedOut = false;

  function handleCancellation() {
    controller.abort();
  }

  if (signal?.aborted) {
    controller.abort();
  }

  signal?.addEventListener(
    "abort",
    handleCancellation,
    { once: true }
  );

  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(request),

      signal: controller.signal,

      cache: "no-store",
    });

    /* Rate limit */

    if (response.status === 429) {
      return createErrorResponse(
        "RATE_LIMITED",
        "Too many requests. Please try again shortly."
      );
    }

    /* Timeout */

    if (
      response.status === 408 ||
      response.status === 504
    ) {
      return createErrorResponse(
        "REQUEST_TIMEOUT",
        "Response timed out. Please try again."
      );
    }

    /* Backend or provider unavailable */

    if (
      response.status === 401 ||
      response.status === 403 ||
      response.status === 404 ||
      response.status >= 500
    ) {
      return unavailableResponse();
    }

    /* Invalid request */

    if (!response.ok) {
      return createErrorResponse(
        "INVALID_REQUEST",
        "Unable to process this message.",
        false
      );
    }

    /* Validate successful response */

    const data: unknown = await response.json();

    if (
      typeof data === "object" &&
      data !== null &&
      "success" in data &&
      data.success === true &&
      "message" in data &&
      typeof data.message === "string" &&
      data.message.trim().length > 0 &&
      data.message.length <= 12000
    ) {
      return {
        success: true,
        message: data.message.trim(),
      };
    }

    return unavailableResponse();

  } catch {
    if (timedOut) {
      return createErrorResponse(
        "REQUEST_TIMEOUT",
        "Response timed out. Please try again."
      );
    }

    if (signal?.aborted) {
      throw new DOMException(
        "Request cancelled",
        "AbortError"
      );
    }

    return createErrorResponse(
      "NETWORK_ERROR",
      "Unable to connect. Please try again."
    );

  } finally {
    clearTimeout(timeout);

    signal?.removeEventListener(
      "abort",
      handleCancellation
    );
  }
}