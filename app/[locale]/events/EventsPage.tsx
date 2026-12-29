"use client";

import PageHero from "../../components/PageHero";
import EventDoors from "./EventDoors";
import NewsLetter from "./NewsLetterSection";
import { useIntlayer, useLocale } from "next-intlayer";
import type { CmsDoc } from "@/lib/cms/shared";

const EventsPage = ({ events }: { events?: CmsDoc[] }) => {
    const content = useIntlayer("eventsPage");
    const { locale } = useLocale();

    // Locale-based assets (client-side safe)
    const heroImage = locale === "ar" ? "/EventsHero-ar.png" : "/EventsHero.png";

    const heroImageMobile = locale === "ar" ? "/event-ar.png" : "/event.png";

    const heroImageTablet =
        locale === "ar" ? "/blogs/tab-hero.png" : "/blogs/tab-hero.png";

    const heroButtonImage =
        locale === "ar" ? "/eventsbutton-ar.png" : "/eventsbutton.png";

    return (
        <div className="flex flex-col gap-8">
            <PageHero
                title={content.heroTitle.value}
                title2=""
                description={content.heroDescription.value}
                button={content.heroButton.value}
                link={`/${locale}/contact#form`}
                image={heroImage}
                image2={heroImageMobile}
                image3={heroImageTablet}
                buttonImage={heroButtonImage}
            />

            {/* Upcoming and Past as two doors side by side */}
            <EventDoors docs={events} />
            <NewsLetter />
        </div>
    );
};

export default EventsPage;
