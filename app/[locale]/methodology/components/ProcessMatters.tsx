'use client';

import { useRef } from "react";
import { useIntlayer } from "next-intlayer";
import ProcessIcon from "./ProcessIcons";
import { useProcessDraw } from "./useProcessDraw";

/**
 * "Why Process Matters": a large heading, the intro set to the end side, then the three points in
 * ruled cells, each with a line drawing that draws itself.
 */
const ProcessMatters = () => {
    const content = useIntlayer("processMatter");
    const ref = useRef<HTMLElement>(null);
    useProcessDraw(ref);

    const points = [
        [content.benefitsTitle1, content.benefitsDescription1],
        [content.benefitsTitle2, content.benefitsDescription2],
        [content.benefitsTitle3, content.benefitsDescription3],
    ];
    const rule = "border-[#0b1433]/20";

    return (
        <section id="process" ref={ref} className="no-global-reveal bg-[#FFFBED] px-4 py-10 text-[#0b1433] md:py-16">
            <div className="mx-auto w-full max-w-[1280px]">
                <h2 className="max-w-[14ch] text-[clamp(36px,5.6vw,88px)] font-medium leading-none tracking-[-0.035em] rtl:leading-[1.25] rtl:tracking-normal">
                    {String(content.title.value).split(" ").map((word, i) => (
                        <span key={i} className="inline-block overflow-hidden align-top pe-[0.24em]">
                            <span data-word className="inline-block">{word}</span>
                        </span>
                    ))}
                </h2>
                <p data-lede className="ms-0 mt-4 max-w-[52ch] md:mt-2 lg:-mt-4 text-[clamp(15px,1.25vw,19px)] leading-normal text-[#0b1433]/75 md:ms-auto">
                    {content.description}
                </p>

                <div data-cells className={`mt-8 grid grid-cols-1 border-y md:mt-12 md:grid-cols-3 ${rule}`}>
                    {points.map(([title, description], i) => (
                        <div key={i} data-cell
                            className={`px-1 pb-7 pt-6 transition-colors duration-150 ease-in-out hover:bg-white md:px-7 md:pb-9 md:pt-8 ${rule} ${i ? "border-t md:border-t-0 md:border-s" : ""}`}>
                            <ProcessIcon index={i} />
                            <h3 className="text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.1] tracking-[-0.02em] rtl:tracking-normal">{title}</h3>
                            <p className="mt-2.5 text-base leading-[1.45] text-[#0b1433]/70">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessMatters;
