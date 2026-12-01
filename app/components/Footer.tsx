'use client';

import Image from "next/image";
import { useState } from "react";
// Firebase loads only when someone subscribes, not on every page
import Link from "next/link";
import { useIntlayer, useLocale } from "next-intlayer";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import "./footer.content";
import { useRouter } from "next/navigation";
import { handleHashLink } from "@/lib/handleHashLink";
import OraclePartnerBadge from "./OraclePartnerBadge";
import { useContactInfo, useContactText } from "./ContactInfo";
import { digits } from "@/lib/cms/siteContent";

const Footer = () => {
    const content = useIntlayer("footer");
    const router = useRouter();

    const { locale } = useLocale();
    const contact = useContactInfo();
    const contactText = useContactText(locale);
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    type MessageKey = keyof ReturnType<typeof useIntlayer>;
    const [message, setMessage] = useState<{
        type: "success" | "error" | "info";
        textKey?: MessageKey;
        text?: string;
    } | null>(null);

    // Email validation function
    const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubscribe = async () => {
        if (!email) return;
        if (!isValidEmail(email)) {
            setMessage({ type: "error", textKey: "validEmailError" });
            setTimeout(() => setMessage(null), 5000);
            return;
        }

        setLoading(true);
        setMessage(null);

        const { subscribeToNewsletter } = await import("../../services/newsletter");
        const result = await subscribeToNewsletter(email);

        if (result.status === "success") {
            setEmail("");
            setMessage({ type: "success", textKey: "subscribedSuccessfully" });
        }

        if (result.status === "already_subscribed") {
            setMessage({ type: "info", textKey: "alreadySubscribed" });
        }

        if (result.status === "error") {
            setMessage({ type: "error", text: result.message });
        }

        setLoading(false);
        setTimeout(() => setMessage(null), 5000);
    };

    const getLocalizedLink = (path: string) => `/${locale}${path === '/' ? '' : path}`;

    // Contact Us block formatted with clear high-contrast details
    const renderContact = () => (
        <div id="contact" className="scroll-mt-24 flex flex-col gap-4 text-sm sm:text-base text-gray-300">
            {/* Heading text styled identically to Finance Transformation and Resources */}
            <div className="text-[#C9A84C] text-[20px] md:text-2xl lg:text-[24px]">
                {content.contactUs?.value || "Contact Us"}
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
                <Phone className={`w-5 h-5 text-[#C9A84C] mt-0.5 shrink-0 ${locale === 'ar' ? 'scale-x-[-1]' : ''}`} />
                <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">Phone</span>
                    <a href={`tel:${digits(contact.phone)}`} className="font-medium text-white hover:text-[#C9A84C] transition-colors" dir="ltr">
                        {contact.phone}
                    </a>
                </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C9A84C] mt-0.5 shrink-0" />
                <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">Email</span>
                    <a href={`mailto:${contact.email}`} className="font-medium text-white hover:text-[#C9A84C] transition-colors break-all">
                        {contact.email}
                    </a>
                </div>
            </div>

            {/* WhatsApp + working hours */}
            <div className="flex items-start gap-3">
                <MessageCircle className={`w-5 h-5 text-[#C9A84C] mt-0.5 shrink-0 ${locale === 'ar' ? 'scale-x-[-1]' : ''}`} />
                <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">{content.whatsappLabel?.value || "WhatsApp"}</span>
                    <a href={`https://wa.me/${digits(contact.whatsapp).replace("+", "")}`} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:text-[#C9A84C] transition-colors" dir="ltr">
                        {contact.whatsapp}
                    </a>
                    <span className="text-xs text-gray-400 mt-0.5">{contactText.hours || content.hoursValue?.value || "Mon–Sat, 9 AM–6 PM GST"}</span>
                </div>
            </div>

            {/* Premises & Building Details - Clickable Google Maps Location */}
            <a
                href={contact.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group transition-colors"
                title="View on Google Maps"
            >
                <MapPin className="w-5 h-5 text-[#C9A84C] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                {contactText.office ? (
                    <span className="text-xs sm:text-sm font-medium text-gray-200 whitespace-pre-line group-hover:text-[#C9A84C] transition-colors">{contactText.office}</span>
                ) : (
                <div className="flex flex-col text-xs sm:text-sm text-gray-200 space-y-1">
                    <div>
                        <span className="text-xs text-gray-400 block uppercase tracking-wider">{content.premisesLabel?.value || "Premises Number"}:</span>
                        <span className="font-semibold text-white group-hover:text-[#C9A84C] transition-colors">{content.premisesValue?.value || "Office - C1 - 1F - SF6017"}</span>
                    </div>
                    <div>
                        <span className="text-xs text-gray-400 block uppercase tracking-wider">{content.buildingLabel?.value || "Building Name"}:</span>
                        <span className="font-medium text-gray-200 group-hover:text-[#C9A84C] transition-colors">{content.buildingValue?.value || "Ajman Free Zone C1 Building"}</span>
                    </div>
                    <div>
                        <span className="text-xs text-gray-400 block uppercase tracking-wider">{content.districtLabel?.value || "Business District"}:</span>
                        <span className="font-medium text-gray-300 group-hover:text-[#C9A84C] transition-colors">{content.districtValue?.value || "Ajman Free Zone"}</span>
                    </div>
                </div>
                )}
            </a>
        </div>
    );

    // Follow Us (Social Media Icons) - Moved to bottom of Stay Connected section
    const renderFollowUs = () => (
        <div className="mt-4">
            <div className="text-[#C9A84C] text-[18px] sm:text-[20px] font-semibold mb-3">
                {content.followUs?.value || "Follow Us"}
            </div>
            <div className="flex items-center gap-5">
                <a href={content.instagramLink?.value || "#"} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="h-11 w-11 -m-2.5 hover:text-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                        viewBox="0 0 24 24">
                        <path
                            fill="currentColor"
                            fillRule="evenodd"
                            d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
                            clipRule="evenodd"
                        />
                    </svg>
                </a>

                <a href={content.linkedinLink?.value || "#"} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="h-11 w-11 -m-2.5 hover:text-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                        viewBox="0 0 24 24">
                        <path
                            d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                        />
                    </svg>
                </a>

                <a href={content.youtubeLink?.value || "#"} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="h-11 w-11 -m-2.5 hover:text-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                        viewBox="0 0 24 24">
                        <path
                            fillRule="evenodd"
                            d="M21.7 8.037a4.26 4.26 0 0 0-.789-1.964 2.84 2.84 0 0 0-1.984-.839c-2.767-.2-6.926-.2-6.926-.2s-4.157 0-6.928.2a2.836 2.836 0 0 0-1.983.839 4.225 4.225 0 0 0-.79 1.965 30.146 30.146 0 0 0-.2 3.206v1.5a30.12 30.12 0 0 0 .2 3.206c.094.712.364 1.39.784 1.972.604.536 1.38.837 2.187.848 1.583.151 6.731.2 6.731.2s4.161 0 6.928-.2a2.844 2.844 0 0 0 1.985-.84 4.27 4.27 0 0 0 .787-1.965 30.12 30.12 0 0 0 .2-3.206v-1.516a30.672 30.672 0 0 0-.202-3.206Zm-11.692 6.554v-5.62l5.4 2.819-5.4 2.801Z"
                            clipRule="evenodd"
                        />
                    </svg>
                </a>
            </div>
        </div>
    );

    return (
        <div className="site-footer">
            <div className="bg-[#0D1B3E] w-full h-auto flex flex-col lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-12 xl:flex xl:flex-row xl:gap-8 text-white p-6 sm:p-10 md:p-15 gap-8">

                {/* LEFT - LOGO AND CONTACT (Description text removed to reclaim space) */}
                <div className="flex flex-col min-[1024px]:flex-1 min-[1400px]:flex-[1.3] gap-6 sm:gap-8 md:gap-8 order-1">
                    {/* Co-brand lockup: The A&M Internationals | Oracle Partner (thin divider, same as the navbar).
                        Side by side on phones/tablets and 1400px+; stacked on laptops, where the footer
                        columns leave no room for both in one row. */}
                    <div className="flex flex-row items-center gap-3 -ms-3 min-[1024px]:flex-col min-[1024px]:items-start min-[1024px]:ms-0 min-[1400px]:flex-row min-[1400px]:items-center min-[1400px]:gap-4 min-[1400px]:-ms-3">
                        <Image
                            src="/new-logo.png"
                            alt="The A&M Internationals"
                            width={300}
                            height={300}
                            className="w-36 min-[380px]:w-44 min-[1024px]:-ms-3 min-[1400px]:ms-0 min-[1400px]:w-48 h-auto object-contain shrink-0"
                        />
                        <span className="h-10 min-[1024px]:hidden min-[1400px]:block min-[1400px]:h-12 w-px shrink-0 bg-white/25" aria-hidden />
                        <OraclePartnerBadge tone="dark" className="h-6 min-[380px]:h-9 min-[1024px]:h-8 min-[1400px]:h-10 w-auto shrink-0" />
                    </div>

                    {/* Contact Details with ID for Smooth Scroll from About Us dropdown */}
                    {renderContact()}
                </div>

                {/* FINANCE TRANSFORMATION - Order 2 */}
                <div className="flex flex-col lg:flex-1 xl:ml-20 gap-4 sm:gap-5 order-2">
                    <div className="text-[#C9A84C] text-[20px] md:text-2xl lg:text-[24px]">
                        <Link href={getLocalizedLink("/finance-transformation")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.financeTransformation?.value || "Finance Transformation"}</Link>
                    </div>
                    <div className="text-[15px] md:text-base lg:text-[16px] flex flex-col gap-2">
                        <Link href={getLocalizedLink("/finance-transformation#financial-consolidation")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#financial-consolidation"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.financialConsolidation?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#planning-budgeting")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#planning-budgeting"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.planningBudgeting?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#account-reconciliation")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#account-reconciliation"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.accountReconciliation?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#profitability-cost")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#profitability-cost"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.profitabilityCost?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#enterprise-data")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#enterprise-data"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.enterpriseData?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#narrative-reporting")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#narrative-reporting"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.narrativeReporting?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#tax-reporting")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#tax-reporting"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.taxReporting?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#data-integration")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#data-integration"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.dataIntegration?.value || "Data Integration"}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#esg-reporting")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#esg-reporting"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.esgReporting?.value || "ESG & Sustainability Reporting"}</Link>
                    </div>
                    <div className="text-[#C9A84C] mt-3 text-[20px] md:text-2xl lg:text-[24px]">
                        <Link href={getLocalizedLink("/finance-transformation#managed-services")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#managed-services"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.managedServices?.value || "Managed Services"}</Link>
                    </div>
                    <div className="text-[15px] md:text-base lg:text-[16px] flex flex-col gap-2">
                        <Link href={getLocalizedLink("/finance-transformation#consulting-as-service")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#consulting-as-service"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.consultingAsService?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#epm-solution-management")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#epm-solution-management"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.epmSolutionManagement?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#monthly-update-testing")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#monthly-update-testing"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.versionUpgrade?.value || "Monthly Update Testing"}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#monthly-maintenance")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#monthly-maintenance"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.monthlyMaintenance?.value || ""}</Link>
                        <Link href={getLocalizedLink("/finance-transformation#epm-staffing")} onClick={(e) => handleHashLink(e, getLocalizedLink("/finance-transformation#epm-staffing"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.epmStaffing?.value || "EPM Staffing"}</Link>
                    </div>
                </div>

                {/* RESOURCES AND HOW WE WORK - Order 3 */}
                <div className="flex flex-col lg:flex-1 xl:ml-20 gap-4 sm:gap-5 order-3">
                    <div className="text-[#C9A84C] text-[20px] md:text-2xl lg:text-[24px]">
                        {content.resources?.value || "Resources"}
                    </div>
                    <div className="text-[15px] md:text-base lg:text-[16px]">
                        <Link href={getLocalizedLink("/")} onClick={(e) => handleHashLink(e, getLocalizedLink("/"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">
                            {content.amInternational?.value || "The A&M Internationals"}
                        </Link>
                    </div>
                    <div className="text-[#C9A84C] mt-3 text-[20px] md:text-2xl lg:text-[24px]">
                        {content.howWeWork?.value || "How We Work"}
                    </div>
                    <div className="text-[15px] md:text-base lg:text-[16px] flex flex-col gap-2">
                        <Link href={getLocalizedLink("/features")} onClick={(e) => handleHashLink(e, getLocalizedLink("/features"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">
                            {content.features?.value || "Features"}
                        </Link>
                        <Link href={getLocalizedLink("/success-stories")} onClick={(e) => handleHashLink(e, getLocalizedLink("/success-stories"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">
                            {content.successStories?.value || "Success Stories"}
                        </Link>
                        <Link href={getLocalizedLink("/what-sets-us-apart")} onClick={(e) => handleHashLink(e, getLocalizedLink("/what-sets-us-apart"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">{content.whatSetsApart?.value || "What Sets Us Apart"}</Link>
                        <Link href={getLocalizedLink("/methodology")} onClick={(e) => handleHashLink(e, getLocalizedLink("/methodology"), router)} className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300">
                            {content.methodology?.value || "Methodology"}
                        </Link>
                    </div>
                </div>

                {/* STAY CONNECTED & FOLLOW US - Order 4 */}
                <div className="flex flex-col lg:flex-1 gap-4 sm:gap-5 order-4">
                    <div className="text-[#C9A84C] text-[20px] md:text-2xl lg:text-[24px] font-semibold">
                        {content.stayConnected?.value || "Stay Connected"}
                    </div>

                    <div className="text-sm md:text-base">
                        {content.newsletterDescription?.value || ""}
                    </div>

                    <div className="mt-2 flex flex-col gap-4 w-full max-w-xs">

                        <input
                            type="email"
                            placeholder={content.emailPlaceholder?.value || "Your email address"} aria-label={content.emailPlaceholder?.value || "Your email address"}
                            className={`bg-[#222B44] p-2 text-sm sm:text-base outline-none border ${message?.type === 'error' ? 'border-red-400' : 'border-[#FFFFFF8A]'} rounded-[40px] w-full`}
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            disabled={loading}
                        />

                        <button
                            className={`flex items-center justify-center cursor-pointer bg-[#C9A84C] rounded-[36px] p-2 hover:scale-105 transition
                            ${(!email || loading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={handleSubscribe}
                            disabled={!email || loading}
                        >
                            <span className="text-black ml-2 font-medium">
                                {loading ? (content.subscribing?.value || "Subscribing...") : (content.subscribe?.value || "Subscribe")}
                            </span>
                        </button>

                        {message && (
                            <p
                                className={`text-xs ${message.type === "success"
                                    ? "text-green-400"
                                    : message.type === "info"
                                        ? "text-gray-400"
                                        : "text-red-400"
                                    }`}
                            >
                                {message.textKey ? String(content[message.textKey]?.value || "") : message.text}
                            </p>
                        )}
                    </div>

                    {/* Follow Us moved cleanly below Stay Connected */}
                    {renderFollowUs()}
                </div>
            </div>

            <div className="w-full h-px bg-white/20" />

            <div className="bg-[#0D1B3E] text-center text-white pt-6 pb-24 md:pb-6 text-xs sm:text-sm flex flex-col items-center justify-center px-4 gap-4">
                <style dangerouslySetInnerHTML={{__html: `
                    @keyframes marquee-footer-ltr {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    @keyframes marquee-footer-rtl {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(50%); }
                    }
                    .animate-marquee-footer {
                        display: inline-block;
                        white-space: nowrap;
                        animation: marquee-footer-ltr 20s linear infinite;
                    }
                    [dir="rtl"] .animate-marquee-footer,
                    :is([dir="rtl"]) .animate-marquee-footer {
                        animation: marquee-footer-rtl 20s linear infinite;
                    }
                `}} />
                
                <div className="w-[50%] mx-auto overflow-hidden flex items-center mb-2">
                    <div className="animate-marquee-footer text-[#C9A84C] text-sm sm:text-base md:text-lg font-medium tracking-wide">
                        {[...Array(8)].map((_, i) => (
                            <span key={i} className="mx-8">{content?.tagline?.value}</span>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-1 opacity-80">
                    <span>{content?.copyright?.value || ""}</span>
                    <span className="hidden md:inline mx-2">|</span>
                    <div className="flex items-center gap-1">
                        <a
                            href="https://privacy-policy.theaminternationals.com/" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#C9A84C] hover:scale-105 inline-block transform origin-left rtl:origin-right transition-all duration-300"
                        >
                            {/* One combined Privacy & Terms document */}
                            {content.privacyTerms?.value || "Privacy & Terms"}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;

