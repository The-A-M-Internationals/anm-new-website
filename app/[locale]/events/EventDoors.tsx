"use client";

import { useState } from "react";
import { useIntlayer, useLocale } from "next-intlayer";
import type { CmsDoc } from "@/lib/cms/shared";
import EventDoor from "./EventDoor";
import { useEventLists } from "./useEventLists";

/**
 * Events page lists as two doors side by side: Upcoming and Past.
 * - Upcoming event(s) and past event(s): both doors; Upcoming starts open.
 * - No upcoming event: the Upcoming door is not shown at all; the Past door takes the full width.
 * - No past event: only the Upcoming door, full width.
 * - No events at all: one Upcoming door carrying the "no upcoming events" line, so the page is never empty.
 * - `#upcoming-events` (linked from the home page) still lands on this block.
 */
export default function EventDoors({ docs }: { docs?: CmsDoc[] }) {
  const content = useIntlayer("eventsPage");
  const { locale } = useLocale();
  const { upcoming, past, loading } = useEventLists(docs, locale);
  const [picked, setPicked] = useState<"upcoming" | "past" | null>(null);
  const open = picked ?? (upcoming.length > 0 || loading ? "upcoming" : "past");
  const hasPast = loading || past.length > 0;
  const hasUpcoming = loading || upcoming.length > 0 || !hasPast;
  const ar = locale?.toLowerCase().startsWith("ar");
  const heading = (prefix: string) => {
    const word = <span className="text-[#D9B452]">{content.eventsWord.value}</span>;
    return ar ? <>{word} {prefix}</> : <>{prefix} {word}</>;
  };

  return (
    <div id="upcoming-events" className="scroll-mt-28 mx-auto flex w-full max-w-[1700px] flex-col gap-3 px-4 sm:px-6 lg:min-h-[max(560px,78vh)] lg:flex-row lg:px-[5vw]">
      {hasUpcoming && (
      <EventDoor
        photo="/redesign/events-upcoming.jpg"
        heading={heading(content.upcoming.headingPrefix.value)}
        sub={content.upcoming.subheading.value}
        past={false}
        events={upcoming}
        empty={content.upcoming.empty.value}
        loading={loading}
        loadingText={content.upcoming.loading.value}
        open={open === "upcoming"}
        onOpen={() => setPicked("upcoming")}
        alone={!hasPast}
      />
      )}
      {hasPast && (
        <EventDoor
          photo="/redesign/events-past.jpg"
          heading={heading(content.past.headingPrefix.value)}
          sub={content.past.subheading.value}
          past
          events={past}
          empty={content.past.empty.value}
          loading={loading}
          loadingText={content.past.loading.value}
          open={open === "past"}
          onOpen={() => setPicked("past")}
          alone={!hasUpcoming}
        />
      )}
    </div>
  );
}
