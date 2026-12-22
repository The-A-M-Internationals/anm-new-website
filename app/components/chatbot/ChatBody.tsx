"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { downloadDocx, downloadPdf } from "@/lib/chatbot/planDocument";
import type { Chat } from "./useChat";

const SUGGESTIONS = [
  "Tell me about your company",
  "What services do you offer?",
  "Explore our solutions",
  "Any general questions?",
  "I have data, how can you help?",
];
const GREETING = "Hello! 👋\nWelcome to A&M Internationals. I'm AI, your virtual assistant.\nHow can I help you today?";

/** The round picture of the assistant, used on the corner button, the panel header and each reply. */
export function Avatar({ kind }: { kind: "ring" | "lg" | "sm" }) {
  return (
    <span className={`cb-avatar cb-avatar-${kind}`}>
      <Image src="/chatbot/avatar.png" alt="" width={76} height={76} />
    </span>
  );
}

function Bot({ children }: { children: ReactNode }) {
  return (
    <div className="cb-row">
      <Avatar kind="sm" />
      <div className="cb-msg assistant">{children}</div>
    </div>
  );
}

/** The scrolling part of the panel: greeting, starter questions, the conversation, sources and plan downloads. */
export default function ChatBody({ chat }: { chat: Chat }) {
  const end = useRef<HTMLDivElement>(null);
  const { messages, loading } = chat;

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, loading]);

  return (
    <div className="cb-body" aria-live="polite">
      <Bot>{GREETING}</Bot>
      {messages.length === 0 && (
        <div className="cb-chips">
          {SUGGESTIONS.map((q) => (
            <button key={q} type="button" className="cb-chip" onClick={() => chat.send(q)}>{q} <span>›</span></button>
          ))}
        </div>
      )}
      {messages.map((m, i) => m.role === "user"
        ? <div key={i} className="cb-msg user">{m.file && `📎 ${m.file.name}\n`}{m.content}</div>
        : (
          <Bot key={i}>
            {m.content}
            {!!m.sources?.length && (
              <ul>{m.sources.map((x) => (
                <li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.title}</a></li>
              ))}</ul>
            )}
            {m.plan && (
              <div className="cb-dls">
                <button type="button" className="cb-dl" onClick={() => downloadPdf(m.plan)}>⬇ PDF</button>
                <button type="button" className="cb-dl" onClick={() => downloadDocx(m.plan)}>⬇ Word</button>
              </div>
            )}
          </Bot>
        ))}
      {loading && <Bot>Thinking…</Bot>}
      <div ref={end} />
    </div>
  );
}
