"use client";

import { useRef } from "react";
import type { Chat } from "./useChat";
import type { Voice } from "./useVoice";

function Icon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Notice({ text, role, label, onClose }: { text: string; role: "status" | "alert"; label: string; onClose: () => void }) {
  return (
    <div className="cb-file" role={role}>
      <span>{text}</span>
      <button type="button" onClick={onClose} aria-label={label}>✕</button>
    </div>
  );
}

/** The bottom of the panel: file and microphone notices, then either the recording bar or the typing box. */
export default function ChatComposer({ chat, voice, placeholder }: { chat: Chat; voice: Voice; placeholder: string }) {
  const picker = useRef<HTMLInputElement>(null);
  const { file, fileError, input, loading } = chat;
  const time = `${Math.floor(voice.seconds / 60)}:${String(voice.seconds % 60).padStart(2, "0")}`;

  return (
    <>
      {(file || fileError) && <Notice text={fileError || `📎 ${file?.name}`} role="status" label="Remove file" onClose={chat.dropFile} />}
      {voice.error && <Notice text={voice.error} role="alert" label="Dismiss" onClose={voice.clearError} />}
      {voice.recording ? (
        <div className="cb-form cb-recording" role="status">
          <button type="button" className="cb-icon" onClick={voice.cancel} aria-label="Cancel recording">
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
          <div className="cb-rec">
            <span className="cb-dot" aria-hidden="true" />
            <span className="cb-time">{time}</span>
            <span className="cb-heard">{voice.heard || "Listening…"}</span>
          </div>
          <button type="button" className="cb-send cb-stop" onClick={() => voice.stop(true)} aria-label="Stop recording and send">■</button>
        </div>
      ) : (
        <form className="cb-form" onSubmit={(e) => { e.preventDefault(); chat.send(input); }}>
          <input ref={picker} type="file" hidden accept=".pdf,.doc,.docx,.txt,image/png,image/jpeg,image/gif,image/webp" onChange={chat.pick} />
          <button type="button" className="cb-icon" onClick={() => picker.current?.click()} aria-label="Attach file">
            <Icon d="M21 11l-9 9a5 5 0 01-7-7l9-9a3.5 3.5 0 015 5l-9 9a2 2 0 01-3-3l8-8" />
          </button>
          <div className="cb-input">
            <input value={input} onChange={(e) => chat.setInput(e.target.value)} maxLength={2000}
              placeholder={placeholder} aria-label="Your question" />
            {voice.supported && (
              <button type="button" className="cb-icon" onClick={voice.start} disabled={loading} aria-label="Record your question">
                <Icon d="M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3" />
              </button>
            )}
          </div>
          <button type="submit" className="cb-send" disabled={loading || (!input.trim() && !file)} aria-label="Send">➤</button>
        </form>
      )}
    </>
  );
}
