import type { SiteConfig } from "@/types/config";

/**
 * ============================================================================
 * STAKY Landing Mini — ملف الإعدادات الموحد للعميل
 * ============================================================================
 * لتخصيص الصفحة لأي تاجر أو منتج جديد، يكفي تعديل القيم داخل هذا الملف فقط
 * دون الحاجة لتعديل الكود أو المكونات.
 * ============================================================================
 */
export const siteConfig: SiteConfig = {
  // 1. بيانات العلامة التجارية للتاجر
  business: {
    name: "أورا ساوند",
    tagline: "تقنية صوتية فاخرة",
    logoUrl: "", // يمكنك وضع رابط شعار العميل هنا مثل: "/images/client-logo.png"
    logoAlt: "شعار أورا ساوند",
    city: "الدار البيضاء، المغرب",
  },

  // 2. بيانات المنتج الرئيسي (منتج أو خدمة واحدة فقط)
  product: {
    badge: "الأكثر طلباً هذا الشهر",
    name: "سماعات AURA Buds Pro",
    subtitle: "صوت مكاني غامر وعزل ذكي للضوضاء",
    shortDescription:
      "استمتع بتجربة استماع نقية بلا حدود مع سماعات أورا برو اللاسلكية. تصميم انسيابي خفيف الوزن، عزل ضوضاء احترافي، وبطارية تدوم حتى 40 ساعة لترافقك طوال اليوم بأناقة استثنائية.",
    price: "350",
    currency: "DH",
    oldPrice: "590",
    discountLabel: "وفر 40%",
    heroCtaLabel: "اطلب الآن",
    orderCtaLabel: "اطلب الآن عبر واتساب",
    heroImage: {
      src: "/images/hero-product.jpg",
      alt: "سماعات AURA Buds Pro اللاسلكية بعلبة شحن شفافة",
    },
    galleryImages: [
      {
        src: "/images/hero-product.jpg",
        alt: "العلبة المفتوحة وسماعات AURA Buds Pro",
        caption: "تصميم لؤلؤي فاخر بحواف شفافة عاكسة للضوء",
      },
      {
        src: "/images/detail-closeup.jpg",
        alt: "تفاصيل السماعة عن قرب",
        caption: "هندسة صوتية دقيقة وملمس مريح للأذن",
      },
      {
        src: "/images/detail-kit.jpg",
        alt: "محتويات علبة AURA Buds Pro الكاملة",
        caption: "طقم متكامل مع 3 مقاسات من وسادات السيليكون",
      },
    ],
    quickHighlights: [
      { value: "40 ساعة", label: "عمر البطارية الإجمالي" },
      { value: "ANC", label: "عزل ضوضاء ذكي" },
      { value: "توصيل مجاني", label: "لجميع مدن المغرب" },
    ],
  },

  // 3. القسم الثاني: مميزات المنتج (من 3 إلى 4 مميزات)
  featuresSection: {
    eyebrow: "لماذا تختار AURA Buds Pro؟",
    title: "أداء استثنائي في كل تفصيلة",
    subtitle:
      "صُممت لتمنحك نقاءً صوتياً يشبه الاستوديو، مع راحة تدوم لساعات ومظهر عصري يخطف الأنظار.",
    items: [
      {
        id: "anc",
        title: "عزل ضوضاء نشط ذكي",
        description:
          "تحجب الضوضاء المحيطة تلقائياً لتعيش لحظاتك مع الموسيقى أو المكالمات بصفاء تام حتى في الأماكن المزدحمة.",
        icon: "volume",
        gradientFrom: "#7C3AED",
        gradientTo: "#3B82F6",
        tag: "تقنية ANC",
      },
      {
        id: "battery",
        title: "بطارية تدوم 40 ساعة",
        description:
          "استمع حتى 8 ساعات متواصلة بشحنة واحدة، و32 ساعة إضافية مع علبة الشحن السريع بمنفذ USB-C.",
        icon: "battery",
        gradientFrom: "#EC4899",
        gradientTo: "#8B5CF6",
        tag: "شحن سريع",
      },
      {
        id: "spatial",
        title: "صوت مكاني محيطي 3D",
        description:
          "توازن مذهل بين الجهير العميق والتفاصيل الدقيقة لتمنحك إحساساً واقعياً بالحركة والعمق الصوتي.",
        icon: "sparkles",
        gradientFrom: "#F97316",
        gradientTo: "#EC4899",
        tag: "جودة Hi-Fi",
      },
      {
        id: "connect",
        title: "اتصال فوري ومقاومة للماء",
        description:
          "اقتران تلقائي عبر Bluetooth 5.4 بمجرد فتح العلبة، مع مقاومة لرذاذ الماء والتعرق بمعيار IPX5.",
        icon: "zap",
        gradientFrom: "#F59E0B",
        gradientTo: "#F97316",
        tag: "IPX5",
      },
    ],
  },

  // 4. القسم الثالث: تفاصيل المنتج، الفوائد، طريقة الاستخدام ومحتويات العرض
  detailsSection: {
    eyebrow: "نظرة عن قرب",
    title: "كل ما تحتاجه لتجربة صوتية متكاملة",
    description:
      "تم اختبار كل قطعة بعناية لضمان أعلى معايير الجودة والراحة اليومية. خفيفة الوزن لدرجة تنسى أنك ترتديها، وقوية بما يكفي لمواكبة يومك المزدحم بين العمل والرياضة والسفر.",
    benefits: [
      "ميكروفون مزدوج بتقنية تقليل الضوضاء لمكالمات واضحة تماماً.",
      "تحكم ذكي باللمس لتشغيل المقاطع والرد على المكالمات وتغيير وضع العزل.",
      "متوافقة مع جميع هواتف iPhone و Android والأجهزة اللوحية والحواسيب.",
      "وسادات سيليكون طبية ناعمة بـ 3 مقاسات لضمان ثبات مثالي.",
    ],
    usageTitle: "طريقة الاستخدام في 3 خطوات",
    usageSteps: [
      {
        number: "01",
        title: "افتح العلبة",
        description: "تتحول السماعات تلقائياً لوضع الاقتران الفوري بمجرد فتح الغطاء.",
      },
      {
        number: "02",
        title: "اختر AURA Buds Pro",
        description: "اضغط للربط عبر البلوتوث لمرة واحدة، وستتصل تلقائياً في كل مرة.",
      },
      {
        number: "03",
        title: "استمتع بتجربتك",
        description: "تحكم في الصوت ووضع عزل الضوضاء بلمسة خفيفة على أي سماعة.",
      },
    ],
    contentsTitle: "محتويات العرض",
    boxContents: [
      { label: "سماعتان AURA Buds Pro", quantity: "×2" },
      { label: "علبة الشحن اللؤلؤية الذكية", quantity: "×1" },
      { label: "كابل شحن سريع USB-C", quantity: "×1" },
      { label: "وسادات سيليكون بمقاسات (S / M / L)", quantity: "3 أزواج" },
      { label: "دليل الاستخدام السريع", quantity: "×1" },
    ],
  },

  // 5. القسم الرابع: الطلب عبر واتساب ومعلومات الاتصال
  orderSection: {
    eyebrow: "جاهز للطلب؟",
    title: "احصل على نسختك الآن قبل نفاد الكمية",
    subtitle:
      "الطلب سريع وبسيط عبر واتساب. اضغط على الزر بالأسفل لإرسال طلبك مباشرة وتأكيد عنوان التوصيل في أقل من دقيقة.",
    summaryTitle: "ملخص العرض الخاص",
    summaryBullets: [
      "المنتج: سماعات AURA Buds Pro الأصلية",
      "توصيل سريع ومجاني لجميع مدن المغرب",
      "الدفع نقداً عند الاستلام بعد المعاينة",
      "ضمان الجودة والاستبدال خلال 30 يوماً",
    ],
    guaranteeNote: "ضمان الرضا التام • الدفع عند الاستلام • خدمة عملاء سريعة",
    whatsappNumber: "212600000000", // ضع رقم التاجر هنا بصيغة دولية بدون +
    whatsappMessageTemplate:
      "السلام عليكم، أريد طلب المنتج: {productName}\nالسعر: {price} {currency}\nمن فضلكم تأكيد التوفر وتفاصيل التوصيل.",
    contacts: [
      {
        id: "phone",
        label: "الهاتف",
        value: "+212 6 00 00 00 00",
        href: "tel:+212600000000",
        icon: "phone",
      },
      {
        id: "email",
        label: "البريد الإلكتروني",
        value: "contact@staky.ma",
        href: "mailto:contact@staky.ma",
        icon: "mail",
      },
      {
        id: "city",
        label: "الموقع",
        value: "الدار البيضاء • توصيل وطني",
        icon: "map",
      },
      {
        id: "hours",
        label: "أوقات العمل",
        value: "الإثنين - السبت | 9:00 - 20:00",
        icon: "clock",
      },
    ],
  },

  // 6. ألوان التصميم المستوحاة من هوية STAKY (قابلة للتعديل لكل عميل)
  theme: {
    primary: "#7C3AED", // بنفسجي STAKY
    secondary: "#2563EB", // أزرق STAKY
    accentPink: "#EC4899", // وردي STAKY
    accentOrange: "#F97316", // برتقالي STAKY
    accentYellow: "#FACC15", // أصفر STAKY
    background: "#FFFFFF",
    textPrimary: "#0F172A",
    textSecondary: "#475569",
  },

  // 7. التحكم في إظهار أو إخفاء أي قسم أو عنصر
  visibility: {
    showHeaderBrand: true,
    showHeroBadge: true,
    showOldPrice: true,
    showHeroStats: true,
    showFeaturesSection: true,
    showDetailsSection: true,
    showUsageSteps: true,
    showBoxContents: true,
    showOrderSection: true,
    showContactCards: true,
    showFloatingOrderButton: true,
    showStakyFooter: true,
  },

  // 8. إعدادات تحسين محركات البحث SEO
  seo: {
    title: "سماعات AURA Buds Pro | نموذج STAKY Landing Mini",
    description:
      "قالب Landing Page احترافي لمنتج واحد بأسلوب 3D Glassmorphism مع أنيميشن متقدم، مصمم ومطور من طرف STAKY.",
    siteUrl: "https://staky-landing-mini.vercel.app",
  },

  // 9. تذييل STAKY الأصلي (يُرجى عدم تعديل الشعار أو العبارة)
  stakyFooter: {
    logoPath: "/staky-logo.jpg",
    creditText: "Designed & Developed by STAKY.",
    tagline: "Make Ideas Move.",
    websiteUrl: "https://staky-landing-mini.vercel.app",
  },
};
