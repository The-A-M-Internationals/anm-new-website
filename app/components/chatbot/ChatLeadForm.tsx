"use client";

import { useRef, useState, type FormEvent } from "react";
import type { ChatWords } from "./chatWords";

type State = "idle" | "sending" | "done" | "error" | "name" | "email" | "code" | "phone";
type Checks = typeof import("@/lib/chatbot/leadCheck");

/**
 * Shown under a reply that points to the team: the visitor leaves a name, email, phone and reason, and the
 * question they asked goes to the office inbox through the site's enquiry email (the same one the Contact
 * form uses). Phone numbers must fit their country code; filler names, throwaway inboxes and bots are refused.
 */
export default function ChatLeadForm({ question, w }: { question: string; w: ChatWords }) {
  const [state, setState] = useState<State>("idle");
  // The last reason in the list is "Other": choosing it opens a box for the visitor's own words
  const [other, setOther] = useState(false);
  const [phone, setPhone] = useState("");
  const checks = useRef<Checks | null>(null);   // phone rules load when the form is first touched
  const touched = useRef(0);                    // when a person first clicked into the form
  const note = { error: w.leadError, name: w.leadNameError, email: w.leadEmailError, code: w.leadPhoneError, phone: w.leadPhoneBad };

  const load = async () => (checks.current ??= await import("@/lib/chatbot/leadCheck"));
  const touch = () => { touched.current ||= Date.now(); void load(); };
  // Stops further typing once the number is longer than its country allows
  const typePhone = (v: string) => {
    if (v.replace(/\D/g, "").length <= 15 && !checks.current?.phoneTooLong(v)) setPhone(v);
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    // Bots fill the hidden box, or send without ever clicking a field, or within a second: thank them, send nothing
    if (get("website") || !touched.current || Date.now() - touched.current < 1500) return setState("done");
    const found = (await load()).checkLead(get("name"), get("email"), phone);
    if (found.problem) return setState(found.problem);
    setState("sending");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation",
          data: {
            name: get("name"), email: get("email"), phone: found.phone,
            service: `Chatbot enquiry: ${get(other ? "other" : "reason")}`.slice(0, 120),
            vision: question, howHeard: "Website chatbot",
          },
        }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") return <p className="cb-lead-note" role="status">{w.leadDone}</p>;
  return (
    <form className="cb-lead" onSubmit={submit} onFocus={touch}>
      <p>{w.leadTitle}</p>
      <input name="name" required minLength={2} maxLength={100} placeholder={w.leadName} aria-label={w.leadName} autoComplete="name" />
      <input name="email" type="email" required maxLength={254} placeholder={w.leadEmail} aria-label={w.leadEmail} autoComplete="email" />
      <input name="phone" type="tel" value={phone} onChange={(e) => typePhone(e.target.value)} maxLength={24}
        placeholder={w.leadPhone} aria-label={w.leadPhone} autoComplete="tel" inputMode="tel" dir="ltr" />
      <select name="reason" required defaultValue="" className="cursor-pointer" aria-label={w.leadReason}
        onChange={(e) => setOther(e.target.selectedIndex === w.leadReasons.length)}>
        <option value="" disabled>{w.leadReason}</option>
        {w.leadReasons.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>
      {other && <input name="other" required maxLength={90} placeholder={w.leadOther} aria-label={w.leadOther} />}
      {/* Hidden from people; only automated form-fillers type here */}
      <input name="website" className="cb-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state in note && <p className="cb-lead-note" role="alert">{note[state as keyof typeof note]}</p>}
      <button type="submit" className="cb-dl cursor-pointer" disabled={state === "sending"}>
        {state === "sending" ? w.leadSending : w.leadSend}
      </button>
    </form>
  );
}
