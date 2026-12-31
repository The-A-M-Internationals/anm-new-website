"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useIntlayer, useLocale } from "next-intlayer";
import "../../components/events.content";
import { eventCta, eventDetailsLink, openEventCta } from "../../components/eventCta";
import type { DoorEvent } from "./useEventLists";

const link = "inline-flex items-center gap-1.5 font-bold text-[15px] cursor-pointer transition-colors duration-150 ease-in-out hover:text-[#C9A13B]";

/** One event inside a door: gold note line, title, short description and its own buttons */
export default function EventDoorItem({ event, past }: { event: DoorEvent; past: boolean }) {
  const router = useRouter();
  const { locale } = useLocale();
  const home = useIntlayer("events");
  const page = useIntlayer("eventsPage");
  const cta = eventCta(event, locale, home.registerNow.value);
  const details = eventDetailsLink(event, locale);
  const note = [event.note, event.time].filter(Boolean).join(" · ");

  return (
    <li className="border-t border-white/35 pt-4">
      {note && <span className="block text-[15px] font-bold text-[#D9B452]">{note}</span>}
      <h4 className="mt-1 text-[22px] md:text-[26px] font-medium leading-tight tracking-[-0.02em]">{event.title}</h4>
      {event.description && <p className="mt-1.5 text-base leading-normal text-white/85 line-clamp-3">{event.description}</p>}

      {!past && (
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
          <button
            type="button"
            onClick={(e) => openEventCta(e, cta, router)}
            className="rounded-full bg-[#C9A13B] px-5 py-2 text-[15px] font-bold text-[#050E30] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[#D9B452]"
          >
            {cta.label}
          </button>
          {details && (
            <a href={details.href} target={details.external ? "_blank" : undefined} rel={details.external ? "noopener noreferrer" : undefined} className={link}>
              {details.label} <ArrowRight size={16} className="rtl:rotate-180" />
            </a>
          )}
        </div>
      )}
      {past && event.recording && (
        <a href={event.recording} target="_blank" rel="noopener noreferrer" className={`${link} mt-3`}>
          {page.past.watchRecording.value} <ArrowRight size={16} className="rtl:rotate-180" />
        </a>
      )}
    </li>
  );
}
