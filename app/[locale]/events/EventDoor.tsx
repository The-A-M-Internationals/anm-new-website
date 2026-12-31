"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import EventDoorItem from "./EventDoorItem";
import type { DoorEvent } from "./useEventLists";

const PER_PAGE = 3;
type Props = {
  id?: string; photo: string; heading: ReactNode; sub: string; past: boolean;
  events: DoorEvent[]; empty: string; loading: boolean; loadingText: string;
  open: boolean; onOpen: () => void;
  /** the only door on the page: always open, no hover behaviour */
  alone?: boolean;
};

/**
 * One door of the Events page. On wide screens the pointed-at (or focused, or tapped) door opens wide
 * and shows its events; on phones and tablets the doors stack and every list is shown.
 * More than three events: the list turns pages inside the door.
 */
export default function EventDoor({ id, photo, heading, sub, past, events, empty, loading, loadingText, open, onOpen, alone }: Props) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(events.length / PER_PAGE));
  const at = Math.min(page, pages - 1);
  const shown = events.slice(at * PER_PAGE, at * PER_PAGE + PER_PAGE);
  const isOpen = open || alone;
  const pager = "grid place-items-center w-9 h-9 rounded-full border border-white/50 cursor-pointer transition-colors duration-150 ease-in-out hover:bg-white hover:text-[#050E30] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-white";

  return (
    <section
      id={id}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") onOpen(); }}
      onClick={onOpen}
      className={`relative isolate flex min-w-0 scroll-mt-28 flex-col overflow-hidden rounded-3xl p-6 text-white sm:p-9 lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${isOpen ? "lg:grow-[2.4]" : "lg:grow lg:cursor-pointer"}`}
    >
      <Image src={photo} alt="" fill sizes="(min-width: 1024px) 70vw, 100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050E30]/55 to-[#050E30]/90" />

      {/* the heading is a button so the door also opens from the keyboard */}
      <h2 className="text-[clamp(34px,4vw,58px)] font-medium leading-none tracking-[-0.035em]">
        <button type="button" onFocus={onOpen} aria-expanded={isOpen} className="text-start cursor-pointer">{heading}</button>
      </h2>
      <p className="mt-2.5 text-[17px] text-white/85">{sub}</p>

      <div className={`mt-10 lg:mt-auto lg:w-[min(640px,56vw)] lg:pt-10 lg:transition-[opacity,transform,visibility] lg:duration-500 motion-reduce:transition-none ${isOpen ? "lg:delay-200" : "lg:invisible lg:translate-y-5 lg:opacity-0"}`}>
        {loading ? (
          <p className="text-lg text-white/80">{loadingText}</p>
        ) : events.length === 0 ? (
          <p className="text-2xl font-medium text-white/80">{empty}</p>
        ) : (
          <ul className="grid gap-5">
            {shown.map((event) => <EventDoorItem key={event.id} event={event} past={past} />)}
          </ul>
        )}

        {pages > 1 && (
          <div className="mt-6 flex items-center gap-3" dir="ltr">
            <button type="button" aria-label="Previous events" disabled={at === 0} onClick={() => setPage(at - 1)} className={pager}><ChevronLeft size={18} /></button>
            <span className="text-[15px] tabular-nums text-white/85">{at + 1} / {pages}</span>
            <button type="button" aria-label="More events" disabled={at === pages - 1} onClick={() => setPage(at + 1)} className={pager}><ChevronRight size={18} /></button>
          </div>
        )}
      </div>
    </section>
  );
}
