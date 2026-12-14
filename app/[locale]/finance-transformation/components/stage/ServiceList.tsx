import { Fragment } from "react";
import { CircleCheck } from "lucide-react";
import type { Service } from "./types";

/**
 * The Finance services on phones and tablets, where holding the screen for fourteen steps would be
 * tiring: a plain list under each group name, with every service's description and what it includes.
 * This is also what the server sends, so the text is in the page before any script runs.
 */
export default function ServiceList({ services }: { services: Service[] }) {
    return (
        <div className="bg-white px-5 py-12 text-[#050E30] sm:px-8 md:py-16">
            {services.map((s, k) => (
                <Fragment key={s.id}>
                    {(k === 0 || services[k - 1].groupIndex !== s.groupIndex) && (
                        <p id={s.groupIndex === 1 ? "managed-services" : undefined}
                            className={`mb-2 scroll-mt-24 text-xl font-semibold text-[#ab8d2b] md:text-2xl ${k ? "mt-12" : ""}`}>
                            {s.group}
                        </p>
                    )}
                    <article id={s.id} className="scroll-mt-24 border-t border-[#050E30]/15 py-8">
                        <h3 className="text-[28px] font-bold leading-[1.08] tracking-[-0.03em] rtl:leading-[1.35] rtl:tracking-normal md:text-4xl">{s.title}</h3>
                        <p className="mt-3 max-w-[60ch] text-base leading-relaxed md:text-lg">{s.description}</p>
                        <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                            {s.tags.map((tag) => (
                                <li key={tag} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug">
                                    <CircleCheck aria-hidden className="mt-0.5 size-[18px] flex-none text-[#C9A13B]" strokeWidth={1.8} />
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    </article>
                </Fragment>
            ))}
        </div>
    );
}
