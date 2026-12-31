"use client";

import { useRef } from "react";
import Image from "next/image";
import { useIntlayer } from "next-intlayer";
import ViewfinderStage, { type MissionValue } from "./ViewfinderStage";
import { useViewfinder } from "./useViewfinder";

/**
 * Mission section. Desktop: the viewfinder, where the four values run through a frame as the page
 * scrolls. Phones, tablets and reduced motion: the same four values as a plain list with photos.
 */
const EmpoweringSection = () => {
    const content = useIntlayer("businessEmpoweringSection");
    const ref = useRef<HTMLElement>(null);

    const values: MissionValue[] = [
        { title: content.value1Title.value, description: content.value1Description.value, photo: "/redesign/value-excellence-d.jpg" },
        { title: content.value2Title.value, description: content.value2Description.value, photo: "/redesign/value-social-c.jpg" },
        { title: content.value3Title.value, description: content.value3Description.value, photo: "/redesign/value-partnership-c.jpg" },
        { title: content.value4Title.value, description: content.value4Description.value, photo: "/redesign/value-innovation-f.jpg" },
    ];
    const active = useViewfinder(ref, values.length);

    return (
        <section ref={ref} id="mission" className="relative bg-white text-[#050E30] lg:motion-safe:h-[calc(100vh+2400px)]">
            <ViewfinderStage title={content.title.value} description={content.description.value} values={values} active={active} />

            {/* Phones, tablets and reduced motion */}
            <div className="lg:motion-safe:hidden px-6 md:px-12 py-12 md:py-20">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">{content.title.value}</h2>
                <p className="mt-5 text-lg leading-relaxed text-gray-600 max-w-[510px]">{content.description.value}</p>
                <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
                    {values.map((v) => (
                        <li key={v.title}>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                                <Image src={v.photo} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                            </div>
                            <h3 className="mt-4 text-2xl font-bold">{v.title}</h3>
                            <p className="mt-2 leading-relaxed text-gray-600">{v.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default EmpoweringSection;
