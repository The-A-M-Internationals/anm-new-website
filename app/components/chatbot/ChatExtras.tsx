"use client";

import { useState } from "react";
import Link from "next/link";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import { getLocalizedPath } from "@/lib/getLocalizedPath";
import { digits } from "@/lib/cms/siteContent";
import type { AppLocale } from "@/types/locale";
import { useContactInfo } from "../ContactInfo";
import ChatLeadForm from "./ChatLeadForm";
import { saveFeedback } from "./chatFeedback";
import { CHAT_PAGES, type ChatWords } from "./chatWords";

type Props = { text: string; question: string; locale: string; w: ChatWords };

/**
 * What sits under one reply: a button for each site page the reply names; WhatsApp, email and a
 * "leave your details" form when the reply points to the team; and a quick "was this helpful?" rating.
 */
export default function ChatExtras({ text, question, locale, w }: Props) {
  const contact = useContactInfo();
  const [form, setForm] = useState(false);
  const [rated, setRated] = useState(false);
  const pages = CHAT_PAGES.filter((p) => p.match.test(text));
  const team = text.includes(contact.email) || text.includes(contact.phone);

  const rate = (kind: "up" | "down") => { setRated(true); saveFeedback(kind, question, text); };

  return (
    <>
      {(pages.length > 0 || team) && (
        <div className="cb-acts">
          {pages.map((p) => (
            <Link key={p.path} href={getLocalizedPath(locale as AppLocale, p.path)} className="cb-dl cursor-pointer">
              {locale === "ar" ? p.ar : p.en} <span aria-hidden="true">›</span>
            </Link>
          ))}
          {team && (
            <>
              <a className="cb-dl cursor-pointer" href={`https://wa.me/${digits(contact.whatsapp).replace("+", "")}`} target="_blank" rel="noreferrer">{w.whatsapp}</a>
              <a className="cb-dl cursor-pointer" href={`mailto:${contact.email}`}>{w.email}</a>
              {!form && <button type="button" className="cb-dl cb-dl-solid cursor-pointer" onClick={() => setForm(true)}>{w.leave}</button>}
            </>
          )}
        </div>
      )}
      {form && <ChatLeadForm question={question} w={w} />}
      <div className="cb-rate">
        {rated ? <span role="status">{w.rated}</span> : (
          <>
            <span>{w.helpful}</span>
            <button type="button" className="cursor-pointer" onClick={() => rate("up")} aria-label={w.yes} title={w.yes}><ThumbsUp size={13} strokeWidth={1.8} aria-hidden="true" /></button>
            <button type="button" className="cursor-pointer" onClick={() => rate("down")} aria-label={w.no} title={w.no}><ThumbsDown size={13} strokeWidth={1.8} aria-hidden="true" /></button>
          </>
        )}
      </div>
    </>
  );
}
