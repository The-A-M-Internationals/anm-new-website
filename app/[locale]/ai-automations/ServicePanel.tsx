"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ParticleStage from "./ParticleStage";

export type AiService = { title: string; description: string; badge: string | null; items: string[]; href: string };
type Props = { service: AiService; index: number; more: string; onGo: (e: React.MouseEvent, href: string) => void };

/**
 * The window beside the list: a live cloud of gold points takes a different form for the service in
 * focus (see ParticleStage), with its three points set over the foot of the picture as plain large text.
 */
export default function ServicePanel({ service, index, more, onGo }: Props) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(el.querySelectorAll("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.09, delay: 0.15, overwrite: true });
            gsap.fromTo(el.querySelectorAll("[data-fade]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 0.5, overwrite: true });
        });
        return () => mm.revert();
    }, [index]);

    return (
        <div ref={ref} className="relative aspect-[5/4.4] overflow-hidden rounded-[20px] bg-[#050b26] text-white md:aspect-[5/4]">
            <ParticleStage shape={index} />
            {/* Darkens only the foot of the picture so the text stays readable */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,38,0)_45%,rgba(5,11,38,0.88)_100%)]" />

            {service.badge && (
                <span data-fade className="absolute start-[clamp(18px,3vw,36px)] top-[clamp(18px,3vw,36px)] rounded-full bg-[#E3C973] px-3 py-1 text-xs font-medium text-[#0b1433]">{service.badge}</span>
            )}

            <div className="absolute inset-x-0 bottom-0 p-[clamp(18px,3vw,36px)]">
                <ul>
                    {service.items.map((item) => (
                        <li key={item} className="overflow-hidden">
                            <span data-line className="block py-0.5 text-[clamp(19px,2.2vw,32px)] font-medium leading-[1.18] tracking-[-0.02em] rtl:leading-[1.5] rtl:tracking-normal">{item}</span>
                        </li>
                    ))}
                </ul>
                <Link data-fade href={service.href} onClick={(e) => onGo(e, service.href)}
                    className="mt-4 inline-block cursor-pointer text-[15px] font-medium text-white underline decoration-[#E3C973] decoration-2 underline-offset-[6px] transition-opacity duration-150 ease-in-out hover:opacity-80">
                    {more}
                </Link>
            </div>
        </div>
    );
}
