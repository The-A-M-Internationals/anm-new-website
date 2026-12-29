import Image from "next/image";

export type MissionValue = { title: string; description: string; photo: string };

/** Desktop stage of the Mission section: value names, the framed photo strip, and the active value's sentence */
export default function ViewfinderStage({ title, description, values, active }: { title: string; description: string; values: MissionValue[]; active: number }) {
    return (
        <div className="hidden lg:motion-safe:flex sticky top-0 h-screen flex-col overflow-hidden bg-white px-[5vw] pt-28 pb-10">
            <div className="relative z-[3] flex items-start justify-between gap-[5vw]">
                <h2 className="max-w-[14em] text-[clamp(26px,2.9vw,42px)] font-bold leading-[1.08] tracking-[-0.02em]">{title}</h2>
                <p className="max-w-[400px] text-[17px] leading-[1.55] text-[#5d6577]">{description}</p>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-[1fr_400px_1fr] items-center gap-[3vw]">
                <ul>
                    {values.map((v, i) => (
                        <li
                            key={v.title}
                            className={`text-[clamp(34px,4.3vw,66px)] font-bold leading-[1.12] tracking-[-0.03em] transition-colors duration-300 ${i === active ? "text-[#050E30]" : "text-[#c6cbd6]"}`}
                        >
                            {v.title}
                        </li>
                    ))}
                </ul>

                <div className="relative flex h-[380px] justify-center">
                    <i aria-hidden className="absolute -top-[18px] -bottom-[18px] start-0 z-[2] w-11 rounded-s-[36px] border-[12px] border-e-0 border-[#050E30]" />
                    <div data-strip className="flex w-[290px] flex-col gap-[26px] will-change-transform">
                        {values.map((v, i) => (
                            <figure
                                key={v.title}
                                className={`relative h-[380px] flex-none overflow-hidden rounded-[10px] transition-[opacity,filter] duration-500 ${i === active ? "opacity-100 grayscale-0" : "opacity-30 grayscale"}`}
                            >
                                {/* wide photos are cropped to this tall frame, so they are drawn about twice the frame width: ask for a file that large */}
                                <Image src={v.photo} alt="" fill sizes="640px" className="object-cover" />
                            </figure>
                        ))}
                    </div>
                    <i aria-hidden className="absolute -top-[18px] -bottom-[18px] end-0 z-[2] w-11 rounded-e-[36px] border-[12px] border-s-0 border-[#050E30]" />
                </div>

                <div className="relative h-[150px]">
                    {values.map((v, i) => (
                        <p
                            key={v.title}
                            aria-hidden={i !== active}
                            className={`absolute inset-0 max-w-[360px] text-[22px] leading-[1.45] transition-[opacity,transform] duration-500 ${i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3.5"}`}
                        >
                            {v.description}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
