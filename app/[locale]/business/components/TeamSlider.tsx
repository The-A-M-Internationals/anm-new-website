'use client';

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTeamSlider } from "./useTeamSlider";

export type TeamMember = { name: string; role: string; image: string };

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
const arrow = "pointer-events-auto grid size-12 cursor-pointer place-items-center text-white transition-all duration-150 ease-in-out hover:scale-110 hover:text-[#e3c973] disabled:cursor-default disabled:opacity-20 disabled:hover:scale-100 disabled:hover:text-white";

/**
 * The team as a centre slider: the person in the middle is large and in colour with their name on the
 * photo, everyone else waits small and grey at the sides. Arrows, arrow keys, a swipe or a click on a
 * small photo move along. Works for any number of people; someone without a photo shows their initials.
 */
export default function TeamSlider({ people, title, lede, rtl }: { people: TeamMember[]; title: string; lede: string; rtl: boolean }) {
    const ref = useRef<HTMLElement>(null);
    const { at, go, step, swipe } = useTeamSlider(ref, people.length, rtl);

    return (
        <section ref={ref} id="leadership-team"
            onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
            className="no-global-reveal relative w-full overflow-hidden bg-[#0d1b3e] pb-16 pt-14 text-white lg:pb-24 lg:pt-20">
            <div className="flex flex-col gap-4 px-6 md:flex-row md:items-start md:justify-between lg:px-[5.5vw]">
                <h4 className="text-[clamp(44px,8.4vw,150px)] font-medium uppercase leading-[0.92] tracking-[-0.045em] rtl:leading-[1.1] rtl:tracking-normal">
                    {title.split(" ").map((word, i) => (
                        <span key={i} className={`block overflow-hidden pb-[0.06em] ${i ? "ps-[1.1em]" : ""}`}>
                            <span data-rise className="block">{word}</span>
                        </span>
                    ))}
                </h4>
                <p className="max-w-[34ch] text-base text-white/70 md:pt-4 md:text-lg">{lede}</p>
            </div>

            <div data-stage {...swipe} className="invisible relative mt-10 h-[calc(var(--a)*1.36)] touch-pan-y opacity-0 [--a:min(44svh,74vw)] lg:-mt-6">
                {people.map((person, k) => {
                    const on = k === at;
                    return (
                        <button key={k} type="button" data-member onClick={() => go(k)} aria-label={person.name} aria-current={on}
                            className={`absolute bottom-0 start-0 h-[calc(var(--a)*1.36)] w-[var(--a)] origin-bottom-left overflow-hidden bg-[#17295a] text-start transition-[border-radius] duration-700 ease-out will-change-transform rtl:origin-bottom-right ${on ? "cursor-default rounded-se-[9rem]" : "cursor-pointer rounded-t-[6rem]"}`}>
                            {person.image ? (
                                <Image src={person.image} alt="" fill sizes="(min-width: 1024px) 480px, 74vw"
                                    className={`object-cover object-[50%_16%] transition-[filter] duration-500 ease-out ${on ? "" : "brightness-[0.55] grayscale"}`} />
                            ) : (
                                <span className="absolute inset-0 grid place-items-center text-[clamp(48px,7vw,110px)] font-medium text-[#e3c973]">{initials(person.name)}</span>
                            )}
                            <span className={`absolute inset-x-0 bottom-0 block bg-gradient-to-t from-[#0d1b3e]/90 to-transparent px-5 pb-5 pt-16 transition-opacity duration-500 ease-out ${on ? "opacity-100 delay-300" : "opacity-0"}`}>
                                <span className="block text-[clamp(26px,3.2vw,50px)] font-medium leading-none tracking-[-0.03em] rtl:leading-[1.3] rtl:tracking-normal">{person.name}</span>
                                <span className="mt-2 block text-sm text-[#e3c973] md:text-[15px]">{person.role}</span>
                            </span>
                        </button>
                    );
                })}

                <div className="pointer-events-none absolute inset-x-0 top-[40%] z-10 mx-auto flex w-[min(calc(var(--a)+9rem),100%)] justify-between px-1">
                    <button type="button" aria-label="Previous" disabled={at === 0} onClick={() => go(at - 1)} className={arrow}>
                        <ArrowLeft className="size-8 rtl:-scale-x-100" strokeWidth={1.5} />
                    </button>
                    <button type="button" aria-label="Next" disabled={at === people.length - 1} onClick={() => go(at + 1)} className={arrow}>
                        <ArrowRight className="size-8 rtl:-scale-x-100" strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        </section>
    );
}
