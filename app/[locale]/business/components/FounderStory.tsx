"use client";

import Image from "next/image";
import { useRef } from "react";
import { useFounderStory } from "./useFounderStory";

export type Founder = { title: string; image: string; description: string; fullBio: string; role: string };

/**
 * One founder. Desktop: the section holds the screen while the large photo travels into the sentence and the
 * bio fills in (see useFounderStory). Phones and reduced motion: photo, sentence, name and bio simply stacked.
 */
export default function FounderStory({ founder, dark }: { founder: Founder; dark: boolean }) {
    const ref = useRef<HTMLElement>(null);
    useFounderStory(ref);

    const words = founder.description.split(" ").filter(Boolean);
    // the photo sits after the first comma (and a following "and"), or failing that just past the middle
    const comma = words.findIndex((w) => /[,،]$/.test(w));
    const at = comma < 0 || comma > words.length - 2 ? Math.floor(words.length / 2) + 1 : comma + (/^(and|or|but)$/i.test(words[comma + 1]) ? 2 : 1);
    // names stored in capitals are shown in normal case here; other scripts are left as they are
    const name = founder.title === founder.title.toUpperCase() ? founder.title.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : founder.title;
    const paras = founder.fullBio.split(/\n\s*\n/).filter(Boolean);
    const [first, ...rest] = name.split(" ");
    const tone = dark ? "bg-[#0d1b3e] text-white" : "bg-[#FFFBED] text-[#0b1433]";
    const gold = dark ? "text-[#e3c973]" : "text-[#a37f1f]";
    const word = (w: string, i: number) => <span key={i}><span data-word className="inline-block">{w}</span> </span>;

    return (
        <section ref={ref} className={`no-global-reveal relative ${tone} lg:motion-safe:h-[620vh]`}>
            <div data-pin className="relative flex flex-col justify-center overflow-hidden px-6 py-16 lg:px-[5.5vw] lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-screen lg:motion-safe:py-0">
                <p className="max-w-[15.5ch] text-[11vw] font-bold leading-none tracking-[-0.04em] rtl:tracking-normal rtl:leading-[1.25] lg:text-[min(6.1vw,11.6vh)]">
                    {words.slice(0, at).map(word)}
                    <span data-slot aria-hidden className="mx-[0.08em] hidden h-[1em] w-[1em] align-[-0.16em] lg:motion-safe:inline-block" />{" "}
                    {words.slice(at).map((w, i) => word(w, at + i))}
                </p>

                <div data-who className="mt-6 lg:mt-[3.4vh]">
                    <h4 className="text-[22px] font-bold tracking-[-0.02em] rtl:tracking-normal lg:text-[min(2.6vw,4.6vh)]">{name}</h4>
                    <p className={`mt-1 text-[15px] font-medium lg:mt-[0.5vh] lg:text-[min(1.5vw,2.7vh)] ${gold}`}>{founder.role}</p>
                </div>

                <div className="mt-5 grid max-w-[1360px] gap-4 lg:mt-[3vh] lg:grid-cols-2 lg:gap-[4vw]">
                    {paras.map((p, k) => (
                        <p key={k} data-para className="text-[15px] leading-[1.5] lg:text-[clamp(16px,min(1.5vw,2.85vh),24px)]">
                            {p.split(" ").map((w, i) => <span key={i} data-bw>{w} </span>)}
                        </p>
                    ))}
                </div>

                {/* the photo: a plain block on phones; on desktop the hook sizes it and moves it */}
                <div data-fly className="relative order-first mb-8 aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-2xl bg-[#2b2b2b] lg:motion-safe:absolute lg:motion-safe:z-[3] lg:motion-safe:order-none lg:motion-safe:mb-0 lg:motion-safe:aspect-auto lg:motion-safe:h-[76vh] lg:motion-safe:w-[44vw] lg:motion-safe:max-w-none lg:motion-safe:rounded-none lg:motion-safe:will-change-transform">
                    <Image src={founder.image} alt={founder.title} fill loading="eager" sizes="(min-width: 1024px) 44vw, 90vw" className="object-cover object-[50%_14%]" />
                </div>

                {/* large name beside the photo before the story starts (desktop only) */}
                <div data-cap aria-hidden className="pointer-events-none absolute bottom-[6vh] start-[5.5vw] z-[4] hidden lg:motion-safe:block">
                    <p className="text-[min(7vw,13vh)] font-bold leading-[0.9] tracking-[-0.04em] rtl:tracking-normal rtl:leading-[1.2]">{first}<br />{rest.join(" ")}</p>
                    <p className={`mt-[1.2vh] text-[min(1.7vw,3vh)] font-medium ${gold}`}>{founder.role}</p>
                </div>
            </div>
        </section>
    );
}
