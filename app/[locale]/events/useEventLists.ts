"use client";

import { useMemo } from "react";
import { asSnapshot, type CmsDoc } from "@/lib/cms/shared";
import { useCmsDocs } from "@/lib/cms/useCmsDocs";
import { parseEventRange, startOfToday } from "./eventDates";

export type DoorEvent = {
  id: string; title: string; description: string;
  /** the small gold line above the title: date and place (upcoming) or the tag (past) */
  note: string; time: string;
  buttonText?: string; buttonTextAr?: string; buttonLink?: string;
  detailsText?: string; detailsTextAr?: string; detailsLink?: string;
  /** past events only: link to the recording */
  recording: string;
};

/**
 * Events from the admin portal, split by date. An event stays "upcoming" until its last day is over
 * (a month-only event until the month ends); after that it moves to "past", newest first.
 * Events with no readable date are left out, as before.
 */
export function useEventLists(serverDocs: CmsDoc[] | undefined, locale: string) {
  const { docs, loading } = useCmsDocs("events", serverDocs);

  const lists = useMemo(() => {
    try {
      const ar = locale?.toLowerCase().startsWith("ar");
      const pick = (en?: string, arText?: string) => (ar ? arText || en : en) ?? "";
      const today = startOfToday();
      const all = asSnapshot(docs).docs
        .map((doc) => ({ id: doc.id, data: doc.data(), range: parseEventRange(doc.data().dateRange, doc.data().month) }))
        .filter((e) => e.range !== null);
      const toEvent = (isPast: boolean) => ({ id, data }: (typeof all)[number]): DoorEvent => ({
        id,
        title: pick(data.title, data.titleAr),
        description: pick(data.description, data.descriptionAr),
        note: isPast
          ? pick(data.tag, data.tagAr)
          : [[data.dateRange, pick(data.month, data.monthAr)].filter(Boolean).join(" "), pick(data.location, data.locationAr)].filter(Boolean).join(" · "),
        time: isPast ? "" : pick(data.timeRange, data.timeRangeAr),
        buttonText: data.buttonText, buttonTextAr: data.buttonTextAr, buttonLink: data.buttonLink,
        detailsText: data.detailsText, detailsTextAr: data.detailsTextAr, detailsLink: data.detailsLink,
        recording: isPast ? data.externalLink ?? "" : "",
      });
      return {
        upcoming: all.filter((e) => e.range!.end >= today).sort((a, b) => a.range!.start.getTime() - b.range!.start.getTime()).map(toEvent(false)),
        past: all.filter((e) => e.range!.end < today).sort((a, b) => b.range!.end.getTime() - a.range!.end.getTime()).map(toEvent(true)),
      };
    } catch (error) {
      console.error("Failed to read events", error);
      return { upcoming: [] as DoorEvent[], past: [] as DoorEvent[] };
    }
  }, [docs, locale]);

  return { ...lists, loading };
}
