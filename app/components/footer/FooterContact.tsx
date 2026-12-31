'use client';

import { useIntlayer, useLocale } from "next-intlayer";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useContactInfo, useContactText } from "../ContactInfo";
import { digits, extraHref } from "@/lib/cms/siteContent";

const label = "text-xs text-white/60";
const value = "font-medium text-white transition-colors duration-150 ease-in-out hover:text-[#C9A84C] cursor-pointer";

/** Phone, email, WhatsApp and office. Keeps id="contact" so "Contact" links from the menu still land here. */
export default function FooterContact() {
    const content = useIntlayer("footer");
    const { locale } = useLocale();
    const contact = useContactInfo();
    const text = useContactText(locale);
    const flip = locale === "ar" ? "scale-x-[-1]" : "";
    const icon = "w-5 h-5 text-[#C9A84C] mt-0.5 shrink-0";

    return (
        <div id="contact" className="scroll-mt-24 flex flex-col gap-4 text-sm sm:text-base">
            <div className="text-lg md:text-xl font-medium text-[#C9A84C]">{content.contactUs?.value || "Contact Us"}</div>

            <div className="flex items-start gap-3">
                <Phone className={`${icon} ${flip}`} />
                <div className="flex flex-col">
                    <span className={label}>Phone</span>
                    <a href={`tel:${digits(contact.phone)}`} className={value} dir="ltr">{contact.phone}</a>
                </div>
            </div>

            <div className="flex items-start gap-3">
                <Mail className={icon} />
                <div className="flex flex-col">
                    <span className={label}>Email</span>
                    <a href={`mailto:${contact.email}`} className={`${value} break-all`}>{contact.email}</a>
                </div>
            </div>

            <div className="flex items-start gap-3">
                <MessageCircle className={`${icon} ${flip}`} />
                <div className="flex flex-col">
                    <span className={label}>{content.whatsappLabel?.value || "WhatsApp"}</span>
                    <a href={`https://wa.me/${digits(contact.whatsapp).replace("+", "")}`} target="_blank" rel="noopener noreferrer" className={value} dir="ltr">{contact.whatsapp}</a>
                    <span className={`${label} mt-0.5`}>{text.hours || content.hoursValue?.value || "Mon–Sat, 9 AM–6 PM GST"}</span>
                </div>
            </div>

            {/* Extra details added in the admin portal, e.g. a second phone number */}
            {contact.extras?.map((x) => {
                const href = extraHref(x.value);
                return (
                    <div key={x.label + x.value} className="flex items-start gap-3">
                        <Phone aria-hidden className={`${icon} opacity-0`} />
                        <div className="flex flex-col">
                            <span className={label}>{locale === "ar" ? x.labelAr || x.label : x.label}</span>
                            {href ? <a href={href} className={`${value} break-all`} dir="ltr">{x.value}</a> : <span className="font-medium text-white">{x.value}</span>}
                        </div>
                    </div>
                );
            })}

            <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" title="View on Google Maps" className="group flex items-start gap-3 cursor-pointer">
                <MapPin className={icon} />
                {text.office ? (
                    <span className="text-sm font-medium text-white/85 whitespace-pre-line transition-colors duration-150 ease-in-out group-hover:text-[#C9A84C]">{text.office}</span>
                ) : (
                    <span className="text-sm font-medium text-white/85 transition-colors duration-150 ease-in-out group-hover:text-[#C9A84C]">
                        {content.premisesValue?.value || "Office - C1 - 1F - SF6017"}<br />
                        {content.buildingValue?.value || "Ajman Free Zone C1 Building"}<br />
                        {content.districtValue?.value || "Ajman Free Zone"}
                    </span>
                )}
            </a>
        </div>
    );
}
