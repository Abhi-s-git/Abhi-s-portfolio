"use client";

import { useEffect, useRef } from "react";

import { useChatbotStore } from "../../stores/chatbot_store";

import { sendChatRequest } from "../../lib/chatbot/chat_client";

import ChatbotHeader from "./chatbot_header";
import ChatbotMessages from "./chatbot_messages";
import ChatbotInput from "./chatbot_input";

export default function ChatbotPanel() {
  const requestRef =
    useRef<AbortController | null>(null);

  /* ========================================
     SEND MESSAGE
  ======================================== */

  async function handleSend(rawMessage: string) {
    const message = rawMessage.trim();

    const store = useChatbotStore.getState();

    if (
      !message ||
      message.length > 1000 ||
      store.status === "loading"
    ) {
      return;
    }

    /* Capture history before adding new message */

    const history =
      store.getConversationHistory();

    const controller = new AbortController();

    requestRef.current = controller;

    store.clearError();
    store.setStatus("loading");
    store.setInput("");
    store.addMessage("user", message);

    try {
      const response = await sendChatRequest(
        {
          message,
          history,
        },
        controller.signal
      );

      /* Ignore cancelled or outdated requests */

      if (
        controller.signal.aborted ||
        requestRef.current !== controller
      ) {
        return;
      }

      const currentStore =
        useChatbotStore.getState();

      if (response.success) {
        currentStore.addMessage(
          "assistant",
          response.message
        );

        currentStore.setStatus("idle");

      } else {
        currentStore.setError(response.error);
      }

    } catch {
      if (
        controller.signal.aborted ||
        requestRef.current !== controller
      ) {
        return;
      }

      useChatbotStore.getState().setError({
        code: "NETWORK_ERROR",
        message:
          "Unable to connect. Please try again.",
        retryable: true,
      });

    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
      }
    }
  }

  /* ========================================
     CANCEL REQUEST
  ======================================== */

  function handleCancel() {
    requestRef.current?.abort();

    requestRef.current = null;

    useChatbotStore.getState().setStatus("idle");
  }

  /* ========================================
     CLEANUP
  ======================================== */

  useEffect(() => {
    return () => {
      if (requestRef.current) {
        requestRef.current.abort();

        requestRef.current = null;

        useChatbotStore
          .getState()
          .setStatus("idle");
      }
    };
  }, []);

  /* ========================================
     CHATBOT INTERFACE
  ======================================== */

  return (
    <div
      className="
        relative flex h-full min-h-0
        flex-col overflow-hidden
        bg-[#0D1016]
      "
    >

      <ChatbotHeader />

      <ChatbotMessages onSend={handleSend} />

      <ChatbotInput
        onSend={handleSend}
        onCancel={handleCancel}
      />

    </div>
  );
}