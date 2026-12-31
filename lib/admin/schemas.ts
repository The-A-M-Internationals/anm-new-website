/**
 * What the admin portal can edit, per Firestore collection. Field keys match what the site reads.
 * `ar` = the Arabic twin field. `alsoAr` / `alsoKey` = legacy duplicate keys some components read,
 * written with the same value so every part of the site stays in sync.
 */
/**
 * `pairs` = a list the admin can grow with "+ Add another": each row is a label (English + Arabic) and a value.
 * `lines` = an ordered list of text lines (English + Arabic) that can be added, reordered and removed.
 */
export type FieldType = "text" | "textarea" | "markdown" | "image" | "bool" | "tags" | "link" | "number" | "pairs" | "lines";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  ar?: string;          // Arabic field key (same type)
  alsoAr?: string;      // extra Arabic key written with the same value (legacy)
  alsoKey?: string;     // extra English key written with the same value (legacy)
  required?: boolean;
  help?: string;
  folder?: string;      // image uploads: Storage folder
  initial?: string | number | { text: string; textAr: string }[];   // value on the site now, shown in the box until a different one is saved
};

export type CollectionSchema = {
  /** Firestore collection (or, for `single`, the tab id) */
  id: string;
  title: string;
  singular: string;
  /** Field shown as each item's name in the list */
  nameKey: string;
  fields: Field[];
  /** Special editors rendered above the fields */
  eventDates?: boolean;
  /** List is sorted by the `order` field (1 = first) */
  ordered?: boolean;
  /** One fixed set of details stored at siteContent/{single} instead of a list */
  single?: string;
  /** Short note shown at the top of the tab */
  intro?: string;
};

import { DEFAULT_CONTACT, DEFAULT_COUNTERS, DEFAULT_JOURNEY, HERO_PAGES } from "../cms/siteContent";

/** Where an item lives in Firestore */
export const collectionOf = (s: CollectionSchema) => (s.single ? "siteContent" : s.id);

const POSITION: Field = { key: "order", label: "Position", type: "number", help: "1 = first. Lower numbers show first." };

export const SCHEMAS: CollectionSchema[] = [
  {
    id: "events",
    title: "Events",
    singular: "event",
    nameKey: "title",
    eventDates: true,
    fields: [
      { key: "title", ar: "titleAr", label: "Title", type: "text", required: true },
      { key: "description", ar: "descriptionAr", label: "Description", type: "textarea", required: true },
      { key: "location", ar: "locationAr", label: "Venue", type: "text" },
      { key: "timeRange", ar: "timeRangeAr", label: "Hours", type: "text", help: "e.g. 10 am – 5 pm. Leave empty to hide." },
      { key: "imageSrc", label: "Photo", type: "image", folder: "events", help: "Optional. Without a photo the card shows the dates on a navy panel." },
      { key: "buttonText", ar: "buttonTextAr", label: "Button text", type: "text", help: "Optional, e.g. Book a meeting. Empty = Register now." },
      { key: "buttonLink", label: "Button link", type: "link", help: "Optional. A site page like /contact#form, or a full https:// link. Empty = the registration form." },
      { key: "detailsText", ar: "detailsTextAr", label: "Second button text", type: "text", help: "Optional, e.g. Event details. Shown only with a link below." },
      { key: "detailsLink", label: "Second button link", type: "link", help: "Optional full https:// link, e.g. the organiser's event page. Opens in a new tab." },
      { key: "externalLink", label: "Recording link (after the event)", type: "link", help: "Shown as Watch Recording once the event is over." },
      { key: "tag", ar: "tagAr", label: "Past event label", type: "text", help: "Optional small label on past events, e.g. Attended." },
    ],
  },
  {
    id: "articles",
    title: "Blog articles",
    singular: "article",
    nameKey: "title",
    fields: [
      { key: "title", ar: "titleAr", alsoAr: "title_ar", label: "Title", type: "text", required: true },
      { key: "description", ar: "descriptionAr", alsoAr: "description_ar", label: "Summary", type: "textarea", required: true },
      { key: "category", ar: "categoryAr", alsoAr: "category_ar", label: "Category", type: "text" },
      { key: "authors", ar: "authorsAr", alsoAr: "authors_ar", label: "Author(s)", type: "text" },
      { key: "readTime", ar: "readTimeAr", alsoAr: "readTime_ar", label: "Read time", type: "text", help: "e.g. 5 min read" },
      { key: "tags", ar: "tagsAr", alsoAr: "tags_ar", label: "Filter tags", type: "tags",
        help: "Comma separated. Blog filters use: Oracle EPM, ESG Reporting, AI for EPM, Company News" },
      { key: "imageSrc", alsoKey: "imageUrl", label: "Image", type: "image", folder: "articles", help: "Optional. Without an image the card shows a navy and gold cover with the title." },
      { key: "body", ar: "bodyAr", alsoAr: "body_ar", label: "Article text", type: "markdown",
        help: "The full article, shown on its own page. ## for headings, **bold**, blank line = new paragraph." },
      { key: "externalLink", label: "Outside article link", type: "link", help: "Only for articles hosted elsewhere (e.g. Medium). Used when Article text is empty." },
      { key: "featureArticle", label: "Featured article (shown at the top of the Blogs page)", type: "bool" },
    ],
  },
  {
    id: "jobs",
    title: "Job posts",
    singular: "job",
    nameKey: "title",
    fields: [
      { key: "title", ar: "titleAr", label: "Job title", type: "text", required: true },
      { key: "department", ar: "departmentAr", label: "Department", type: "text" },
      { key: "location", ar: "locationAr", label: "Location", type: "text", help: "e.g. Remote, Ajman" },
      { key: "type", ar: "typeAr", label: "Type", type: "text", help: "e.g. Full-time" },
      { key: "description", ar: "descriptionAr", label: "Description", type: "markdown", required: true,
        help: "Supports simple formatting: **bold**, - bullet lists, blank line = new paragraph." },
    ],
  },
  {
    id: "home",
    single: "home",
    title: "Home: counters",
    singular: "counters",
    nameKey: "clients",
    intro: "The three numbers in the home page banner. Each box shows the number on the site now: change it and save, and the site updates within a minute.",
    fields: [
      { key: "clients", label: "Clients (shown with a +, e.g. 26+)", type: "number", initial: DEFAULT_COUNTERS.clients },
      { key: "projects", label: "Projects (shown with a +, e.g. 40+)", type: "number", initial: DEFAULT_COUNTERS.projects },
      { key: "countries", label: "Countries", type: "number", initial: DEFAULT_COUNTERS.countries },
    ],
  },
  {
    id: "ourWork",
    title: "Home: Our Work",
    singular: "project",
    nameKey: "client",
    ordered: true,
    intro: "Project cards in the home page Our Work section. Empty spots up to 3 show \"More projects coming soon\".",
    fields: [
      { key: "client", ar: "clientAr", label: "Client name", type: "text", required: true },
      { key: "title", ar: "titleAr", label: "Project title", type: "text", required: true, help: "Best under 40 characters (shows up to 2 lines)." },
      { key: "description", ar: "descriptionAr", label: "Short description", type: "textarea", required: true, help: "One sentence, best under 110 characters (shows up to 3 lines)." },
      { key: "industry", ar: "industryAr", label: "Tag", type: "text", help: "1–2 words, e.g. Oracle EPM. Longer tags are cut off." },
      { key: "badge", ar: "badgeAr", label: "Status badge", type: "text", help: "e.g. Delivered. Leave empty to hide." },
      { key: "challenge", ar: "challengeAr", label: "Challenge (Our Work page)", type: "textarea", help: "Optional. Shown on the Our Work page card." },
      { key: "whatWeDid", ar: "whatWeDidAr", label: "What we did (Our Work page)", type: "textarea" },
      { key: "outcome", ar: "outcomeAr", label: "Outcome (Our Work page)", type: "textarea" },
      { key: "storyLink", label: "Read the story link", type: "link", help: "Optional. A site page like /blogs/esg-emissions-lessons." },
      { key: "imageSrc", label: "Photo (English page)", type: "image", folder: "our-work" },
      { key: "imageSrcAr", label: "Photo (Arabic page)", type: "image", folder: "our-work", help: "Optional. Empty = same photo as English." },
      POSITION,
    ],
  },
  {
    id: "clientLogos",
    title: "Home: Client logos",
    singular: "logo",
    nameKey: "name",
    ordered: true,
    intro: "Client logos on the home page. Every logo on the site is in this list, so each one can be changed, moved or deleted here.",
    fields: [
      { key: "name", label: "Company name", type: "text", required: true, help: "Not shown on the site. Read out by screen readers and used as the name in this list." },
      { key: "imageSrc", label: "Logo", type: "image", folder: "client-logos", required: true, help: "PNG with a transparent background works best, at least 300 px wide." },
      POSITION,
    ],
  },
  {
    id: "founders",
    title: "Founders",
    singular: "founder",
    nameKey: "name",
    ordered: true,
    intro: "Founder cards on the Business page.",
    fields: [
      { key: "name", ar: "nameAr", label: "Name", type: "text", required: true },
      { key: "tagline", ar: "taglineAr", label: "Line under the name", type: "text" },
      { key: "role", ar: "roleAr", label: "Role", type: "text", help: "e.g. Founder, The A&M Internationals" },
      { key: "bio", ar: "bioAr", label: "Bio", type: "textarea" },
      { key: "imageSrc", label: "Photo", type: "image", folder: "team", required: true, help: "Portrait photo works best." },
      POSITION,
    ],
  },
  {
    id: "team",
    title: "Team",
    singular: "team member",
    nameKey: "name",
    ordered: true,
    intro: "Our Team grid on the Business page.",
    fields: [
      { key: "name", ar: "nameAr", label: "Name", type: "text", required: true, help: "Arabic is optional; empty = English name." },
      { key: "role", ar: "roleAr", label: "Role", type: "text", help: "Short works best, e.g. EPM Consultant." },
      { key: "imageSrc", label: "Photo", type: "image", folder: "team", help: "Portrait (3:4) photo works best. Leave empty to show a placeholder until the photo is ready." },
      POSITION,
    ],
  },
  {
    id: "contact",
    single: "contact",
    title: "Contact details",
    singular: "contact details",
    nameKey: "email",
    intro: "Shown on the Contact page and in the footer of every page. Each box shows what is on the site now: change it and save.",
    fields: [
      { key: "phone", label: "Phone", type: "text", initial: DEFAULT_CONTACT.phone },
      { key: "email", label: "Email", type: "text", initial: DEFAULT_CONTACT.email },
      { key: "whatsapp", label: "WhatsApp number", type: "text", initial: DEFAULT_CONTACT.whatsapp },
      { key: "extras", label: "More contact details", type: "pairs", help: "Anything extra, e.g. a second phone number or another email. Shown in the footer and on the Contact page." },
      { key: "hours", ar: "hoursAr", label: "Working hours", type: "text", help: "e.g. Mon–Sat, 9 AM–6 PM GST" },
      { key: "office", ar: "officeAr", label: "Office address", type: "textarea" },
      { key: "mapLink", label: "Google Maps link", type: "link", initial: DEFAULT_CONTACT.mapLink },
    ],
  },
  {
    id: "journey",
    single: "journey",
    title: "Our Journey",
    singular: "Our Journey",
    nameKey: "items",
    intro: "The milestones on the Our Journey line (About Us page), top to bottom. Add, change, reorder or remove them, then save.",
    fields: [
      { key: "items", label: "Milestones", type: "lines", initial: DEFAULT_JOURNEY, help: "One or two lines each, e.g. Nov 2026 — Became an Oracle PartnerNetwork member" },
    ],
  },
  {
    id: "heroes",
    single: "heroes",
    title: "Page banners",
    singular: "page banners",
    nameKey: "business",
    intro: "The large banner photo at the top of each page. Upload a photo to replace a page's banner; remove it to go back to the built-in one. A wide photo works best (at least 1920 × 900). The same photo is used on phones, tablets and both languages.",
    fields: HERO_PAGES.map((p) => ({ key: p.key, label: p.label, type: "image" as const, folder: "page-banners" })),
  },
];
