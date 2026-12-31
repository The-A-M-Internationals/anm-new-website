"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intlayer";
import { useContactInfo } from "../ContactInfo";
import { saveFeedback } from "./chatFeedback";
import { chatWords } from "./chatWords";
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
  // a new page address restarts the bubble, so it pops in again on every page
  const page = usePathname();
  // false = the assistant is still being set up on this server: the panel says so (ChatSetupNotice)
  const [ready, setReady] = useState(true);
  useEffect(() => {
    if (!open) return;
    let alive = true;
    // add ?assistant=setup to any page address to see the notice on a server that is already set up
    const preview = new URLSearchParams(window.location.search).get("assistant") === "setup";
    const status = preview ? Promise.resolve({ ready: false }) : fetch("/api/chat").then((r) => r.json());
    status.then((d) => { if (alive) setReady(d?.ready !== false); }).catch(() => {});
    return () => { alive = false; };
  }, [open]);
  const { locale } = useLocale();
  const w = chatWords(locale);
  const contact = useContactInfo();
  // a question that was passed on to the team goes on the list the team reads in the admin portal
  const chat = useChat((question, reply) => {
    if (reply.includes(contact.email) || reply.includes(contact.phone)) saveFeedback("team", question, reply);
  });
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
        <span className="cb-tip" key={page}>
          <span className="cb-tip-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="cb-tip-text">{w.tip}</span>
        </span>
        <span className="cb-orb"><Avatar kind="ring" /></span>
      </button>
    );
  }

  return (
    <section className="cb-panel" role="dialog" aria-label={w.name} data-lenis-prevent>
      <header className="cb-header">
        <Avatar kind="lg" />
        <div className="cb-title">
          <strong>{w.name} <span>✦</span></strong>
          <small>{w.role}</small>
        </div>
        <button type="button" onClick={() => close(false)} aria-label="Minimize chat">−</button>
        <button type="button" onClick={() => close(true)} disabled={chat.loading} aria-label="Close and clear chat">✕</button>
      </header>
      <ChatBody chat={chat} w={w} locale={locale} setup={!ready} />
      <ChatComposer chat={chat} voice={voice} placeholder={w.placeholder} />
    </section>
  );
}
