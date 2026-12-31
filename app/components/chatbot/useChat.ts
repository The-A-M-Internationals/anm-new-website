"use client";

import { useEffect, useState, type ChangeEvent } from "react";

export type ChatFile = { name: string; type: string; data: string };
export type Plan = Record<string, unknown>;
export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  file?: ChatFile | null;
  plan?: Plan;
  sources?: { url: string; title: string }[];
  error?: boolean;
};

const DOCX_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
// Some computers report no type for these files, so go by the extension
const BY_EXTENSION: Record<string, string> = { pdf: "application/pdf", txt: "text/plain", docx: DOCX_TYPE };
const ACCEPTED = ["application/pdf", "text/plain", DOCX_TYPE, "image/png", "image/jpeg", "image/gif", "image/webp"];

// The conversation is kept for this browser tab, so it is still there after a refresh or a new page
const SAVED = "anm-chat";
function saved(): ChatMessage[] {
  try { return JSON.parse(window.sessionStorage.getItem(SAVED) || "[]"); } catch { return []; }
}

/** The conversation: messages, the typed text, the attached file, and sending to /api/chat. */
export function useChat(onReply?: (question: string, reply: string) => void) {
  const [messages, setMessages] = useState<ChatMessage[]>(saved);
  useEffect(() => {
    // attached files are not kept: they are large, and only the newest one is ever sent again
    try { window.sessionStorage.setItem(SAVED, JSON.stringify(messages.slice(-40).map((m) => ({ ...m, file: undefined })))); } catch { /* storage full or blocked */ }
  }, [messages]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<ChatFile | null>(null);
  const [fileError, setFileError] = useState("");

  function pick(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const extension = f.name.toLowerCase().split(".").pop() || "";
    const type = BY_EXTENSION[extension] || f.type;
    if (extension === "doc") return setFileError("Old .doc files are not supported. Please save it as .docx or PDF.");
    if (!ACCEPTED.includes(type)) return setFileError("Only PDF, Word (.docx), TXT and image files are supported.");
    if (f.size > 4 * 1024 * 1024) return setFileError("The file must be 4 MB or smaller.");
    setFileError("");
    const reader = new FileReader();
    reader.onload = () => setFile({ name: f.name, type, data: String(reader.result).split(",")[1] });
    reader.readAsDataURL(f);
  }

  const dropFile = () => { setFile(null); setFileError(""); };

  async function send(text: string) {
    const content = text.trim() || (file ? "Please summarise this file." : "");
    if (!content || loading) return;
    const next: ChatMessage[] = [...messages, { role: "user", content, file }];
    dropFile();
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const sent = next.filter((m) => !m.error);
      const lastFile = sent.findLastIndex((m) => m.file); // only the newest file is re-sent
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: sent.map((m, i) => ({
            role: m.role,
            // Include the plan so follow-up questions about it make sense
            content: (m.plan ? `${m.content}\n[Plan sent: ${JSON.stringify(m.plan)}]` : m.content).slice(0, 8000),
            file: i === lastFile ? m.file : undefined,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessages([...next, { role: "assistant", content: data.reply, plan: data.plan, sources: data.sources }]);
      onReply?.(content, String(data.reply || ""));
    } catch (e) {
      const content = (e instanceof Error && e.message) || "Something went wrong.";
      setMessages([...next, { role: "assistant", content, error: true }]);
    } finally {
      setLoading(false);
    }
  }

  return { messages, input, setInput, loading, file, fileError, pick, dropFile, send, clear: () => setMessages([]) };
}

export type Chat = ReturnType<typeof useChat>;
