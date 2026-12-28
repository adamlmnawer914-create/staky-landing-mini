import type { SiteConfig } from "@/types/config";

/**
 * ============================================================================
 * STAKY Landing Mini — Demo Showcase Configuration
 * ============================================================================
 * نموذج عرض تجريبي (Demo Landing Page) يوضح جودة التصميم والأداء
 * التي تقدمها وكالة STAKY ضمن باقة Landing Mini بسعر 350 DH.
 * ============================================================================
 */
export const siteConfig: SiteConfig = {
  // 1. هوية وكالة STAKY Store (صاحبة النموذج التجريبي)
  business: {
    name: "STAKY Store",
    tagline: "نموذج تجريبي — باقة Landing Mini",
    logoUrl: "/staky-logo-wide.jpg",
    logoAlt: "STAKY — Make Ideas Move.",
    city: "المغرب • خدمة رقمية لجميع المدن",
  },

  // 2. بيانات العرض التجريبي (مثال حي لمنتج واحد داخل صفحة هبوط احترافية)
  product: {
    badge: "نموذج تجريبي من أعمال STAKY Store",
    name: "سماعات AURA Buds Pro",
    subtitle: "نموذج حي لصفحة هبوط احترافية لمنتج واحد",
    shortDescription:
      "هذه صفحة عرض تجريبية (Demo) من تصميم وكالة STAKY Store لإبراز مستوى التصميم ثلاثي الأبعاد والأنيميشن السلس الذي يحصل عليه منتجك ضمن باقة Landing Mini بسعر 350 DH.",
    price: "350",
    currency: "DH",
    oldPrice: "",
    discountLabel: "",
    heroCtaLabel: "اطلب صفحة مثل هذه",
    orderCtaLabel: "تواصل عبر واتساب مع STAKY Store",
    heroImage: {
      src: "/images/hero-product.jpg",
      alt: "عرض توضيحي لمنتج تجريبي داخل نموذج STAKY Landing Mini",
    },
    galleryImages: [
      {
        src: "/images/hero-product.jpg",
        alt: "الواجهة الرئيسية للمنتج التجريبي",
        caption: "مثال لعرض المنتج الرئيسي بإبراز بصري فاخر",
      },
      {
        src: "/images/detail-closeup.jpg",
        alt: "تفاصيل المنتج عن قرب",
        caption: "مثال لإبراز جودة وتفاصيل المنتج عن قرب",
      },
      {
        src: "/images/detail-kit.jpg",
        alt: "محتويات العرض",
        caption: "مثال لاستعراض محتويات الباقة أو العلبة بشكل مرتب",
      },
    ],
    quickHighlights: [
      { value: "4 أقسام", label: "واضحة ومركّزة للبيع" },
      { value: "سرعة عالية", label: "متجاوبة على الهاتف" },
      { value: "RTL عربي", label: "ربط مباشر بواتساب" },
    ],
  },

  // 3. القسم الثاني: مميزات التصميم وجودة العرض (4 بطاقات)
  featuresSection: {
    eyebrow: "مثال لقسم مميزات المنتج",
    title: "أبرز نقاط القوة بأسلوب بصري جذاب",
    subtitle:
      "هكذا نعرض مميزات منتجك أو خدمتك داخل بطاقات Glassmorphism ملونة ومنظمة تقنع الزائر في ثوانٍ.",
    items: [
      {
        id: "anc",
        title: "عزل ضوضاء نشط ذكي",
        description:
          "مثال لوصف ميزة تقنية رئيسية بأسلوب مختصر وواضح يبرز القيمة الحقيقية للمشتري.",
        icon: "volume",
        gradientFrom: "#7C3AED",
        gradientTo: "#3B82F6",
        tag: "تقنية ANC",
      },
      {
        id: "battery",
        title: "بطارية تدوم 40 ساعة",
        description:
          "عرض الأرقام القوية والمواصفات الأساسية بطريقة بصرية سريعة القراءة على الهاتف.",
        icon: "battery",
        gradientFrom: "#EC4899",
        gradientTo: "#8B5CF6",
        tag: "أداء يومي",
      },
      {
        id: "spatial",
        title: "صوت مكاني محيطي 3D",
        description:
          "تدرجات لونية وأيقونات متناسقة مع هوية العلامة التجارية ترفع من قيمة المنتج.",
        icon: "sparkles",
        gradientFrom: "#F97316",
        gradientTo: "#EC4899",
        tag: "جودة عالية",
      },
      {
        id: "connect",
        title: "تفاعل فوري وتصميم خفيف",
        description:
          "تجربة تصفح سلسة وأنيميشن مدروس لا يبطئ الصفحة ويحافظ على سرعة الفتح.",
        icon: "zap",
        gradientFrom: "#F59E0B",
        gradientTo: "#F97316",
        tag: "سريع وخفيف",
      },
    ],
  },

  // 4. القسم الثالث: تفاصيل النموذج التجريبي
  detailsSection: {
    eyebrow: "مثال لقسم تفاصيل المنتج",
    title: "كل ما يحتاجه العميل قبل قرار الشراء",
    description:
      "يُظهر هذا القسم كيف تجمع وكالة STAKY Store صور المنتج، الفوائد الأساسية، خطوات الاستخدام، ومحتويات العرض في مساحة أنيقة ومرتبة تسهّل على الزائر اتخاذ القرار.",
    benefits: [
      "معرض صور تفاعلي يعرض منتجك من أكثر من زاوية بانتقالات سلسة.",
      "نقاط فوائد واضحة ومرتبة تزيد ثقة الزائر في جودة منتجك.",
      "متوافق تماماً مع الهواتف الذكية والأجهزة اللوحية والحواسيب.",
      "مخصص بالكامل بشعارك وألوانك ونصوصك العربية ورابط واتساب الخاص بك.",
    ],
    usageTitle: "مثال لخطوات الاستخدام",
    usageSteps: [
      {
        number: "01",
        title: "أرسل تفاصيل منتجك",
        description: "تشاركنا الصور، السعر، المميزات، ورقم واتساب الخاص بنشاطك.",
      },
      {
        number: "02",
        title: "نصمم صفحتك الاحترافية",
        description: "نبني صفحة هبوط سريعة بـ 4 أقسام أنيقة ومتناسقة مع هويتك.",
      },
      {
        number: "03",
        title: "استقبل طلباتك مباشرة",
        description: "ننشر الصفحة برابط جاهز لتستقبل رسائل العملاء على واتساب.",
      },
    ],
    contentsTitle: "محتويات باقة Landing Mini",
    boxContents: [
      { label: "صفحة هبوط كاملة لمنتج أو خدمة واحدة", quantity: "4 أقسام" },
      { label: "تصميم عصري 3D Glassmorphism", quantity: "مخصص" },
      { label: "أنيميشن احترافي وخفيف الأداء", quantity: "مشمول" },
      { label: "توافق كامل مع الهاتف والـ RTL", quantity: "100%" },
      { label: "ربط مباشر بأزرار WhatsApp", quantity: "جاهز" },
    ],
  },

  // 5. القسم الرابع: التواصل الرسمي مع وكالة STAKY Store
  orderSection: {
    eyebrow: "أعجبك هذا النموذج؟",
    title: "اطلب صفحة هبوط احترافية لمشروعك من STAKY Store",
    subtitle:
      "هذا نموذج تجريبي يعرض جودة عملنا. تواصل مباشرة مع وكالة STAKY Store عبر واتساب للحصول على صفحة خاصة بمنتجك ضمن باقة Landing Mini.",
    summaryTitle: "ملخص باقة Landing Mini",
    summaryBullets: [
      "تصميم صفحة هبوط واحدة لمنتج أو خدمة واحدة.",
      "حتى 4 أقسام رئيسية.",
      "تصميم متجاوب مع الهواتف والحواسيب والأجهزة اللوحية.",
      "عرض صورة المنتج أو الخدمة.",
      "عرض السعر والمميزات الأساسية.",
      "زر طلب أو تواصل مباشر عبر WhatsApp.",
      "عرض معلومات الاتصال الأساسية.",
      "تصميم بسيط وأنيق بألوان متناسقة.",
      "سرعة تحميل جيدة.",
      "إعدادات SEO أساسية.",
    ],
    guaranteeNote: "نموذج عرض رسمي من STAKY Store • لا توجد سلة مشتريات أو متجر حقيقي هنا",
    whatsappNumber: "212658230526", // الرقم الرسمي المعتمد لوكالة STAKY Store
    whatsappMessageTemplate:
      "السلام عليكم STAKY Store، شاهدت النموذج التجريبي (STAKY Landing Mini) وأريد الاستفسار عن تصميم صفحة هبوط خاصة بمنتجي بسعر {price} {currency}.",
    contacts: [
      {
        id: "phone",
        label: "واتساب وهاتف STAKY Store",
        value: "+212 6 58 23 05 26",
        href: "tel:+212658230526",
        icon: "phone",
      },
      {
        id: "whatsapp",
        label: "تواصل سريع",
        value: "WhatsApp مباشر",
        href: "https://wa.me/212658230526",
        icon: "shield",
      },
      {
        id: "city",
        label: "نطاق الخدمة",
        value: "المغرب • خدمة رقمية لجميع المدن",
        icon: "map",
      },
      {
        id: "hours",
        label: "نوع الصفحة",
        value: "نموذج عرض تجريبي (Demo)",
        icon: "clock",
      },
    ],
  },

  // 6. ألوان هوية STAKY
  theme: {
    primary: "#7C3AED",
    secondary: "#2563EB",
    accentPink: "#EC4899",
    accentOrange: "#F97316",
    accentYellow: "#FACC15",
    background: "#FFFFFF",
    textPrimary: "#0F172A",
    textSecondary: "#475569",
  },

  // 7. التحكم في إظهار أو إخفاء الأقسام والعناصر
  visibility: {
    showHeaderBrand: true,
    showHeroBadge: true,
    showOldPrice: false,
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

  // 8. إعدادات SEO
  seo: {
    title: "STAKY Store | Landing Mini — نموذج صفحة هبوط احترافية",
    description:
      "نموذج عرض تجريبي (Demo) من تصميم وكالة STAKY Store لإبراز جودة صفحات الهبوط ضمن باقة Landing Mini بسعر 350 DH.",
    siteUrl: "https://staky-landing-mini.vercel.app",
  },

  // 9. تذييل STAKY Store الأصلي (دون تعديل الشعار أو العبارة)
  stakyFooter: {
    logoPath: "/staky-logo.jpg",
    creditText: "Designed & Developed by STAKY Store.",
    tagline: "Make Ideas Move.",
    websiteUrl: "https://staky-landing-mini.vercel.app",
  },
};
