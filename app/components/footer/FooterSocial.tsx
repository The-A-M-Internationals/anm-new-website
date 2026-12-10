'use client';

import { useIntlayer } from "next-intlayer";

const ICONS = {
    Instagram: "M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z",
    LinkedIn: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
    YouTube: "M21.7 8.037a4.26 4.26 0 0 0-.789-1.964 2.84 2.84 0 0 0-1.984-.839c-2.767-.2-6.926-.2-6.926-.2s-4.157 0-6.928.2a2.836 2.836 0 0 0-1.983.839 4.225 4.225 0 0 0-.79 1.965 30.146 30.146 0 0 0-.2 3.206v1.5a30.12 30.12 0 0 0 .2 3.206c.094.712.364 1.39.784 1.972.604.536 1.38.837 2.187.848 1.583.151 6.731.2 6.731.2s4.161 0 6.928-.2a2.844 2.844 0 0 0 1.985-.84 4.27 4.27 0 0 0 .787-1.965 30.12 30.12 0 0 0 .2-3.206v-1.516a30.672 30.672 0 0 0-.202-3.206Zm-11.692 6.554v-5.62l5.4 2.819-5.4 2.801Z",
};

/** Instagram, LinkedIn and YouTube links. */
export default function FooterSocial() {
    const content = useIntlayer("footer");
    const links: [keyof typeof ICONS, string][] = [
        ["Instagram", content.instagramLink?.value || "#"],
        ["LinkedIn", content.linkedinLink?.value || "#"],
        ["YouTube", content.youtubeLink?.value || "#"],
    ];
    return (
        <div className="mt-4">
            <div className="text-lg md:text-xl font-medium text-[#C9A84C] mb-3">{content.followUs?.value || "Follow Us"}</div>
            <div className="flex items-center gap-5">
                {links.map(([name, href]) => (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                        className="h-11 w-11 -m-2.5 flex items-center justify-center text-white cursor-pointer transition-all duration-150 ease-in-out hover:text-[#C9A84C] hover:-translate-y-0.5">
                        <svg className="w-6 h-6" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                            <path fillRule="evenodd" clipRule="evenodd" d={ICONS[name]} />
                        </svg>
                    </a>
                ))}
            </div>
        </div>
    );
}
