"use client";

import { useRef, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useIntlayer } from "next-intlayer";
import { getLocalizedPath } from "@/lib/getLocalizedPath";
import { handleHashLink } from "@/lib/handleHashLink";
import { AppLocale } from "@/types/locale";
import ServicePanel, { type AiService } from "./ServicePanel";
import { useServicePin } from "./useServicePin";

/**
 * AI services: a white sheet that slides up over the hero. The three services are a list of large
 * names; the one in focus (by scroll or click) is dark, shows its line, and fills the panel beside it.
 */
const AiAutomationsServices = () => {
    const router = useRouter();
    const params = useParams();
    const locale = ((params?.locale as string) || "en") as AppLocale;
    const c = useIntlayer("aiAutomations");
    const [active, setActive] = useState(0);
    const pin = useRef<HTMLElement>(null);

    const contact = getLocalizedPath(locale, "/contact#form");
    const services: AiService[] = [
        { title: c.buildAgentTitle.value, description: c.buildAgentDescription.value, badge: c.comingSoon.value, href: getLocalizedPath(locale, "/features"),
          items: [c.buildAgentService1.value, c.buildAgentService2.value, c.buildAgentService3.value] },
        { title: c.epmAutomationTitle.value, description: c.epmAutomationDescription.value, badge: null, href: contact,
          items: [c.epmAutomationService1.value, c.epmAutomationService2.value, c.epmAutomationService3.value] },
        { title: c.ociAITitle.value, description: c.ociAIDescription.value, badge: null, href: contact,
          items: [c.ociAIService1.value, c.ociAIService2.value, c.ociAIService3.value] },
    ];
    useServicePin(pin, services.length, setActive);

    return (
        <section id="ai-automation-services" ref={pin} className="relative rounded-t-[22px] bg-white text-[#0b1433] md:rounded-t-[30px] motion-safe:h-[300vh]">
            <div className="sticky top-0 mx-auto grid h-screen w-[min(100%-32px,1280px)] grid-cols-1 content-center items-center gap-[18px] md:grid-cols-[5fr_6fr] md:gap-12">
                <div>
                    <p className="text-sm font-medium text-[#0b1433]/55">{c.servicesTitle.value}</p>
                    <h2 className="mb-2.5 mt-3 text-[clamp(26px,3vw,44px)] font-medium leading-[1.05] tracking-[-0.03em] md:mb-7 rtl:leading-[1.3] rtl:tracking-normal">{c.servicesSubtitle.value}</h2>
                    {services.map((s, i) => (
                        <button key={s.title} onClick={() => setActive(i)} aria-current={i === active}
                            className={`block w-full cursor-pointer py-1.5 text-start text-2xl font-medium leading-[1.12] tracking-[-0.03em] transition-colors duration-300 ease-in-out md:text-[clamp(24px,3.2vw,50px)] rtl:leading-[1.4] rtl:tracking-normal ${i === active ? "text-[#0b1433]" : "text-[#0b1433]/20 hover:text-[#0b1433]/50"}`}>
                            {s.title}
                        </button>
                    ))}
                    <p className="mt-2 min-h-[3em] max-w-[36ch] text-sm leading-normal text-[#0b1433]/70 md:mt-[22px] md:text-base">{services[active].description}</p>
                </div>
                <ServicePanel service={services[active]} index={active} more={c.learnMore.value} onGo={(e, href) => handleHashLink(e, href, router)} />
            </div>
        </section>
    );
};

export default AiAutomationsServices;
