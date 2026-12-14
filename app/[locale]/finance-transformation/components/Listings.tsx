'use client';

import { useSyncExternalStore } from "react";
import { useIntlayer, useLocale } from "next-intlayer";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { handleHashLink } from "@/lib/handleHashLink";
import ServiceList from "./stage/ServiceList";
import ServiceStage from "./stage/ServiceStage";
import type { Service } from "./stage/types";

/** Addresses other pages link to (…/finance-transformation#tax-reporting), in the order the services are listed */
const IDS = [
    ["planning-budgeting", "profitability-cost", "financial-consolidation", "account-reconciliation", "enterprise-data", "narrative-reporting", "tax-reporting", "data-integration", "esg-reporting"],
    ["consulting-as-service", "epm-solution-management", "monthly-update-testing", "monthly-maintenance", "epm-staffing"],
];

type Txt = { value: string };
type RawService = { title: Txt; description: Txt; tags: Txt[] };

const WIDE = "(min-width: 1024px)";
const watchWide = (onChange: () => void) => {
    const mq = window.matchMedia(WIDE);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
};

/**
 * The Finance services. Large screens get the stage (one service at a time, with its visual lesson);
 * phones and tablets, and the server's first HTML, get the plain list.
 */
const Listings = () => {
    const content = useIntlayer("financeTransformationListings");
    const card = useIntlayer("financeTransformationServiceCard");
    const { locale } = useLocale();
    const router = useRouter();
    const wide = useSyncExternalStore(watchWide, () => window.matchMedia(WIDE).matches, () => false);

    const groups: [string, RawService[]][] = [
        [content.sectionTitle.value, content.services as unknown as RawService[]],
        [content.managedServiceTitle.value, content.managedServices as unknown as RawService[]],
    ];
    const services: Service[] = groups.flatMap(([group, list], groupIndex) => list.map((s, k) => ({
        id: IDS[groupIndex]?.[k] ?? `service-${groupIndex}-${k}`,
        group, groupIndex,
        title: s.title.value,
        description: s.description.value,
        tags: s.tags.map((tag) => tag.value),
    })));
    const labels = { pause: card.pause.value, play: card.play.value, previous: card.previous.value, next: card.next.value };

    return (
        <div className="bg-white">
            {wide ? <ServiceStage services={services} labels={labels} /> : <ServiceList services={services} />}

            <div className="flex justify-center pb-16 pt-6 md:pb-24">
                <button
                    onClick={(e) => {
                        const link = `/${locale}/contact#form`;
                        if (!handleHashLink(e, link, router)) router.push(link);
                    }}
                    className="flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37] px-8 py-4 text-xl font-bold text-black shadow-lg transition-all duration-150 ease-in-out hover:scale-105"
                >
                    {card.exploreCta.value}
                    <ArrowRight className="h-6 w-6 rtl:rotate-180" />
                </button>
            </div>
        </div>
    );
};

export default Listings;
