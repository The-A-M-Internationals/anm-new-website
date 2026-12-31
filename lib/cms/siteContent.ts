import type { DocumentData } from "firebase/firestore";
import type { CmsDoc } from "./shared";

/**
 * Helpers for the admin-editable site content (home counters, Our Work, founders, team, contact).
 * Anything missing or empty in Firebase falls back to the text built into the site.
 */

/** English or Arabic value of a field; Arabic falls back to English when empty */
export function tr(d: DocumentData, key: string, locale: string): string {
  const en = String(d[key] ?? "").trim();
  if (locale !== "ar") return en;
  return String(d[`${key}Ar`] ?? "").trim() || en;
}

/** List items in their Position order (items without one go last, oldest first) */
export const byOrder = (docs: CmsDoc[]) =>
  [...docs].sort((a, b) => (Number(a.data.order) || 999) - (Number(b.data.order) || 999));

/** A positive whole number from Firebase, else the built-in one */
export const num = (v: unknown, fallback: number) =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.round(v) : fallback;

export type Counters = { clients: number; projects: number; countries: number };
export const DEFAULT_COUNTERS: Counters = { clients: 26, projects: 40, countries: 3 };
export const toCounters = (d?: DocumentData | null): Counters => ({
  clients: num(d?.clients, DEFAULT_COUNTERS.clients),
  projects: num(d?.projects, DEFAULT_COUNTERS.projects),
  countries: num(d?.countries, DEFAULT_COUNTERS.countries),
});

/** An extra contact detail added in the admin portal, e.g. a second phone number */
export type ContactExtra = { label: string; labelAr?: string; value: string };

export type ContactInfo = {
  phone: string; email: string; whatsapp: string; mapLink: string; extras?: ContactExtra[];
  hours?: string; hoursAr?: string; office?: string; officeAr?: string;
};
export const DEFAULT_CONTACT: ContactInfo = {
  phone: "+971 56 478 3478",
  email: "am@theaminternationals.com",
  whatsapp: "+971 56 478 3478",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Ajman+Free+Zone&query_place_id=ChIJU3HJp4RXXz4Rs7x2839vey8",
};
const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
export const toContact = (d?: DocumentData | null): ContactInfo => ({
  phone: s(d?.phone) || DEFAULT_CONTACT.phone,
  email: s(d?.email) || DEFAULT_CONTACT.email,
  whatsapp: s(d?.whatsapp) || DEFAULT_CONTACT.whatsapp,
  mapLink: s(d?.mapLink) || DEFAULT_CONTACT.mapLink,
  hours: s(d?.hours) || undefined,
  hoursAr: s(d?.hoursAr) || undefined,
  office: s(d?.office) || undefined,
  officeAr: s(d?.officeAr) || undefined,
  extras: toExtras(d?.extras),
});

function toExtras(v: unknown): ContactExtra[] {
  if (!Array.isArray(v)) return [];
  return v.flatMap((row) => {
    const value = s(row?.value), label = s(row?.label);
    return value ? [{ label, labelAr: s(row?.labelAr) || undefined, value }] : [];
  });
}

/** Link for an extra detail: email, web address or phone number; undefined = plain text */
export function extraHref(value: string): string | undefined {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `mailto:${value}`;
  if (/^https?:\/\//.test(value)) return value;
  if (/^\+?[\d\s()-]{7,}$/.test(value)) return `tel:${digits(value)}`;
  return undefined;
}

/** Our Journey milestones (admin portal: Our Journey), kept in siteContent/journey as an ordered list */
export type JourneyRow = { text: string; textAr: string };
export const DEFAULT_JOURNEY: JourneyRow[] = [
  {
    "text": "Jun 2026 — First Oracle EPM client: an ESG emissions reporting project for a US automotive company",
    "textAr": "يونيو 2026 — أول عميل لنا في Oracle EPM: مشروع لتقارير انبعاثات ESG لشركة سيارات أمريكية"
  },
  {
    "text": "2026 — Built an in-house team of EPM consultants, designers and developers in India",
    "textAr": "2026 — بناء فريق داخلي من استشاريي EPM والمصممين والمطورين في الهند"
  },
  {
    "text": "Oct 2026 — Attended AI Everything, Abu Dhabi",
    "textAr": "أكتوبر 2026 — حضور AI Everything في أبوظبي"
  },
  {
    "text": "Nov 2026 — Became an Oracle PartnerNetwork member",
    "textAr": "نوفمبر 2026 — أصبحنا عضوًا في Oracle PartnerNetwork"
  },
  {
    "text": "Dec 2026 — GITEX Global 2026, Dubai",
    "textAr": "ديسمبر 2026 — GITEX Global 2026، دبي"
  }
];
/** Saved milestones in their saved order; the built-in ones when nothing has been saved yet */
export function toJourney(d?: DocumentData | null): JourneyRow[] {
  const rows = Array.isArray(d?.items) ? (d.items as Record<string, unknown>[]).map((r) => ({ text: s(r?.text), textAr: s(r?.textAr) })).filter((r) => r.text) : [];
  return rows.length ? rows : DEFAULT_JOURNEY;
}

/** Pages whose top banner can be replaced in the admin portal (Page banners). `path` = first part of the page address. */
export const HERO_PAGES = [
  { key: "business", path: "business", label: "About Us" },
  { key: "blogs", path: "blogs", label: "Blogs" },
  { key: "careers", path: "careers", label: "Careers" },
  { key: "contact", path: "contact", label: "Contact" },
  { key: "events", path: "events", label: "Events" },
  { key: "features", path: "features", label: "Features" },
  { key: "financeTransformation", path: "finance-transformation", label: "Finance Transformation" },
  { key: "methodology", path: "methodology", label: "Methodology" },
  { key: "successStories", path: "success-stories", label: "Success Stories" },
  { key: "whatSetsUsApart", path: "what-sets-us-apart", label: "What Sets Us Apart" },
] as const;

/** Uploaded banner photo per page address part, e.g. { blogs: "https://…" } */
export function toHeroes(d?: DocumentData | null): Record<string, string> {
  const out: Record<string, string> = {};
  for (const p of HERO_PAGES) { const url = s(d?.[p.key]); if (/^https:\/\//.test(url)) out[p.path] = url; }
  return out;
}

/** "+971 56 478 3478" -> "+971564783478" for tel: and wa.me links */
export const digits = (phone: string) => phone.replace(/[^\d+]/g, "");
