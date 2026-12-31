import type { Metadata } from "next";
import { sections, updatedOn } from "./privacyText";

export const metadata: Metadata = {
  title: "Privacy & Terms | The A&M Internationals",
  description: "Privacy policy and terms of use of The A&M Internationals.",
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Privacy & Terms as a page of the main site, so it does not depend on a separate web address. */
export default function Page() {
  return (
    <main className="bg-[#F4F6F9] text-[#050E30]">
      <header className="bg-[linear-gradient(180deg,#0F1E4D_0%,#050E30_100%)] text-white">
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:px-14 pt-36 md:pt-44 pb-14 md:pb-20">
          <h1 className="text-[clamp(40px,7vw,104px)] font-medium leading-[0.95] tracking-[-0.03em]">
            Privacy <span className="text-[#C9A84C]">&amp;</span> Terms
          </h1>
          {updatedOn && <p className="mt-6 text-sm md:text-base text-white/65">Last updated: {updatedOn}</p>}
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1400px] gap-x-16 gap-y-10 px-6 sm:px-10 md:px-14 py-14 md:py-20 lg:grid-cols-[260px_1fr]">
        {/* Section list: stays in view on wide screens while the text scrolls */}
        <nav aria-label="Sections" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-col gap-2.5 border-s border-[#050E30]/15 ps-5 text-sm md:text-base">
            {sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slug(s.heading)}`} className="cursor-pointer text-[#050E30]/70 transition-colors duration-150 ease-in-out hover:text-[#A8842C]">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-[68ch]">
          {sections.map((s) => (
            <section key={s.heading} id={slug(s.heading)} className="scroll-mt-28 border-t border-[#050E30]/12 py-8 first:border-t-0 first:pt-0">
              <h2 className="text-[clamp(22px,2.4vw,32px)] font-medium leading-tight tracking-[-0.02em]">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-base md:text-lg leading-relaxed text-[#050E30]/80">{p}</p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
