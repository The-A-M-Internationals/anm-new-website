import Link from "next/link";

type Props = { href: string; label: string; focusable: boolean; onGo: (e: React.MouseEvent, href: string) => void };

/**
 * "Learn More" for the open service, centred under its points: plain navy words with a small arrow
 * after them. On hover the arrow moves forward a little.
 */
export default function GoButton({ href, label, focusable, onGo }: Props) {
    return (
        <Link href={href} onClick={(e) => onGo(e, href)} tabIndex={focusable ? 0 : -1} className="ais-go cursor-pointer">
            <span>{label}</span>
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
    );
}
