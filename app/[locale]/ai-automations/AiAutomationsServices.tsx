"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useIntlayer } from "next-intlayer";
import { getLocalizedPath } from "@/lib/getLocalizedPath";
import { handleHashLink } from "@/lib/handleHashLink";
import { AppLocale } from "@/types/locale";
import ServiceRows from "./stage/ServiceRows";
import StagePanel from "./stage/StagePanel";
import type { AiService, StageDict } from "./stage/types";
import { useServicePin } from "./useServicePin";

/**
 * AI services: a white sheet that slides up over the hero. The three services are ruled rows; the one
 * in focus (by scroll or click) opens, and the panel beside it acts out what that service does.
 */
const AiAutomationsServices = () => {
    const router = useRouter();
    const params = useParams();
    const locale = ((params?.locale as string) || "en") as AppLocale;
    const c = useIntlayer("aiAutomations");
    const w = useIntlayer("aiStage") as unknown as StageDict;
    const [active, setActive] = useState(0);
    const pin = useRef<HTMLElement>(null);

    const contact = getLocalizedPath(locale, "/contact#form");
    const says = w.says.map((group) => group.map((line) => line.value));
    const services: AiService[] = [
        { title: c.buildAgentTitle.value, description: c.buildAgentDescription.value, badge: c.comingSoon.value, href: getLocalizedPath(locale, "/features"), says: says[0],
          items: [c.buildAgentService1.value, c.buildAgentService2.value, c.buildAgentService3.value] },
        { title: c.epmAutomationTitle.value, description: c.epmAutomationDescription.value, badge: null, href: contact, says: says[1],
          items: [c.epmAutomationService1.value, c.epmAutomationService2.value, c.epmAutomationService3.value] },
        { title: c.ociAITitle.value, description: c.ociAIDescription.value, badge: null, href: contact, says: says[2],
          items: [c.ociAIService1.value, c.ociAIService2.value, c.ociAIService3.value] },
    ];
    useServicePin(pin, services.length, setActive);

    // Clicking a name scrolls to that service's stretch of the pinned section; without the pin (reduced motion) it just opens
    const pick = useCallback((i: number) => {
        const el = pin.current, room = el ? el.offsetHeight - window.innerHeight : 0;
        if (!el || room <= 0) return setActive(i);
        const top = el.getBoundingClientRect().top + window.scrollY + (room * (i + 0.5)) / services.length;
        if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.1 }); else window.scrollTo({ top, behavior: "smooth" });
    }, [services.length]);

    return (
        <section id="ai-automation-services" ref={pin} className="ais relative rounded-t-[22px] bg-white text-[#0b1433] md:rounded-t-[30px] motion-safe:h-[300vh]">
            <div className="sticky top-0 mx-auto grid h-screen w-[min(100%-32px,1280px)] grid-cols-1 content-center items-center gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6.4fr)] md:gap-16">
                <div>
                    <p className="flex items-center gap-3 text-sm font-semibold before:h-[3px] before:w-[34px] before:rounded-sm before:bg-[#E3C973] before:content-['']">{c.servicesTitle.value}</p>
                    <h2 className="mb-3 mt-2 max-w-[22ch] text-[clamp(18px,2.1vw,32px)] font-medium leading-[1.14] tracking-[-0.025em] text-[#0b1433]/55 md:mb-7 md:mt-3.5 rtl:leading-[1.4] rtl:tracking-normal">{c.servicesSubtitle.value}</h2>
                    <ServiceRows services={services} active={active} more={c.learnMore.value} onPick={pick} onGo={(e, href) => handleHashLink(e, href, router)} />
                </div>
                <StagePanel active={active} services={services} words={w} />
            </div>
        </section>
    );
};

export default AiAutomationsServices;
