'use client';

import { useState } from "react";
import { useIntlayer } from "next-intlayer";
import FooterSocial from "./FooterSocial";

type Note = { type: "success" | "error" | "info"; key?: "validEmailError" | "subscribedSuccessfully" | "alreadySubscribed"; text?: string };
const tone = { success: "text-green-300", info: "text-white/60", error: "text-red-300" };

/** Newsletter sign-up (Firebase loads only when someone subscribes) with the social links under it. */
export default function FooterNewsletter() {
    const content = useIntlayer("footer");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [note, setNote] = useState<Note | null>(null);

    const subscribe = async () => {
        if (!email) return;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setNote({ type: "error", key: "validEmailError" });
            setTimeout(() => setNote(null), 5000);
            return;
        }
        setLoading(true);
        setNote(null);
        const { subscribeToNewsletter } = await import("../../../services/newsletter");
        const result = await subscribeToNewsletter(email);
        if (result.status === "success") { setEmail(""); setNote({ type: "success", key: "subscribedSuccessfully" }); }
        if (result.status === "already_subscribed") setNote({ type: "info", key: "alreadySubscribed" });
        if (result.status === "error") setNote({ type: "error", text: result.message });
        setLoading(false);
        setTimeout(() => setNote(null), 5000);
    };

    const off = !email || loading;
    return (
        <div data-foot-col className="flex flex-col gap-4">
            <div className="text-lg md:text-xl font-medium text-[#C9A84C]">{content.stayConnected?.value || "Stay Connected"}</div>
            <p className="text-sm md:text-base text-white/85">{content.newsletterDescription?.value || ""}</p>

            <div className="flex flex-col gap-3 w-full max-w-xs">
                <input
                    type="email"
                    value={email}
                    disabled={loading}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={content.emailPlaceholder?.value || "Your email address"}
                    aria-label={content.emailPlaceholder?.value || "Your email address"}
                    className={`w-full rounded-full bg-white/10 px-4 py-2.5 text-sm sm:text-base text-white placeholder:text-white/50 outline-none border transition-colors duration-150 ease-in-out focus:border-[#C9A84C] ${note?.type === "error" ? "border-red-300" : "border-white/30"}`}
                />
                <button
                    onClick={subscribe}
                    disabled={off}
                    className={`rounded-full bg-[#C9A84C] px-4 py-2.5 font-medium text-[#0b1433] transition-all duration-150 ease-in-out ${off ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:-translate-y-0.5"}`}
                >
                    {loading ? (content.subscribing?.value || "Subscribing...") : (content.subscribe?.value || "Subscribe")}
                </button>
                {note && <p className={`text-xs ${tone[note.type]}`}>{note.key ? String(content[note.key]?.value || "") : note.text}</p>}
            </div>

            <FooterSocial />
        </div>
    );
}
