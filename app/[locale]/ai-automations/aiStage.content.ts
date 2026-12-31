import { t, type DeclarationContent } from "intlayer";

/**
 * Words used inside the AI Automations screen: one EPM Planning style forecast grid that the agent works on for all three services.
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
                t({ en: "The agent reads the whole grid for you.", ar: "الوكيل يقرأ الشبكة كاملة من أجلك." }),
                t({ en: "Ask a question. The answer comes back and no data leaves.", ar: "اطرح سؤالًا. تصلك الإجابة ولا تخرج أي بيانات." }),
            ],
        ],
        again: t({ en: "Play again", ar: "أعد العرض" }),
        // words inside the EPM Planning style screen
        epm: {
            app: t({ en: "EPM Planning:", ar: "EPM Planning:" }),
            admin: t({ en: "Administrator", ar: "المسؤول" }),
            tabs: [t({ en: "Rolling Forecast", ar: "التوقعات المتجددة" }), t({ en: "Dimensions", ar: "الأبعاد" }), t({ en: "Rules", ar: "القواعد" }), t({ en: "Jobs", ar: "المهام" }), t({ en: "Approvals", ar: "الموافقات" })],
            title: t({ en: "Rolling Forecast", ar: "التوقعات المتجددة" }),
            env: [t({ en: "Test environment", ar: "بيئة الاختبار" }), t({ en: "Night run", ar: "التشغيل الليلي" }), t({ en: "Inside your Oracle Cloud", ar: "داخل سحابة Oracle الخاصة بك" })],
            placeholder: t({ en: "Ask the agent", ar: "اسأل الوكيل" }),
            commands: [t({ en: "Add a Cost Centre dimension", ar: "أضف بُعد مركز التكلفة" }), t({ en: "Run the night close", ar: "شغّل الإقفال الليلي" }), t({ en: "Why is opex over plan this quarter?", ar: "لماذا تجاوزت المصروفات التشغيلية الخطة هذا الربع؟" })],
            nightCmd: t({ en: "Night close, scheduled every night", ar: "الإقفال الليلي، مجدول كل ليلة" }),
            pov: [t({ en: "Entity", ar: "الكيان" }), t({ en: "Currency", ar: "العملة" }), t({ en: "Scenario", ar: "السيناريو" })],
            povVals: [t({ en: "USD, thousands", ar: "دولار، بالآلاف" }), t({ en: "Forecast FY26", ar: "توقعات FY26" })],
            ents: [t({ en: "UAE", ar: "الإمارات" }), t({ en: "Saudi Arabia", ar: "السعودية" }), t({ en: "Qatar", ar: "قطر" }), t({ en: "Egypt", ar: "مصر" }), t({ en: "Group", ar: "المجموعة" })],
            account: t({ en: "Account", ar: "الحساب" }),
            months: [t({ en: "Apr", ar: "أبريل" }), t({ en: "May", ar: "مايو" }), t({ en: "Jun", ar: "يونيو" }), t({ en: "Jul", ar: "يوليو" }), t({ en: "Aug", ar: "أغسطس" }), t({ en: "Sep", ar: "سبتمبر" })],
            toPlan: t({ en: "To plan", ar: "مقابل الخطة" }),
            rows: [t({ en: "Revenue", ar: "الإيرادات" }), t({ en: "Cost of Sales", ar: "تكلفة المبيعات" }), t({ en: "Gross Profit", ar: "إجمالي الربح" }), t({ en: "Salaries", ar: "الرواتب" }), t({ en: "Finance", ar: "المالية" }), t({ en: "Operations", ar: "العمليات" }), t({ en: "Sales", ar: "المبيعات" }), t({ en: "Travel", ar: "السفر" }), t({ en: "Marketing", ar: "التسويق" }), t({ en: "Total Opex", ar: "إجمالي المصروفات التشغيلية" }), t({ en: "Operating Profit", ar: "الربح التشغيلي" })],
            approve: t({ en: "Approve", ar: "موافقة" }),
            // the agent strip: a short label, then the line under it
            tags: [t({ en: "Agent", ar: "الوكيل" }), t({ en: "Build plan", ar: "خطة البناء" }), t({ en: "Building", ar: "جارٍ البناء" }), t({ en: "Done", ar: "تم" }), t({ en: "Night run", ar: "التشغيل الليلي" }), t({ en: "Good morning", ar: "صباح الخير" }), t({ en: "Connected", ar: "متصل" }), t({ en: "Reading", ar: "جارٍ القراءة" }), t({ en: "Answer", ar: "الإجابة" })],
            ready: t({ en: "Ready.", ar: "جاهز." }),
            plan: t({ en: "1 new dimension: Cost Centre · 214 members from the HR list · 6 forms and 12 rules updated", ar: "بُعد جديد واحد: مركز التكلفة · 214 عضوًا من قائمة الموارد البشرية · تحديث 6 نماذج و12 قاعدة" }),
            building: t({ en: "Adding Cost Centre under Salaries and rebuilding the forms.", ar: "إضافة مركز التكلفة تحت الرواتب وإعادة بناء النماذج." }),
            built: t({ en: "Checked against the plan. Every change is recorded.", ar: "تم التحقق مقابل الخطة. كل تغيير مسجَّل." }),
            started: t({ en: "Started at 01:00. Nobody is logged in.", ar: "بدأ عند 01:00. لا أحد مسجّل الدخول." }),
            loaded: t({ en: "records loaded", ar: "سجل تم تحميله" }),
            consolidated: t({ en: "records consolidated", ar: "سجل تم توحيده" }),
            morning: t({ en: "The close report was sent to the finance team at 06:30.", ar: "أُرسل تقرير الإقفال إلى فريق المالية عند 06:30." }),
            connected: t({ en: "General Ledger, Payables and Forecast are connected inside your Oracle Cloud.", ar: "دفتر الأستاذ العام والحسابات الدائنة والتوقعات متصلة داخل سحابة Oracle الخاصة بك." }),
            reading: t({ en: "Reading every account and month against the plan.", ar: "قراءة كل حساب وكل شهر مقابل الخطة." }),
            answer: t({ en: "August is the month that broke plan. Open the August lines to see which accounts.", ar: "أغسطس هو الشهر الذي تجاوز الخطة. افتح بنود أغسطس لمعرفة الحسابات." }),
            // the small result pills at the end of the strip
            members: t({ en: "Members", ar: "الأعضاء" }),
            of: t({ en: "of", ar: "من" }),
            forms: t({ en: "Forms", ar: "النماذج" }),
            rules: t({ en: "Rules", ar: "القواعد" }),
            tests: t({ en: "Tests", ar: "الاختبارات" }),
            beforeLogin: t({ en: "Ready before the team logs in", ar: "جاهز قبل دخول الفريق" }),
            sources: t({ en: "3 sources connected", ar: "3 مصادر متصلة" }),
            none: t({ en: "0 records sent outside Oracle", ar: "0 سجل أُرسل خارج Oracle" }),
        },
    },
} satisfies DeclarationContent;

export default aiStageContent;
