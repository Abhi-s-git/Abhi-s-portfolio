/* ========================================
   MESSAGE TYPES
======================================== */

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: number;
}

/* ========================================
   CHATBOT STATUS
======================================== */

export type ChatbotStatus =
  | "idle"
  | "loading"
  | "error"
  | "unavailable";

/* ========================================
   ERROR TYPES
======================================== */

export type ChatbotErrorCode =
  | "INVALID_REQUEST"
  | "MESSAGE_TOO_LONG"
  | "RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "REQUEST_TIMEOUT"
  | "NETWORK_ERROR"
  | "INTERNAL_ERROR";

export interface ChatbotError {
  code: ChatbotErrorCode;
  message: string;
  retryable: boolean;
}

/* ========================================
   API MESSAGE
======================================== */

export interface ChatApiMessage {
  role: ChatRole;
  content: string;
}

/* ========================================
   API REQUEST
======================================== */

export interface ChatRequest {
  message: string;
  history: ChatApiMessage[];
}

/* ========================================
   API RESPONSE
======================================== */

export interface ChatSuccessResponse {
  success: true;
  message: string;
}

export interface ChatErrorResponse {
  success: false;
  error: ChatbotError;
}

export type ChatResponse =
  | ChatSuccessResponse
  | ChatErrorResponse;

/* ========================================
   SUGGESTED QUESTIONS
======================================== */

export interface SuggestedQuestion {
  id: string;
  label: string;
  question: string;
}

/* ========================================
   CHATBOT STORE
======================================== */

export interface ChatbotState {
  isOpen: boolean;
  messages: ChatMessage[];
  input: string;
  status: ChatbotStatus;
  error: ChatbotError | null;

  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;

  setInput: (input: string) => void;

  addMessage: (
    role: ChatRole,
    content: string
  ) => void;

  setStatus: (
    status: ChatbotStatus
  ) => void;

  setError: (
    error: ChatbotError | null
  ) => void;

  clearError: () => void;
  clearConversation: () => void;

  getConversationHistory:
    () => ChatApiMessage[];
}