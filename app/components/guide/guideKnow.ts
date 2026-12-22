import type { AppLocale } from "@/types/locale";

type Both = Record<AppLocale, string>;
export type Place = { id: string; path: string; title: Both; words: string };

/** Where the guide can take a visitor, and the words that lead there (English and Arabic). */
export const PLACES: Place[] = [
  { id: "finance", path: "/finance-transformation", title: { en: "Finance Transformation", ar: "التحول المالي" }, words: "finance financial transformation oracle epm consolidation close month-end year-end fccs planning budget budgeting forecast forecasting spreadsheet excel reconciliation reconcile accounts narrative reporting tax data management modules implementation المالي التحول إقفال توحيد موازنة تخطيط تسوية حسابات تقارير ضريبة" },
  { id: "managed", path: "/finance-transformation#managed-services", title: { en: "Managed Services", ar: "الخدمات المُدارة" }, words: "managed services support maintenance monthly updates testing administration health check دعم صيانة خدمات مدارة تحديثات" },
  { id: "method", path: "/methodology", title: { en: "Our Methodology", ar: "منهجيتنا" }, words: "method methodology process approach how work steps assess design deploy sustain project منهجية طريقة عمل تقييم تصميم تنفيذ استدامة" },
  { id: "ai", path: "/ai-automations", title: { en: "AI Automations", ar: "أتمتة الذكاء الاصطناعي" }, words: "ai artificial intelligence automation automate automations oracle cloud ذكاء اصطناعي أتمتة" },
  { id: "agent", path: "/features", title: { en: "EPM Build Agent", ar: "وكيل بناء EPM" }, words: "agent build epm assistant product features وكيل بناء مساعد" },
  { id: "digital", path: "/digital-transformation", title: { en: "Digital Transformation", ar: "التحول الرقمي" }, words: "digital transformation technology الرقمي التحول تقنية" },
  { id: "stories", path: "/success-stories", title: { en: "Success Stories", ar: "قصص النجاح" }, words: "success stories case study studies clients results projects قصص نجاح عملاء نتائج مشاريع" },
  { id: "about", path: "/business#team", title: { en: "About us and the team", ar: "من نحن والفريق" }, words: "about company team founders founder leadership who people anusha sijith من نحن الفريق المؤسسون القيادة" },
  { id: "apart", path: "/what-sets-us-apart", title: { en: "What Sets Us Apart", ar: "ما يميزنا" }, words: "why choose different apart advantage لماذا يميزنا ميزة" },
  { id: "impact", path: "/impacts", title: { en: "Impact", ar: "الأثر" }, words: "impact giving charity community education sustainability social الأثر عطاء مجتمع تعليم استدامة" },
  { id: "careers", path: "/careers", title: { en: "Careers", ar: "الوظائف" }, words: "career careers job jobs hiring role roles apply work vacancy وظائف وظيفة توظيف عمل" },
  { id: "events", path: "/events", title: { en: "Events", ar: "الفعاليات" }, words: "event events webinar conference register فعاليات فعالية ندوة مؤتمر تسجيل" },
  { id: "blogs", path: "/blogs", title: { en: "Blog", ar: "المدونة" }, words: "blog blogs article articles news insights مدونة مقالات أخبار" },
  { id: "contact", path: "/contact#form", title: { en: "Contact", ar: "تواصل معنا" }, words: "contact email call phone reach talk price pricing cost quote meeting تواصل بريد اتصال هاتف سعر تكلفة عرض اجتماع" },
];

/** "Which of these sounds like you?" Each answer names the module it points to and where that lives. */
export const PROBLEMS: { label: Both; module: Both; place: string }[] = [
  { label: { en: "Month-end close takes too long", ar: "الإقفال الشهري يستغرق وقتًا طويلًا" }, module: { en: "Financial Consolidation and Close", ar: "التوحيد المالي والإقفال" }, place: "finance" },
  { label: { en: "Our budgets live in spreadsheets", ar: "موازناتنا تُدار في جداول البيانات" }, module: { en: "Planning and Budgeting", ar: "التخطيط والموازنة" }, place: "finance" },
  { label: { en: "Our accounts don't match", ar: "حساباتنا غير متطابقة" }, module: { en: "Account Reconciliation", ar: "تسوية الحسابات" }, place: "finance" },
  { label: { en: "We want AI in our finance work", ar: "نريد الذكاء الاصطناعي في عملنا المالي" }, module: { en: "AI Automations", ar: "أتمتة الذكاء الاصطناعي" }, place: "ai" },
];

/** The guided tour: where it stops and what the guide says there. */
export const TOUR: { place: string; path?: string; line: Both }[] = [
  { place: "home", path: "/", line: { en: "This is the home page. It says who A&M is and what it does.", ar: "هذه الصفحة الرئيسية. تعرّف بـ A&M وبما تقدّمه." } },
  { place: "finance", line: { en: "Finance Transformation: the Oracle EPM modules A&M implements.", ar: "التحول المالي: وحدات Oracle EPM التي تنفّذها A&M." } },
  { place: "method", line: { en: "Methodology: how every project runs, in four stages.", ar: "المنهجية: كيف يسير كل مشروع عبر أربع مراحل." } },
  { place: "ai", line: { en: "AI Automations: the agent and automation work.", ar: "أتمتة الذكاء الاصطناعي: أعمال الوكيل والأتمتة." } },
  { place: "contact", line: { en: "And this is where you reach the team.", ar: "وهنا يمكنك التواصل مع الفريق." } },
];

/** The places whose words best match what the visitor typed, best first (at most three). */
export function searchPlaces(text: string): Place[] {
  const tokens = text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2);
  return PLACES.map((p) => [p, tokens.filter((w) => `${p.words} ${p.title.en} ${p.title.ar}`.toLowerCase().includes(w)).length] as const)
    .filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([p]) => p);
}
