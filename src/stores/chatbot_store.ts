"use client";

import { create } from "zustand";

import { CONTACT } from "../data/contact";

import type {
  ChatbotState,
  ChatMessage,
  ChatRole,
  ChatApiMessage,
} from "../types/chatbot";

/* ========================================
   CHATBOT CONFIGURATION
======================================== */

const MAX_INPUT_LENGTH = 1000;

const MAX_HISTORY_MESSAGES = 12;

const MAX_STORED_MESSAGES = 100;

/* ========================================
   MESSAGE FACTORY
======================================== */

function createMessage(
  role: ChatRole,
  content: string
): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: Date.now(),
  };
}

/* ========================================
   INITIAL WELCOME MESSAGE
======================================== */

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-message",
    role: "assistant",
    content: CONTACT.assistant.welcomeMessage,
    timestamp: 0,
  };
}

/* ========================================
   CHATBOT STORE
======================================== */

export const useChatbotStore =
  create<ChatbotState>((set, get) => ({

    /* ========================================
       INITIAL STATE
    ======================================== */

    isOpen: false,

    messages: [
      createWelcomeMessage(),
    ],

    input: "",

    status: "idle",

    error: null,

    /* ========================================
       WIDGET VISIBILITY
    ======================================== */

    openChat: () => {
      set({
        isOpen: true,
      });
    },

    closeChat: () => {
      set({
        isOpen: false,
      });
    },

    toggleChat: () => {
      set((state) => ({
        isOpen: !state.isOpen,
      }));
    },

    /* ========================================
       INPUT MANAGEMENT
    ======================================== */

    setInput: (input) => {
      set({
        input: input.slice(
          0,
          MAX_INPUT_LENGTH
        ),
      });
    },

    /* ========================================
       MESSAGE MANAGEMENT
    ======================================== */

    addMessage: (role, content) => {
      const sanitizedContent =
        content.trim();

      if (!sanitizedContent) {
        return;
      }

      const message = createMessage(
        role,
        sanitizedContent
      );

      set((state) => ({
        messages: [
          ...state.messages,
          message,
        ].slice(-MAX_STORED_MESSAGES),
      }));
    },

    /* ========================================
       STATUS MANAGEMENT
    ======================================== */

    setStatus: (status) => {
      set({
        status,
      });
    },

    /* ========================================
       ERROR MANAGEMENT
    ======================================== */

    setError: (error) => {
      set({
        error,

        status: error
          ? error.code === "SERVICE_UNAVAILABLE"
            ? "unavailable"
            : "error"
          : "idle",
      });
    },

    clearError: () => {
      set((state) => ({
        error: null,
        status:
          state.status === "loading"
            ? "loading"
            : "idle",
      }));
    },

    /* ========================================
       CLEAR CONVERSATION
    ======================================== */

    clearConversation: () => {
      if (get().status === "loading") {
        return;
      }

      set({
        messages: [
          createWelcomeMessage(),
        ],

        input: "",

        status: "idle",

        error: null,
      });
    },

    /* ========================================
       API CONVERSATION HISTORY
    ======================================== */

    getConversationHistory:
      (): ChatApiMessage[] => {

        return get()
          .messages

          // Exclude the initial greeting.
          .filter(
            (message) =>
              message.id !== "welcome-message"
          )

          // Limit the context sent to the API.
          .slice(-MAX_HISTORY_MESSAGES)

          // Remove unnecessary UI metadata.
          .map((message) => ({
            role: message.role,
            content: message.content,
          }));
      },

  }));