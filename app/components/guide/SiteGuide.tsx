"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useIntlayer, useLocale } from "next-intlayer";
import "./guide.content";
import type { GuideKey } from "./guide.content";
import type { AppLocale } from "@/types/locale";
import { getLocalizedPath } from "@/lib/getLocalizedPath";
import { scrollToHash } from "@/lib/handleHashLink";
import { useGuide } from "./useGuide";

/**
 * The site guide: a corner button that opens a small panel. It works from fixed choices and a search of the
 * site's pages (no AI behind it), can take the visitor to a page, walk them round, and pass an enquiry to the team.
 */
export default function SiteGuide() {
    const c = useIntlayer("siteGuide");
    const { locale } = useLocale();
    const router = useRouter(), pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [text, setText] = useState("");
    const end = useRef<HTMLDivElement>(null);
    const say = (k: GuideKey) => String((c[k] as { value: string }).value);

    /** go to a page of the site (and a section on it), staying on this page when it is already the right one */
    const go = (path: string) => {
        const [page, hash] = path.split("#"), target = getLocalizedPath(locale as AppLocale, page);
        // English pages are served without the /en prefix, so compare the two paths with it removed
        const bare = (p: string) => p.replace(/^\/en(?=\/|$)/, "") || "/";
        if (bare(pathname) !== bare(target)) return router.push(hash ? `${target}#${hash}` : target);
        if (hash) scrollToHash(`#${hash}`);
        else if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.1 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const g = useGuide(say, locale as AppLocale, go);

    useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [g.msgs.length, g.opts.length]);
    const submit = (e: FormEvent) => { e.preventDefault(); g.typed(text); setText(""); };
    const show = () => { setOpen(true); g.start(); };

    return (
        <>
            <button type="button" onClick={show} aria-expanded={open}
                className={`fixed bottom-4 end-4 z-[60] cursor-pointer rounded-full bg-[#C9A84C] px-6 py-3.5 text-[16px] font-medium text-[#0b1433] shadow-lg transition-all duration-150 ease-in-out hover:-translate-y-0.5 sm:bottom-6 sm:end-6 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}>
                {say("open")}
            </button>

            <aside role="dialog" aria-label={say("title")} aria-hidden={!open} data-lenis-prevent
                className={`fixed bottom-4 end-4 z-[61] flex h-[min(680px,calc(100dvh-2rem))] w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[20px] border border-[#0b1433]/15 bg-white text-[#0b1433] shadow-[0_30px_80px_rgba(11,20,51,0.22)] transition-[opacity,transform] duration-300 ease-out sm:bottom-6 sm:end-6 ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
                <div className="flex items-baseline justify-between px-6 pb-3 pt-5">
                    <strong className="text-[19px] font-medium">{say("title")}</strong>
                    <button type="button" onClick={() => setOpen(false)} className="cursor-pointer text-[15px] opacity-60 transition-all duration-150 ease-in-out hover:opacity-100">{say("close")}</button>
                </div>
                <p className="border-b border-[#0b1433]/10 px-6 pb-4 text-[13px] opacity-55">{say("note")}</p>

                <div aria-live="polite" className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 pb-2 pt-5 [scrollbar-width:thin]">
                    {g.msgs.map((m) => m.who === "guide"
                        ? <p key={m.id} className="max-w-[30ch] text-[17px] leading-[1.42] motion-safe:animate-[guide-in_0.5s_ease-out]">{m.text}</p>
                        : <p key={m.id} className="max-w-[80%] self-end rounded-[16px_16px_4px_16px] bg-[#0b1433] px-4 py-2 text-[15px] text-white rtl:rounded-[16px_16px_16px_4px]">{m.text}</p>)}
                    {g.opts.length > 0 && (
                        <div className="flex flex-col motion-safe:animate-[guide-in_0.5s_ease-out]">
                            {g.opts.map((o) => (
                                <button key={o.label} type="button" onClick={() => g.pick(o)}
                                    className="flex cursor-pointer justify-between gap-4 border-t border-[#0b1433]/12 px-0.5 py-3 text-start text-[16px] transition-all duration-150 ease-in-out last:border-b hover:ps-2 hover:text-[#8a6d1c]">
                                    {o.label}<span aria-hidden className="opacity-40 rtl:-scale-x-100">→</span>
                                </button>
                            ))}
                        </div>
                    )}
                    <div ref={end} />
                </div>

                <form onSubmit={submit} className="flex gap-3 border-t border-[#0b1433]/10 px-6 pb-5 pt-4">
                    <input value={text} onChange={(e) => setText(e.target.value)} placeholder={g.hint} maxLength={500} autoComplete="off" aria-label={g.hint}
                        className="min-w-0 flex-1 border-b-[1.5px] border-[#0b1433]/30 bg-transparent py-2 text-[16px] outline-none transition-all duration-150 ease-in-out focus:border-[#C9A84C]" />
                    <button type="submit" className="cursor-pointer text-[16px] font-medium">{say("send")}</button>
                </form>
            </aside>
        </>
    );
}
