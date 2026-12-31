"use client";

import { useRef } from "react";
import Image from "next/image";
import { useIntlayer } from "next-intlayer";
import { useCsrFocus } from "./useCsrFocus";

// where each photo sits in the field (wide screens), and how far it drifts with the pointer
const SPOTS = [
    { photo: "/redesign/impact-education-c.jpg", box: "start-[6%] top-[8%] w-[38%]", depth: 26 },
    { photo: "/redesign/impact-sustainability.jpg", box: "start-[52%] top-[30%] w-[42%]", depth: 40 },
    { photo: "/redesign/impact-community.jpg", box: "start-[14%] top-[54%] w-[34%]", depth: 32 },
];
// background photos: always soft, they only add depth
const EXTRAS = [
    { photo: "/redesign/impact-extra-1.jpg", box: "start-[60%] top-[2%] w-[18%]", depth: 12 },
    { photo: "/redesign/impact-extra-2.jpg", box: "start-[56%] top-[76%] w-[20%]", depth: 14 },
];
const frame = "absolute inset-0 overflow-hidden rounded-[14px] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

/** Corporate Social Responsibility "in focus": the pointed-at cause and its photo turn sharp, the rest stay soft */
export default function CsrFocus() {
    const content = useIntlayer("impactsChildWelfare");
    const ref = useRef<HTMLElement>(null);
    const causes = content.csrPillars.map((p: { title: { value: string }; description: { value: string } }, i: number) => ({
        title: p.title.value, description: p.description.value, ...SPOTS[i % SPOTS.length],
    }));
    const { active, hold, release } = useCsrFocus(ref, causes.length);
    const pick = (i: number) => ({ onPointerEnter: () => hold(i), onPointerLeave: release, onFocus: () => hold(i), onBlur: release, onClick: () => hold(i) });

    return (
        <section ref={ref} className="bg-[#FFFBED] px-6 py-16 text-[#050E30] md:px-12 lg:px-[5vw] lg:py-24">
            <div className="mx-auto grid max-w-[1600px] gap-12 lg:min-h-[max(640px,84vh)] lg:grid-cols-[46%_54%] lg:gap-0">
                <div className="relative z-[3] self-center">
                    <h2 className="text-[clamp(36px,4.6vw,72px)] font-bold leading-none tracking-[-0.035em]">{content.csrTitle.value}</h2>
                    <p className="mt-6 max-w-[520px] text-[17px] leading-[1.55] text-[#5d6577]">{content.csrDescription.value}</p>
                    <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-1.5">
                        {causes.map((c: { title: string }, i: number) => (
                            <li key={c.title}>
                                <button
                                    type="button"
                                    aria-pressed={i === active}
                                    {...pick(i)}
                                    className={`text-[clamp(24px,2.5vw,36px)] font-bold tracking-[-0.02em] cursor-pointer transition-colors duration-300 ${i === active ? "text-[#050E30]" : "text-[#c9c3a8]"}`}
                                >
                                    {c.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                    {/* every sentence is stacked in the same place, so the block keeps one height while they change */}
                    <div className="mt-3.5 grid max-w-[460px]">
                        {causes.map((c: { title: string; description: string }, i: number) => (
                            <p key={c.title} aria-hidden={i !== active} className={`col-start-1 row-start-1 text-[19px] leading-normal transition-[opacity,transform] duration-500 motion-reduce:transition-none ${i === active ? "opacity-100" : "translate-y-2.5 opacity-0"}`}>
                                {c.description}
                            </p>
                        ))}
                    </div>
                </div>

                <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto">
                    {EXTRAS.map((x) => (
                        <figure key={x.photo} data-depth={x.depth} className={`absolute aspect-[4/5] ${x.box}`}>
                            <div className={`${frame} scale-[0.86]`}><Image src={x.photo} alt="" fill sizes="20vw" className="scale-110 object-cover blur-[6px]" /></div>
                        </figure>
                    ))}
                    {causes.map((c: { title: string; photo: string; box: string; depth: number }, i: number) => (
                        <figure key={c.title} data-depth={c.depth} {...pick(i)} className={`absolute aspect-[4/5] cursor-pointer ${c.box} ${i === active ? "z-[2]" : ""}`}>
                            <div className={`${frame} ${i === active ? "scale-[1.08]" : "scale-[0.86]"}`}>
                                <Image src={c.photo} alt="" fill sizes="(min-width: 1024px) 25vw, 45vw" className="scale-110 object-cover blur-[7px]" />
                                <Image src={c.photo} alt="" fill sizes="(min-width: 1024px) 25vw, 45vw" className={`object-cover transition-opacity duration-[600ms] motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`} />
                            </div>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
