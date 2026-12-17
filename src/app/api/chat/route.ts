import { NextRequest } from "next/server";

import {
  generateAIResponse,
  isAIProviderConfigured,
} from "../../../lib/chatbot/ai_provider";

import {
  checkInputGuardrails,
  GUARDRAIL_RESPONSES,
} from "../../../lib/chatbot/guardrails";

import {
  validateChatRequest,
} from "../../../lib/chatbot/validation";

import {
  createSuccessResponse,
  createErrorResponse,
  createUnavailableResponse,
  createInvalidRequestResponse,
  createInternalErrorResponse,
} from "../../../lib/chatbot/error_handler";

import {
  acquireChatRateLimit,
  releaseChatRateLimit,
} from "../../../lib/chatbot/rate_limiter";

/* ========================================
   REQUEST SIZE LIMIT
======================================== */

const MAX_REQUEST_BODY_BYTES = 256 * 1024;

/* ========================================
   REQUEST BODY RESULT
======================================== */

type RequestBodyResult =
  | {
      success: true;
      data: unknown;
    }
  | {
      success: false;
      message: string;
    };

/* ========================================
   VALIDATE CONTENT TYPE
======================================== */

function hasValidContentType(
  request: NextRequest
): boolean {
  const contentType =
    request.headers.get("content-type");

  if (!contentType) {
    return false;
  }

  return (
    contentType
      .split(";")[0]
      .trim()
      .toLowerCase() === "application/json"
  );
}

/* ========================================
   READ REQUEST BODY SAFELY
======================================== */

async function readRequestBody(
  request: NextRequest
): Promise<RequestBodyResult> {
  const contentLength =
    request.headers.get("content-length");

  if (contentLength !== null) {
    const declaredLength =
      Number(contentLength);

    if (
      !Number.isSafeInteger(declaredLength) ||
      declaredLength < 0 ||
      declaredLength > MAX_REQUEST_BODY_BYTES
    ) {
      return {
        success: false,
        message: "Request exceeds the allowed size.",
      };
    }
  }

  if (!request.body) {
    return {
      success: false,
      message: "Request body is missing.",
    };
  }

  const reader = request.body.getReader();

  const decoder = new TextDecoder("utf-8", {
    fatal: true,
  });

  let totalBytes = 0;
  let body = "";

  try {
    while (true) {
      const { done, value } =
        await reader.read();

      if (done) {
        break;
      }

      totalBytes += value.byteLength;

      if (
        totalBytes > MAX_REQUEST_BODY_BYTES
      ) {
        await reader.cancel().catch(() => {});

        return {
          success: false,
          message: "Request exceeds the allowed size.",
        };
      }

      body += decoder.decode(value, {
        stream: true,
      });
    }

    body += decoder.decode();

    if (!body.trim()) {
      return {
        success: false,
        message: "Request body is empty.",
      };
    }

    const data: unknown = JSON.parse(body);

    return {
      success: true,
      data,
    };

  } catch {
    await reader.cancel().catch(() => {});

    return {
      success: false,
      message: "Invalid JSON request.",
    };

  } finally {
    reader.releaseLock();
  }
}

/* ========================================
   SAME-ORIGIN REQUEST CHECK
======================================== */

function isAllowedOrigin(
  request: NextRequest
): boolean {
  const fetchSite =
    request.headers.get("sec-fetch-site");

  if (fetchSite === "cross-site") {
    return false;
  }

  const origin =
    request.headers.get("origin");

  if (!origin) {
    return true;
  }

  try {
    return (
      new URL(origin).origin ===
      request.nextUrl.origin
    );

  } catch {
    return false;
  }
}

/* ========================================
   CHATBOT API ENDPOINT
======================================== */

export async function POST(
  request: NextRequest
) {
  try {
    /* ========================================
       1. VALIDATE REQUEST ORIGIN
    ======================================== */

    if (!isAllowedOrigin(request)) {
      return createInvalidRequestResponse(
        "Request origin is not allowed."
      );
    }

    /* ========================================
       2. VALIDATE CONTENT TYPE
    ======================================== */

    if (!hasValidContentType(request)) {
      return createInvalidRequestResponse(
        "Content type must be application/json."
      );
    }

    /* ========================================
       3. CHECK PROVIDER CONFIGURATION
    ======================================== */

    if (!isAIProviderConfigured()) {
      return createUnavailableResponse();
    }

    /* ========================================
       4. READ REQUEST BODY
    ======================================== */

    const bodyResult =
      await readRequestBody(request);

    if (!bodyResult.success) {
      return createInvalidRequestResponse(
        bodyResult.message
      );
    }

    /* ========================================
       5. VALIDATE REQUEST STRUCTURE
    ======================================== */

    const validation =
      validateChatRequest(bodyResult.data);

    if (!validation.valid) {
      return createErrorResponse(
        validation.error
      );
    }

    const chatRequest = validation.data;

    /* ========================================
       6. APPLY INPUT GUARDRAILS
    ======================================== */

    const guardrail =
      checkInputGuardrails(
        chatRequest.message
      );

    if (!guardrail.allowed) {
      if (
        guardrail.reason === "INVALID_MESSAGE"
      ) {
        return createInvalidRequestResponse(
          GUARDRAIL_RESPONSES.INVALID_MESSAGE
        );
      }

      if (
        guardrail.reason === "MESSAGE_TOO_LONG"
      ) {
        return createErrorResponse({
          code: "MESSAGE_TOO_LONG",

          message:
            GUARDRAIL_RESPONSES.MESSAGE_TOO_LONG,

          retryable: false,
        });
      }

      return createSuccessResponse(
        guardrail.response
      );
    }

    /* ========================================
       7. ACQUIRE RATE LIMIT PERMISSION
    ======================================== */

    const rateLimit =
      await acquireChatRateLimit(request);

    if (!rateLimit.allowed) {
      if (
        rateLimit.reason === "VISITOR_LIMIT" ||
        rateLimit.reason === "VISITOR_BUSY"
      ) {
        const response =
          createErrorResponse({
            code: "RATE_LIMITED",

            message:
              GUARDRAIL_RESPONSES.RATE_LIMITED,

            retryable: true,
          });

        response.headers.set(
          "Retry-After",
          String(rateLimit.retryAfter)
        );

        return response;
      }

      const response =
        createUnavailableResponse();

      response.headers.set(
        "Retry-After",
        String(rateLimit.retryAfter)
      );

      return response;
    }

    /* ========================================
       8. GENERATE AI RESPONSE
    ======================================== */

    try {
      const aiResponse =
        await generateAIResponse(
          chatRequest,
          request.signal
        );

      /* ========================================
         9. HANDLE PROVIDER FAILURE
      ======================================== */

      if (!aiResponse.success) {
        return createErrorResponse(
          aiResponse.error
        );
      }

      /* ========================================
         10. RETURN ASSISTANT RESPONSE
      ======================================== */

      return createSuccessResponse(
        aiResponse.message
      );

    } finally {
      await releaseChatRateLimit(
        rateLimit.lease
      );
    }

  } catch {
    console.error("[Portfolio AI]", {
      event: "CHAT_ROUTE_FAILURE",
    });

    return createInternalErrorResponse();
  }
}