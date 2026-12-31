"use client";
import { useRef } from "react";
import RollLabel from "./RollLabel";
import { useInnovationTrail } from "./useInnovationTrail";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useIntlayer, useLocale } from "next-intlayer";
import "./innovation.content";

import { handleHashLink } from "@/lib/handleHashLink";

/** Closing banner with one action: Book a Consultation. On desktop the pointer leaves a trail of photos. */
const Innovation = () => {
    const router = useRouter();
    const path = usePathname();
    const content = useIntlayer("innovation");
    const { locale } = useLocale();
    const ref = useRef<HTMLDivElement>(null);
    useInnovationTrail(ref);
    return (
        <div ref={ref} className={`${path === '/events' || path === '/success-stories' ? 'hidden' : ''} relative bg-gradient-to-br bg-[#0F1E4D] min-h-[200px] overflow-hidden py-10 md:py-16 lg:min-h-[78vh] lg:flex lg:items-center lg:justify-center`}>
            {/* Left decorative icon */}
            <div className="absolute -top-3 -start-4 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
                <Image
                    src="/left.svg"
                    alt="Left Decorative Icon"
                    fill
                    sizes="192px"
                    className="opacity-50 sm:opacity-60 md:opacity-80 object-contain rtl:-scale-x-100"
                />
            </div>

            {/* Main content */}
            <div className="relative z-10 text-center px-4 max-w-5xl lg:max-w-[1100px] mx-auto flex flex-col items-center lg:pointer-events-none">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[clamp(44px,7.4vw,112px)] lg:leading-[0.98] lg:tracking-[-0.035em] font-bold text-white mb-4 sm:mb-6">
                    {content?.heading?.value}
                </h2>

                <p className="text-sm md:text-base lg:text-[19px] lg:font-normal lg:text-white/80 lg:max-w-[520px] text-white font-semibold mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto">
                    {content?.description?.value}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center lg:pointer-events-auto">
                    <button 
                        onClick={(e) => {
                            const link = `/${locale}/contact#form`;
                            if (!handleHashLink(e, link, router)) {
                                router.push(link);
                            }
                        }} 
                        className="px-6 py-2.5 sm:px-8 sm:py-3 bg-[#D4AF37] cursor-pointer hover:scale-105 text-[#000000] text-sm sm:text-base font-semibold rounded-full transition-all duration-200 w-full sm:w-auto"
                    >
                        <RollLabel>{content?.epmButton?.value}</RollLabel>
                    </button>
                </div>
            </div>

            {/* Right decorative icon */}
            <div className="absolute -end-2 -bottom-5 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40">
                <Image
                    src="/right.svg"
                    alt="Right Decorative Icon"
                    fill
                    sizes="160px"
                    className="opacity-50 sm:opacity-60 md:opacity-80 object-contain rtl:-scale-x-100"
                />
            </div>
        </div>
    );
}

export default Innovation;