"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import BlogCover from "./BlogCover";

export type ReaderItem = {
    id: string; category: string; title: string; description: string; authors: string; readTime: string;
    image: string; link: { href: string; external: boolean } | null;
};
type Props = {
    items: ReaderItem[]; readMore: string; empty: string; className?: string;
    /** the section heading and the filter buttons sit above the titles, in the same column */
    heading: ReactNode; filters: { key: string; label: string }[]; activeFilter: string; onFilter: (key: string) => void;
};

/** Desktop article list as a reader: heading, filters and titles on one side, a large preview of the pointed-at article on the other */
export default function ArticleReader({ items, readMore, empty, className = "", heading, filters, activeFilter, onFilter }: Props) {
    const [picked, setPicked] = useState("");
    const pane = useRef<HTMLDivElement>(null);
    const z = useRef(2);
    // the picked article, or the first one when the filter no longer lists it
    const article = items.find((a) => a.id === picked) ?? items[0];

    // every cover stays stacked in place; the new one is raised and wiped in over whatever was showing, so there is never a blank frame
    useLayoutEffect(() => {
        const el = pane.current;
        if (!el || !article) return;
        const cover = el.querySelector<HTMLElement>(`[data-cover="${CSS.escape(article.id)}"]`);
        if (!cover) return;
        gsap.set(cover, { zIndex: ++z.current });
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        gsap.fromTo(cover, { clipPath: "inset(0 0 100% 0)", scale: 1.12 }, { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 0.9, ease: "expo.out", overwrite: true });
        gsap.fromTo(el.querySelectorAll("[data-text]"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.05, overwrite: true });
    }, [article?.id]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className={`${className} grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[5vw] items-start text-start`}>
            <div>
                <h2 className="text-[clamp(40px,4.6vw,70px)] font-bold leading-[0.95] tracking-[-0.04em] mb-6">{heading}</h2>
                <div className="flex flex-wrap gap-2 mb-9">
                    {filters.map((f) => (
                        <button
                            key={f.key}
                            type="button"
                            onClick={() => onFilter(f.key)}
                            aria-pressed={activeFilter === f.key}
                            className={`rounded-full border border-[#050E30] px-4 py-2 text-[15px] cursor-pointer transition-colors duration-150 ease-in-out ${activeFilter === f.key ? "bg-[#050E30] text-white" : "text-[#050E30] hover:bg-[#050E30]/8"}`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
                {!article && <p className="border-t border-[#050E30] py-8 text-lg text-[#5d6577]">{empty}</p>}
                <ul>
                    {items.map((a) => (
                        <li key={a.id}>
                            <button
                                type="button"
                                onPointerEnter={() => setPicked(a.id)}
                                onFocus={() => setPicked(a.id)}
                                onClick={() => setPicked(a.id)}
                                className={`block w-full py-6 border-t border-[#050E30] text-start cursor-pointer transition-colors duration-300 ${a.id === article?.id ? "text-[#050E30]" : "text-[#c6cbd6]"}`}
                            >
                                <span className={`block text-[15px] font-bold text-[#C9A13B] transition-opacity duration-300 ${a.id === article?.id ? "opacity-100" : "opacity-50"}`}>{a.category}</span>
                                <span className="block mt-1.5 text-[clamp(24px,2.5vw,34px)] font-bold leading-[1.1] tracking-[-0.025em]">{a.title}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {article && (
                <div ref={pane} className="sticky top-28">
                    <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden mb-6 bg-[#F4F6F9]">
                        {items.map((a) => (
                            <div
                                key={a.id}
                                data-cover={a.id}
                                className="absolute inset-0 will-change-[clip-path,transform]"
                            >
                                {a.image ? <Image src={a.image} alt="" fill unoptimized sizes="50vw" className="object-cover" /> : <BlogCover title={a.title} />}
                            </div>
                        ))}
                    </div>
                    <p data-text className="text-[19px] leading-normal text-[#5d6577] mb-5 min-h-[86px] whitespace-pre-line">
                        {article.description.split("\n").slice(0, 2).join("\n")}
                    </p>
                    <div data-text className="flex items-center justify-between gap-6">
                        <span className="text-[15px] text-[#5d6577]">{article.authors} · {article.readTime}</span>
                        {article.link && (
                            <a
                                href={article.link.href}
                                target={article.link.external ? "_blank" : undefined}
                                rel={article.link.external ? "noopener noreferrer" : undefined}
                                className="group inline-flex items-center gap-2.5 font-bold cursor-pointer"
                            >
                                {readMore}
                                <span className="grid place-items-center w-[38px] h-[38px] rounded-full bg-[#050E30] text-white transition-all duration-150 ease-in-out group-hover:bg-[#C9A13B] group-hover:text-[#050E30] group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5">
                                    <ArrowRight size={18} className="rtl:rotate-180" />
                                </span>
                            </a>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
