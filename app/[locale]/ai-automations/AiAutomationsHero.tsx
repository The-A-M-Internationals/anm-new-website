"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useIntlayer, useLocale } from "next-intlayer";
import gsap from "gsap";
import { getLocalizedPath } from "@/lib/getLocalizedPath";
import { AppLocale } from "@/types/locale";
import { handleHashLink } from "@/lib/handleHashLink";
import LightRibbons from "./LightRibbons";

const btn = "inline-block cursor-pointer rounded-full px-7 py-3.5 text-[15px] font-medium transition-all duration-150 ease-in-out hover:-translate-y-0.5";

/** AI Automations hero: ribbons of light behind a large headline set low on the start side. */
const AIAutomationsHero = () => {
    const router = useRouter();
    const { locale } = useLocale();
    const content = useIntlayer("aiAutomations");
    const copy = useRef<HTMLDivElement>(null);

    // The lines rise in one after another; with reduced motion they are simply there
    useEffect(() => {
        const el = copy.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from(el.children, { y: 34, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.2 });
        });
        return () => mm.revert();
    }, []);

    const toServices = () => document.getElementById("ai-automation-services")?.scrollIntoView({ behavior: "smooth" });
    const toContact = (e: React.MouseEvent) => {
        const link = getLocalizedPath(locale as AppLocale, "/contact#form");
        if (!handleHashLink(e, link, router)) router.push(link);
    };

    return (
        <section className="relative flex h-screen min-h-[560px] items-end overflow-hidden bg-[radial-gradient(110%_90%_at_70%_60%,#0d1c58,#050b26_70%)] rtl:bg-[radial-gradient(110%_90%_at_30%_60%,#0d1c58,#050b26_70%)]">
            <LightRibbons />

            <div ref={copy} data-ai-hero-copy className="relative z-10 mx-auto w-[min(100%-32px,1280px)] pb-[10vh] pt-28 text-start text-white">
                <p className="text-sm font-medium text-[#E3C973]">{content.heroBadge.value}</p>
                <h1 className="mt-3.5 max-w-[12ch] text-[clamp(40px,7vw,112px)] font-medium leading-[0.98] tracking-[-0.04em] rtl:leading-[1.2] rtl:tracking-normal">
                    {content.heroTitle.value} <span className="text-[#E3C973]">{content.heroSubtitle.value}</span>
                </h1>
                <p className="mt-5 max-w-[44ch] text-[clamp(15px,1.25vw,19px)] leading-[1.45] text-white/80">{content.heroDescription.value}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                    <button onClick={toServices} className={`${btn} bg-[#E3C973] text-[#0b1433]`}>{content.exploreServices.value}</button>
                    <button onClick={toContact} className={`${btn} text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]`}>{content.bookConsultation.value}</button>
                </div>
            </div>
        </section>
    );
};

export default AIAutomationsHero;
