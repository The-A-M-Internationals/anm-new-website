"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { downloadDocx, downloadPdf, preloadDocumentTools } from "@/lib/chatbot/planDocument";
import type { Chat } from "./useChat";
import ChatSetupNotice from "./ChatSetupNotice";
import ChatExtras from "./ChatExtras";
import type { ChatWords } from "./chatWords";

/** The round picture of the assistant, used on the corner button, the panel header and each reply. */
export function Avatar({ kind }: { kind: "ring" | "lg" | "sm" }) {
  return (
    <span className={`cb-avatar cb-avatar-${kind}`}>
      <Image src="/chatbot/avatar.png" alt="" width={96} height={96} />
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

type Props = { chat: Chat; w: ChatWords; locale: string; setup?: boolean };

/** The scrolling part of the panel: greeting, starter questions, the conversation, sources, plan downloads and reply buttons. */
export default function ChatBody({ chat, w, locale, setup = false }: Props) {
  const end = useRef<HTMLDivElement>(null);
  const { messages, loading } = chat;

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, loading]);
  const hasPlan = messages.some((m) => m.plan);
  useEffect(() => { if (hasPlan) preloadDocumentTools(); }, [hasPlan]);

  return (
    <div className="cb-body" aria-live="polite">
      {setup && <ChatSetupNotice />}
      <Bot>{w.greeting}</Bot>
      {messages.length === 0 && (
        <div className="cb-chips">
          {w.suggestions.map((q) => (
            <button key={q} type="button" className="cb-chip cursor-pointer" onClick={() => chat.send(q)}>{q} <span>›</span></button>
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
            {!m.error && <ChatExtras text={m.content} question={messages[i - 1]?.content || ""} locale={locale} w={w} />}
          </Bot>
        ))}
      {loading && <Bot>{w.thinking}</Bot>}
      <div ref={end} />
    </div>
  );
}
