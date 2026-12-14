import { t, type DeclarationContent } from "intlayer";

/**
 * Words used inside the three AI Automations screens (the app, the night run, the Oracle Cloud box).
 * All of it is stand-in copy until the final text arrives.
 */
const aiStageContent = {
    key: "aiStage",
    content: {
        // one line per step of each story, said at the foot of the panel
        says: [
            [
                t({ en: "You ask in plain words.", ar: "تطلب بكلمات بسيطة." }),
                t({ en: "The agent adds the dimension and builds its members.", ar: "الوكيل يضيف البُعد ويبني أعضاءه." }),
                t({ en: "It updates the forms, checks the rules and reports back.", ar: "يحدّث النماذج ويتحقق من القواعد ثم يبلغك." }),
            ],
            [
                t({ en: "Overnight, each entity's data loads by itself.", ar: "خلال الليل تُحمَّل بيانات كل كيان تلقائيًا." }),
                t({ en: "The group is consolidated and every test is run.", ar: "تُوحَّد المجموعة ويُشغَّل كل اختبار." }),
                t({ en: "By morning the report is with finance.", ar: "في الصباح يكون التقرير لدى الإدارة المالية." }),
            ],
            [
                t({ en: "Your sources connect inside your own Oracle Cloud.", ar: "مصادرك تتصل داخل سحابة Oracle الخاصة بك." }),
                t({ en: "Switch the model. Nothing else changes.", ar: "بدّل النموذج. لا شيء آخر يتغير." }),
                t({ en: "Ask a question. The answer comes back and no data leaves.", ar: "اطرح سؤالًا. تصلك الإجابة ولا تخرج أي بيانات." }),
            ],
        ],
        again: t({ en: "Play again", ar: "أعد العرض" }),
        build: {
            sub: t({ en: "Planning app", ar: "تطبيق التخطيط" }),
            status: [t({ en: "Ready", ar: "جاهز" }), t({ en: "Building", ar: "جارٍ البناء" }), t({ en: "Done", ar: "تم" })],
            dimsLabel: t({ en: "Dimensions", ar: "الأبعاد" }),
            dims: [t({ en: "Account", ar: "الحساب" }), t({ en: "Entity", ar: "الكيان" }), t({ en: "Period", ar: "الفترة" }), t({ en: "Scenario", ar: "السيناريو" }), t({ en: "Version", ar: "الإصدار" })],
            added: t({ en: "Cost Centre", ar: "مركز التكلفة" }),
            fresh: t({ en: "new", ar: "جديد" }),
            forms: t({ en: "Forms", ar: "النماذج" }),
            rules: t({ en: "Rules", ar: "القواعد" }),
            ask: t({ en: "Add a Cost Centre dimension to the Planning app", ar: "أضف بُعد مركز التكلفة إلى تطبيق التخطيط" }),
            building: t({ en: "Building Cost Centre", ar: "بناء مركز التكلفة" }),
            members: t({ en: "members", ar: "عضو" }),
            // a leading dash marks a member that sits under the one before it
            list: [
                t({ en: "Operations", ar: "العمليات" }), t({ en: "-Dubai", ar: "-دبي" }), t({ en: "-Riyadh", ar: "-الرياض" }), t({ en: "-Doha", ar: "-الدوحة" }),
                t({ en: "Finance", ar: "المالية" }), t({ en: "-Treasury", ar: "-الخزينة" }), t({ en: "-Reporting", ar: "-التقارير" }),
                t({ en: "Sales", ar: "المبيعات" }), t({ en: "-Gulf", ar: "-الخليج" }), t({ en: "-Levant", ar: "-بلاد الشام" }),
            ],
            chips: [t({ en: "Forms updated", ar: "تم تحديث النماذج" }), t({ en: "Rules validated", ar: "تم التحقق من القواعد" }), t({ en: "No errors", ar: "لا أخطاء" })],
        },
        night: {
            sub: t({ en: "Night run", ar: "التشغيل الليلي" }),
            status: [t({ en: "Scheduled", ar: "مجدول" }), t({ en: "Running", ar: "قيد التشغيل" }), t({ en: "Done", ar: "تم" })],
            cols: [t({ en: "Entity", ar: "الكيان" }), t({ en: "Data load", ar: "تحميل البيانات" }), t({ en: "Records", ar: "السجلات" }), t({ en: "Status", ar: "الحالة" })],
            ents: [t({ en: "UAE", ar: "الإمارات" }), t({ en: "Saudi Arabia", ar: "السعودية" }), t({ en: "Qatar", ar: "قطر" }), t({ en: "Egypt", ar: "مصر" }), t({ en: "Group", ar: "المجموعة" })],
            // queued, loading, loaded, consolidating, consolidated
            states: [t({ en: "Queued", ar: "في الانتظار" }), t({ en: "Loading", ar: "جارٍ التحميل" }), t({ en: "Loaded", ar: "تم التحميل" }), t({ en: "Consolidating", ar: "جارٍ التوحيد" }), t({ en: "Consolidated", ar: "تم التوحيد" })],
            tests: t({ en: "Tests", ar: "الاختبارات" }),
            passed: t({ en: "passed", ar: "ناجح" }),
            sent: t({ en: "Report sent to finance", ar: "أُرسل التقرير إلى المالية" }),
        },
        cloud: {
            sub: t({ en: "OCI Generative AI", ar: "OCI Generative AI" }),
            status: [t({ en: "Ready", ar: "جاهز" }), t({ en: "Thinking", ar: "يفكّر" }), t({ en: "Answered", ar: "تمت الإجابة" })],
            label: t({ en: "Your Oracle Cloud", ar: "سحابة Oracle الخاصة بك" }),
            data: [t({ en: "General Ledger", ar: "دفتر الأستاذ العام" }), t({ en: "Payables", ar: "الحسابات الدائنة" }), t({ en: "Forecast", ar: "التوقعات" })],
            connected: t({ en: "Connected", ar: "متصل" }),
            model: t({ en: "Model", ar: "النموذج" }),
            models: [t({ en: "Model A", ar: "النموذج أ" }), t({ en: "Model B", ar: "النموذج ب" }), t({ en: "Your own", ar: "نموذجك" })],
            ask: t({ en: "Why is opex over plan this quarter?", ar: "لماذا تجاوزت المصروفات التشغيلية الخطة هذا الربع؟" }),
            answer: t({ en: "August is the month that broke plan. Open the August lines to see which accounts.", ar: "أغسطس هو الشهر الذي تجاوز الخطة. افتح بنود أغسطس لمعرفة الحسابات." }),
            chart: t({ en: "Opex, plan and actual", ar: "المصروفات التشغيلية: الخطة والفعلي" }),
            months: [t({ en: "Apr", ar: "أبريل" }), t({ en: "May", ar: "مايو" }), t({ en: "Jun", ar: "يونيو" }), t({ en: "Jul", ar: "يوليو" }), t({ en: "Aug", ar: "أغسطس" }), t({ en: "Sep", ar: "سبتمبر" })],
            none: t({ en: "records sent outside Oracle", ar: "سجل أُرسل خارج Oracle" }),
        },
    },
} satisfies DeclarationContent;

export default aiStageContent;
