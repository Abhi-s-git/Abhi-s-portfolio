import "server-only";

import { NextResponse } from "next/server";

import type {
  ChatResponse,
  ChatbotError,
  ChatbotErrorCode,
} from "../../types/chatbot";

import { GUARDRAIL_RESPONSES } from "./guardrails";

/* ========================================
   HTTP STATUS MAPPING
======================================== */

const ERROR_STATUS_CODES: Record<
  ChatbotErrorCode,
  number
> = {
  INVALID_REQUEST: 400,

  MESSAGE_TOO_LONG: 400,

  RATE_LIMITED: 429,

  SERVICE_UNAVAILABLE: 503,

  REQUEST_TIMEOUT: 504,

  NETWORK_ERROR: 503,

  INTERNAL_ERROR: 500,
};

/* ========================================
   SAFE RESPONSE HEADERS
======================================== */

const RESPONSE_HEADERS = {
  "Cache-Control": "no-store, private",

  "X-Content-Type-Options": "nosniff",
};

/* ========================================
   CREATE SUCCESS RESPONSE
======================================== */

export function createSuccessResponse(
  message: string
) {
  const response: ChatResponse = {
    success: true,
    message,
  };

  return NextResponse.json(response, {
    status: 200,

    headers: RESPONSE_HEADERS,
  });
}

/* ========================================
   CREATE ERROR RESPONSE
======================================== */

export function createErrorResponse(
  error: ChatbotError
) {
  const response: ChatResponse = {
    success: false,
    error,
  };

  return NextResponse.json(response, {
    status: ERROR_STATUS_CODES[error.code] ?? 500,

    headers: RESPONSE_HEADERS,
  });
}

/* ========================================
   SERVICE UNAVAILABLE
======================================== */

export function createUnavailableResponse() {
  return createErrorResponse({
    code: "SERVICE_UNAVAILABLE",

    message:
      GUARDRAIL_RESPONSES.SERVICE_UNAVAILABLE,

    retryable: true,
  });
}

/* ========================================
   INVALID REQUEST
======================================== */

export function createInvalidRequestResponse(
  message = "Invalid chatbot request."
) {
  return createErrorResponse({
    code: "INVALID_REQUEST",

    message,

    retryable: false,
  });
}

/* ========================================
   INTERNAL SERVER ERROR
======================================== */

export function createInternalErrorResponse() {
  return createErrorResponse({
    code: "INTERNAL_ERROR",

    message:
      GUARDRAIL_RESPONSES.SERVICE_UNAVAILABLE,

    retryable: true,
  });
}