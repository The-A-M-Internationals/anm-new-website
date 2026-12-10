"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useIntlayer, useLocale } from "next-intlayer";
import gsap from "gsap";
import type { CmsDoc } from "@/lib/cms/shared";
import "./events.content";
import { eventCta, openEventCta } from "./eventCta";

const DAY = 86_400_000, SOON_DAYS = 7, COPIES = 6;

/** The event to announce: one that is on today, else the nearest one starting within a week. */
function pickEvent(docs: CmsDoc[] | undefined) {
    const today = new Date().setHours(0, 0, 0, 0);
    let best: { doc: CmsDoc; start: number } | null = null;
    for (const doc of docs ?? []) {
        const days = String(doc.data.dateRange ?? "").match(/\d{1,2}/g);
        const [mon, yr] = String(doc.data.month ?? "").split(",");
        if (!days || !yr) continue;
        const start = new Date(`${mon} ${days[0]}, 20${yr.trim()}`).setHours(0, 0, 0, 0);
        const end = new Date(`${mon} ${days[days.length - 1]}, 20${yr.trim()}`).setHours(23, 59, 59, 999);
        if (Number.isNaN(start) || end < today || start - today > SOON_DAYS * DAY) continue;
        if (!best || start < best.start) best = { doc, start };
    }
    return best?.doc ?? null;
}

/**
 * Event ticker: on event weeks a gold band runs across the page like a news ticker. The whole band
 * is one link to the event's button target, and it slows to a stop while pointed at. Shows nothing
 * when no event is on or about to start. With reduced motion the band stands still.
 */
export default function EventTicker({ docs }: { docs?: CmsDoc[] }) {
    const content = useIntlayer("events");
    const { locale } = useLocale();
    const router = useRouter();
    const track = useRef<HTMLDivElement>(null);
    const event = useMemo(() => pickEvent(docs), [docs]);
    const rtl = locale === "ar";

    useEffect(() => {
        const el = track.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const run = gsap.to(el, { xPercent: (rtl ? 100 : -100) / COPIES, duration: 16, ease: "none", repeat: -1 });
            const band = el.parentElement;
            const slow = () => gsap.to(run, { timeScale: 0, duration: 0.5 });
            const go = () => gsap.to(run, { timeScale: 1, duration: 0.5 });
            band?.addEventListener("pointerenter", slow);
            band?.addEventListener("pointerleave", go);
            return () => { band?.removeEventListener("pointerenter", slow); band?.removeEventListener("pointerleave", go); };
        });
        return () => mm.revert();
    }, [event, rtl]);

    if (!event) return null;
    const d = event.data, pick = (en?: string, ar?: string) => (rtl ? ar || en : en) || "";
    const cta = eventCta({ id: event.id, buttonText: d.buttonText, buttonTextAr: d.buttonTextAr, buttonLink: d.buttonLink }, locale, content.registerNow.value);
    const parts = [pick(d.title, d.titleAr), `${d.dateRange} ${pick(d.month, d.monthAr)}`, pick(d.location, d.locationAr)].filter(Boolean);

    return (
        <a href={cta.href} onClick={(e) => { e.preventDefault(); openEventCta(e, cta, router); }} aria-label={`${parts[0]}: ${cta.label}`}
            className="block cursor-pointer overflow-hidden border-y border-[#0b1433]/15 bg-[#E3C973] text-[#0b1433]">
            <div ref={track} className="flex w-max will-change-transform">
                {Array.from({ length: COPIES }, (_, i) => (
                    <div key={i} aria-hidden={i > 0} className="flex items-center gap-6 whitespace-nowrap px-3 py-4 text-[clamp(15px,1.5vw,21px)] font-medium">
                        {parts.map((text) => (
                            <span key={text} className="flex items-center gap-6">{text}<span aria-hidden className="text-[0.7em]">✦</span></span>
                        ))}
                        <span className="rounded-full bg-[#050E30] px-3.5 py-1.5 text-[0.8em] text-white">{cta.label}</span>
                        <span aria-hidden className="text-[0.7em]">✦</span>
                    </div>
                ))}
            </div>
        </a>
    );
}
