"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Result = ArrayLike<{ transcript: string }> & { isFinal: boolean };
type Recognition = {
  lang: string; continuous: boolean; interimResults: boolean;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { results: ArrayLike<Result> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type SpeechWindow = { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

const speech = () => { const w = window as unknown as SpeechWindow; return w.SpeechRecognition || w.webkitSpeechRecognition; };
const MAX_RECORD_SECONDS = 60;
const FAILED = "Voice recording failed. Please try again.";
const VOICE_ERRORS: Record<string, string> = {
  "not-allowed": "Microphone access was blocked. Allow it in your browser settings and try again.",
  "service-not-allowed": "Microphone access was blocked. Allow it in your browser settings and try again.",
  "audio-capture": "No microphone was found.",
  "no-speech": "I didn't hear anything. Please try again.",
  network: "Voice recognition needs an internet connection.",
};
const never = () => () => {};

/** Speaking a question: the browser turns speech into text, then it is sent or left in the box. */
export function useVoice(handlers: { onSend: (text: string) => void; onKeep: (text: string) => void }) {
  const supported = useSyncExternalStore(never, () => !!speech(), () => false);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [heard, setHeard] = useState("");
  const [error, setError] = useState("");
  const rec = useRef<Recognition | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const transcript = useRef("");
  const sendAfter = useRef(false);
  const latest = useRef(handlers);

  useEffect(() => { latest.current = handlers; });
  // Release the microphone if the chatbot is removed mid-recording
  useEffect(() => () => { clearInterval(timer.current); rec.current?.abort(); }, []);

  // send=true: stop and send what was heard; send=false: stop and keep the text in the box
  function stop(send: boolean) {
    sendAfter.current = send;
    if (!send && transcript.current) latest.current.onKeep(transcript.current);
    rec.current?.stop();
  }

  function cancel() {
    sendAfter.current = false;
    transcript.current = "";
    rec.current?.abort();
  }

  function start() {
    const Speech = speech();
    if (!Speech || rec.current) return;
    setError("");
    setHeard("");
    setSeconds(0);
    transcript.current = "";
    sendAfter.current = false;
    const r = new Speech();
    r.lang = "en-IN";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let final = "", interim = "";
      for (const res of Array.from(e.results)) {
        if (res.isFinal) final += res[0].transcript; else interim += res[0].transcript;
      }
      transcript.current = (final + interim).trim();
      setHeard(transcript.current);
    };
    r.onerror = (e) => {
      if (e.error === "aborted") return;
      sendAfter.current = false;
      setError(VOICE_ERRORS[e.error] || FAILED);
    };
    r.onend = () => {
      clearInterval(timer.current);
      rec.current = null;
      setRecording(false);
      const text = transcript.current;
      transcript.current = "";
      setHeard("");
      if (!sendAfter.current) return;
      sendAfter.current = false;
      if (text) latest.current.onSend(text);
      else setError(VOICE_ERRORS["no-speech"]);
    };
    rec.current = r;
    try {
      r.start();
      setRecording(true);
      const began = Date.now();
      timer.current = setInterval(() => {
        const s = Math.floor((Date.now() - began) / 1000);
        setSeconds(s);
        if (s >= MAX_RECORD_SECONDS) stop(true);
      }, 1000);
    } catch {
      rec.current = null;
      setError(FAILED);
    }
  }

  return { supported, recording, seconds, heard, error, clearError: () => setError(""), start, stop, cancel };
}

export type Voice = ReturnType<typeof useVoice>;
