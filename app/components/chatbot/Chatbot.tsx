"use client";

import { useState } from "react";
import "./chatbot.css";
import ChatBody, { Avatar } from "./ChatBody";
import ChatComposer from "./ChatComposer";
import { useChat } from "./useChat";
import { useVoice } from "./useVoice";

/**
 * The AI assistant in the corner of every page. Common questions are answered from a ready-made list,
 * everything else goes to Claude through /api/chat. Visitors can type, speak or attach a file.
 */
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const chat = useChat();
  const voice = useVoice({ onSend: chat.send, onKeep: (text) => chat.setInput(text.slice(0, 2000)) });

  // Closing always releases the microphone; the ✕ button also clears the conversation
  const close = (clear: boolean) => {
    voice.cancel();
    if (clear) chat.clear();
    setOpen(false);
  };

  if (!open) {
    return (
      <button type="button" className="cb-launcher" onClick={() => setOpen(true)} aria-label="Open chat">
        <span className="cb-tip">Need a hand? Let&apos;s talk!</span>
        <Avatar kind="ring" />
      </button>
    );
  }

  return (
    <section className="cb-panel" role="dialog" aria-label="AI assistant" data-lenis-prevent>
      <header className="cb-header">
        <Avatar kind="lg" />
        <div className="cb-title">
          <strong>AI <span>✦</span></strong>
          <small>Your AI Assistant</small>
        </div>
        <button type="button" onClick={() => close(false)} aria-label="Minimize chat">−</button>
        <button type="button" onClick={() => close(true)} disabled={chat.loading} aria-label="Close and clear chat">✕</button>
      </header>
      <ChatBody chat={chat} />
      <ChatComposer chat={chat} voice={voice} />
    </section>
  );
}
