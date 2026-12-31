'use client';

import Image from "next/image";
import { useRef } from "react";
import { useIntlayer } from "next-intlayer";
import "./footer.content";
import OraclePartnerBadge from "./OraclePartnerBadge";
import FooterContact from "./footer/FooterContact";
import FooterLinks from "./footer/FooterLinks";
import FooterNewsletter from "./footer/FooterNewsletter";
import { useFooterMotion } from "./footer/useFooterMotion";

/**
 * Site footer: the site navy, the brand line and columns on top, and the company name in
 * very large letters rising from the bottom edge (it stays cropped by the edge on purpose).
 */
const Footer = () => {
    const content = useIntlayer("footer");
    const ref = useRef<HTMLElement>(null);
    useFooterMotion(ref);
    const fine = "text-xs sm:text-sm text-white/65";
    // One combined Privacy & Terms document
    const privacy = (
        <a href="https://privacy-policy.theaminternationals.com/" target="_blank" rel="noopener noreferrer"
            className="w-fit cursor-pointer transition-colors duration-150 ease-in-out hover:text-[#C9A84C]">
            {content.privacyTerms?.value || "Privacy & Terms"}
        </a>
    );

    return (
        <footer ref={ref} className="site-footer relative flex flex-col overflow-hidden text-white border-t border-white/10 bg-[linear-gradient(180deg,#0F1E4D_0%,#0D1B3E_40%,#050E30_100%)]">
            <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10 md:px-14 pt-12 md:pt-16">
                {/* Brand lockup and the company line */}
                <div data-foot-col className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="flex items-center gap-3 -ms-3">
                        <Image src="/new-logo.png" alt="The A&M Internationals" width={300} height={300} className="w-36 min-[380px]:w-44 lg:w-48 h-auto object-contain shrink-0" />
                        <span className="h-10 lg:h-12 w-px shrink-0 bg-white/25" aria-hidden />
                        <OraclePartnerBadge tone="dark" className="h-6 min-[380px]:h-9 lg:h-10 w-auto shrink-0" />
                    </div>
                    <p className="text-[clamp(22px,2.6vw,40px)] font-medium leading-[1.05] tracking-[-0.02em] md:text-end text-white">{content?.tagline?.value}</p>
                </div>

                {/* On wide screens the copyright and the Privacy & Terms link sit on one level in the free space: copyright under the address, the link under Follow us */}
                <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1fr] gap-x-10 gap-y-12">
                    <div data-foot-col className="flex flex-col">
                        <FooterContact />
                        <div className={`hidden xl:flex mt-auto pt-8 pb-11 flex-col ${fine}`}>
                            <span className="mb-4 h-px w-12 bg-[#C9A84C]/70" aria-hidden />
                            <span>{content?.copyright?.value || ""}</span>
                        </div>
                    </div>
                    <FooterLinks />
                    <div className="flex flex-col">
                        <FooterNewsletter />
                        <div className={`hidden xl:flex mt-auto pt-8 pb-11 flex-col ${fine}`}>
                            <span className="mb-4 h-px w-12 bg-[#C9A84C]/70" aria-hidden />
                            {privacy}
                        </div>
                    </div>
                </div>

                {/* Phones and tablets: the same two items as one row under the columns */}
                <div className={`xl:hidden mt-8 md:mt-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 ${fine}`}>
                    <span>{content?.copyright?.value || ""}</span>
                    {privacy}
                </div>
            </div>

            {/* The name, very large, cropped by the bottom edge. Decorative, so hidden from screen readers. */}
            <div data-foot-mark aria-hidden dir="ltr"
                className="pointer-events-none select-none mt-auto pt-10 xl:pt-16 text-center whitespace-nowrap font-medium text-[27.5vw] leading-[0.74] tracking-[-0.06em] text-transparent bg-clip-text bg-[linear-gradient(180deg,#E3C973_8%,rgba(201,168,76,0.14)_86%)] will-change-transform">
                The A&amp;M
            </div>
        </footer>
    );
};

export default Footer;
