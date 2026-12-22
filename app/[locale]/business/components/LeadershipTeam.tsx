
'use client';

import { useIntlayer, useLocale } from "next-intlayer";
import "./leadershipTeam.content";
import type { CmsDoc } from '@/lib/cms/shared';
import { tr } from '@/lib/cms/siteContent';
import FounderStory from './FounderStory';
import TeamSlider from './TeamSlider';

/** founders / team: from the admin portal; without them the built-in people show */
const LeadershipTeam = ({ founders, team }: { founders?: CmsDoc[]; team?: CmsDoc[] }) => {
    const content = useIntlayer("businessLeadershipTeam");
    const { locale } = useLocale();
    const Services = founders ? founders.map(({ data: d }) => ({
        title: tr(d, 'name', locale),
        image: String(d.imageSrc || ''),
        description: tr(d, 'tagline', locale),
        fullBio: tr(d, 'bio', locale),
        role: tr(d, 'role', locale),
    })).filter((f) => f.image) : [
        {
            title: content.leader1Name.value,
            image: '/business/anusha.jpg',
            description: content.leader1CardDescription.value,
            fullBio: content.leader1FullBio.value,
            role: content.leader1RoleLine.value
        },
        {
            title: content.leader2Name.value,
            image: '/business/sijith.png',
            description: content.leader2CardDescription.value,
            fullBio: content.leader2FullBio.value,
            role: content.leader2RoleLine.value
        }
    ];

    const Employees = team ? team.map(({ data: d }) => ({
        name: tr(d, 'name', locale),
        role: tr(d, 'role', locale),
        image: String(d.imageSrc || ''),
    })).filter((e) => e.name) : [
        { name: "Rudra Prakash", role: "EPM Consultant", image: "/business/rudra-prakash.jpg" },
        { name: "Sanjana R R", role: "UI Designer - Pixel Alchemist", image: "/business/sanjana.jpg" },
        { name: "Sri Varsha", role: "Technical Lead - Chief Bug Slayer", image: "/business/sri-varsha.jpg" },
        { name: "Narayanan", role: "Software Engineer - Backend Beast", image: "/business/surya.png" },
        { name: "Mohana Sowjanya", role: "Administration Executive", image: "/business/mohana-sowjanya.jpg" }
    ];

    return (
        <>
            <section id="team" className='no-global-reveal snap-section flex flex-col items-center justify-center px-4 pt-4 md:pt-8 pb-8'>
            <h3 className="text-[#000000] text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-semibold text-center">
                <span className="text-[#ab8d2b]">{content.title.value}</span>
            </h3>

            <p className="text-[#6B7280] text-[18px] md:text-lg lg:text-xl text-center mt-4">
                {content.subtitle.value}
            </p>

            </section>

            {/* FOUNDERS: each holds the screen while their photo, line and bio play out */}
            {Services.map((service, idx) => (
                <FounderStory key={idx} founder={service} dark={idx % 2 === 1} />
            ))}

            <TeamSlider people={Employees} title="Our Team" lede="Meet the talented individuals driving our vision forward." rtl={locale === 'ar'} />
        </>
    );
};

export default LeadershipTeam;
