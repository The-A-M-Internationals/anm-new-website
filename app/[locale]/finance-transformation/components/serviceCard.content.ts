import { t } from "intlayer";

const financeTransformationServiceCardContent = {
  key: "financeTransformationServiceCard",
  content: {
    exploreCta: t({
      en: "Talk to an EPM expert",
      ar: "تحدّث مع خبير EPM",
    }),
    // controls of the services stage: the lesson's playhead and the arrows that move between services
    pause: t({ en: "Pause", ar: "إيقاف" }),
    play: t({ en: "Play", ar: "تشغيل" }),
    previous: t({ en: "Previous service", ar: "الخدمة السابقة" }),
    next: t({ en: "Next service", ar: "الخدمة التالية" }),
  },
};

export default financeTransformationServiceCardContent;
