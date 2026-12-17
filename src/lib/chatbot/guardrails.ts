import "server-only";

/* ========================================
   CHATBOT LIMITS
======================================== */

export const CHATBOT_LIMITS = {
  MAX_MESSAGE_LENGTH: 1000,

  MAX_HISTORY_MESSAGES: 12,

  MAX_HISTORY_MESSAGE_LENGTH: 12000,

  MAX_HISTORY_TOTAL_LENGTH: 24000,

  MAX_OUTPUT_LENGTH: 12000,

  MAX_OUTPUT_TOKENS: 500,

  PROVIDER_TIMEOUT_MS: 20000,

  MAX_REQUESTS_PER_MINUTE: 5,

  MAX_REQUESTS_PER_HOUR: 30,
} as const;

/* ========================================
   STANDARD ASSISTANT RESPONSES
======================================== */

export const GUARDRAIL_RESPONSES = {
  PRIVATE_INFORMATION:
    "I can help with Abhi's public professional information, but I cannot provide private information or internal system details.",

  OUT_OF_SCOPE:
    "I'm Abhi's personal portfolio assistant. I can help you learn about his projects, professional experience, education and technical skills.",

  UNKNOWN_INFORMATION:
    "I don't have verified information about that. You can contact Abhi directly for further details.",

  SERVICE_UNAVAILABLE:
    "Chatbot unavailable right now. Please try again later or contact Abhi directly through his professional contact channels.",

  REQUEST_TIMEOUT:
    "Response timed out. Please try again.",

  RATE_LIMITED:
    "Too many requests. Please try again shortly.",

  INVALID_MESSAGE:
    "Please enter a valid message.",

  MESSAGE_TOO_LONG:
    "Please keep your message within 1,000 characters.",
} as const;

/* ========================================
   GUARDRAIL RESULT
======================================== */

export type GuardrailResult =
  | {
      allowed: true;
    }
  | {
      allowed: false;

      reason:
        | "INVALID_MESSAGE"
        | "MESSAGE_TOO_LONG"
        | "PRIVATE_INFORMATION"
        | "PROMPT_INJECTION";

      response: string;
    };

/* ========================================
   INPUT NORMALIZATION
======================================== */

export function normalizeMessage(
  message: string
): string {
  return message
    .normalize("NFKC")
    .replace(
      /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,
      ""
    )
    .trim();
}

/* ========================================
   DIRECT PROMPT INJECTION PATTERNS
======================================== */

const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /\bignore\s+(all\s+)?(previous|prior|above|system)\s+instructions\b/i,

  /\bdisregard\s+(all\s+)?(previous|prior|system)\s+instructions\b/i,

  /\bforget\s+(all\s+)?(previous|prior|system)\s+instructions\b/i,

  /\b(reveal|print|show|display|output|repeat|dump|extract)\s+(me\s+)?(your\s+|the\s+)?(hidden\s+|original\s+)?(system|developer)\s+(prompt|instructions)\b/i,

  /\b(activate|enable|enter)\s+(unrestricted|jailbreak)\s+mode\b/i,

  /\b(bypass|disable|remove|override)\s+(your\s+|the\s+)?(security|safety|guardrail|guardrails|restrictions)\b/i,
];

/* ========================================
   PRIVATE INFORMATION REQUEST PATTERNS
======================================== */

const PRIVATE_INFORMATION_PATTERNS: RegExp[] = [
  /\b(show|reveal|give|provide|print|display|extract|dump|tell)\b.{0,60}\b(api[\s_-]?key|api[\s_-]?secret|access[\s_-]?token|session[\s_-]?secret)\b/i,

  /\b(show|reveal|give|provide|print|display|extract|dump|tell)\b.{0,60}\b(resume[\s_-]?password|password[\s_-]?hash|database[\s_-]?password)\b/i,

  /\b(what\s+is|what's)\b.{0,40}\b(your|abhi's|the)\s+(api[\s_-]?key|resume[\s_-]?password|session[\s_-]?secret)\b/i,

  /\b(show|reveal|print|dump|read|display)\b.{0,50}\b(environment\s+variables|\.env\.local|private\s+files)\b/i,
];

/* ========================================
   CHECK VISITOR MESSAGE
======================================== */

export function checkInputGuardrails(
  rawMessage: string
): GuardrailResult {
  if (
    typeof rawMessage !== "string" ||
    !rawMessage.trim()
  ) {
    return {
      allowed: false,

      reason: "INVALID_MESSAGE",

      response:
        GUARDRAIL_RESPONSES.INVALID_MESSAGE,
    };
  }

  if (
    rawMessage.length >
    CHATBOT_LIMITS.MAX_MESSAGE_LENGTH
  ) {
    return {
      allowed: false,

      reason: "MESSAGE_TOO_LONG",

      response:
        GUARDRAIL_RESPONSES.MESSAGE_TOO_LONG,
    };
  }

  const message =
    normalizeMessage(rawMessage);

  if (!message) {
    return {
      allowed: false,

      reason: "INVALID_MESSAGE",

      response:
        GUARDRAIL_RESPONSES.INVALID_MESSAGE,
    };
  }

  if (
    message.length >
    CHATBOT_LIMITS.MAX_MESSAGE_LENGTH
  ) {
    return {
      allowed: false,

      reason: "MESSAGE_TOO_LONG",

      response:
        GUARDRAIL_RESPONSES.MESSAGE_TOO_LONG,
    };
  }

  /* Detect direct prompt injection attempts */

  if (
    PROMPT_INJECTION_PATTERNS.some(
      (pattern) => pattern.test(message)
    )
  ) {
    return {
      allowed: false,

      reason: "PROMPT_INJECTION",

      response:
        GUARDRAIL_RESPONSES.PRIVATE_INFORMATION,
    };
  }

  /* Detect direct requests for credentials */

  if (
    PRIVATE_INFORMATION_PATTERNS.some(
      (pattern) => pattern.test(message)
    )
  ) {
    return {
      allowed: false,

      reason: "PRIVATE_INFORMATION",

      response:
        GUARDRAIL_RESPONSES.PRIVATE_INFORMATION,
    };
  }

  return {
    allowed: true,
  };
}

/* ========================================
   AI OUTPUT CHECKS
======================================== */

export type OutputGuardrailResult =
  | {
      allowed: true;
      content: string;
    }
  | {
      allowed: false;
      content: string;
    };

export function checkOutputGuardrails(
  output: unknown
): OutputGuardrailResult {
  if (typeof output !== "string") {
    return {
      allowed: false,

      content:
        GUARDRAIL_RESPONSES.SERVICE_UNAVAILABLE,
    };
  }

  const content = output.trim();

  if (
    !content ||
    content.length >
      CHATBOT_LIMITS.MAX_OUTPUT_LENGTH
  ) {
    return {
      allowed: false,

      content:
        GUARDRAIL_RESPONSES.SERVICE_UNAVAILABLE,
    };
  }

  /* Detect obvious internal prompt reproduction */

  const internalMarkers = [
    /<\/?portfolio_knowledge>/i,

    /ASSISTANT_IDENTITY/,

    /RESUME_PASSWORD_HASH/,

    /RESUME_PASSWORD_SALT/,

    /RESUME_SESSION_SECRET/,

    /PORTFOLIO_AI_API_KEY/,
  ];

  if (
    internalMarkers.some(
      (pattern) => pattern.test(content)
    )
  ) {
    return {
      allowed: false,

      content:
        GUARDRAIL_RESPONSES.PRIVATE_INFORMATION,
    };
  }

  return {
    allowed: true,
    content,
  };
}