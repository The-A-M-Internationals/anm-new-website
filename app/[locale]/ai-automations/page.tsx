import type { Metadata } from 'next';
import AIAutomationsHero from "./AiAutomationsHero";
import AiAutomationsServices from "./AiAutomationsServices";
import EventsSection from "../../components/EventsSection";
import Innovation from "../../components/Innovation";
import { getTranslation } from "intlayer";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;

    return {
        title: getTranslation({
            en: "AI for Oracle EPM | The A&M Internationals",
            ar: "الذكاء الاصطناعي لـ Oracle EPM | A&M الدولية",
        }, locale),
        description: getTranslation({
            en: "RPA, generative AI, and machine learning that eliminate manual effort, accelerate decisions, and create competitive advantage.",
            ar: "أتمتة العمليات الروبوتية والذكاء الاصطناعي التوليدي والتعلم الآلي الذي يلغي الجهد اليدوي ويسرع القرارات ويخلق ميزة تنافسية.",
        }, locale),
    };
}

export default function AIAutomationsPage() {
    return (
        <div>
            {/* The hero holds still while the white services sheet slides up over it */}
            <div className="relative bg-[#050b26]">
                <section className="snap-section sticky top-0"><AIAutomationsHero /></section>
                <section className="snap-section relative z-10"><AiAutomationsServices /></section>
            </div>
            <section className="snap-section"><EventsSection /></section>
            <section className="snap-section"><Innovation /></section>
        </div>
    );
}
// Events come from Firebase: rebuild this page at most once a minute so new posts show up
export const revalidate = 60;
