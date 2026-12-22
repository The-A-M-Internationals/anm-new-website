'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useIntlayer, useLocale } from "next-intlayer";
import { handleHashLink } from "@/lib/handleHashLink";

const FT = "/finance-transformation";
const head = "text-lg md:text-xl font-medium text-[#C9A84C] transition-opacity duration-150 ease-in-out hover:opacity-80 cursor-pointer";
const item = "text-[15px] lg:text-base font-medium text-white transition-colors duration-150 ease-in-out hover:text-[#C9A84C] cursor-pointer";

/** The two link columns: Oracle EPM services, then managed services and company pages. */
export default function FooterLinks() {
    const c = useIntlayer("footer");
    const router = useRouter();
    const { locale } = useLocale();
    const to = (path: string) => `/${locale}${path === "/" ? "" : path}`;

    const groups = [
        [
            { head: c.financeTransformation?.value || "Finance Transformation", path: FT, links: [
                [c.financialConsolidation?.value, `${FT}#financial-consolidation`], [c.planningBudgeting?.value, `${FT}#planning-budgeting`],
                [c.accountReconciliation?.value, `${FT}#account-reconciliation`], [c.profitabilityCost?.value, `${FT}#profitability-cost`],
                [c.enterpriseData?.value, `${FT}#enterprise-data`], [c.narrativeReporting?.value, `${FT}#narrative-reporting`],
                [c.taxReporting?.value, `${FT}#tax-reporting`], [c.dataIntegration?.value || "Data Integration", `${FT}#data-integration`],
                [c.esgReporting?.value || "ESG & Sustainability Reporting", `${FT}#esg-reporting`],
            ] },
        ],
        [
            { head: c.managedServices?.value || "Managed Services", path: `${FT}#managed-services`, links: [
                [c.consultingAsService?.value, `${FT}#consulting-as-service`], [c.epmSolutionManagement?.value, `${FT}#epm-solution-management`],
                [c.versionUpgrade?.value || "Monthly Update Testing", `${FT}#monthly-update-testing`],
                [c.monthlyMaintenance?.value, `${FT}#monthly-maintenance`], [c.epmStaffing?.value || "EPM Staffing", `${FT}#epm-staffing`],
            ] },
            { head: c.howWeWork?.value || "How We Work", path: "", links: [
                [c.amInternational?.value || "The A&M Internationals", "/"], [c.features?.value || "Features", "/features"],
                [c.successStories?.value || "Success Stories", "/success-stories"], [c.whatSetsApart?.value || "What Sets Us Apart", "/what-sets-us-apart"],
                [c.methodology?.value || "Methodology", "/methodology"],
            ] },
        ],
    ];

    const go = (path: string, text: string, cls: string) => (
        <Link key={path} href={to(path)} onClick={(e) => handleHashLink(e, to(path), router)} className={cls}>{text}</Link>
    );

    return (
        <>
            {groups.map((col, i) => (
                <div key={i} data-foot-col className="flex flex-col gap-8">
                    {col.map((g) => (
                        <div key={g.head} className="flex flex-col items-start gap-2">
                            {g.path ? go(g.path, g.head, `${head} mb-1`) : <span className="text-lg md:text-xl font-medium text-[#C9A84C] mb-1">{g.head}</span>}
                            {g.links.map(([text, path]) => go(path as string, (text as string) || "", item))}
                        </div>
                    ))}
                </div>
            ))}
        </>
    );
}
