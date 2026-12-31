import type { SiteConfig } from "@/types/config";

/**
 * ============================================================================
 * STAKY Landing Mini — Demo Showcase Configuration
 * ============================================================================
 * نموذج عرض تجريبي (Demo Landing Page) يلتزم حرفياً بمواصفات باقة Landing Mini:
 * - صفحة واحدة متجاوبة بالكامل مع الهواتف.
 * - قسم Hero + عرض المنتج + زر WhatsApp.
 * - تصميم نظيف ومتناسق مع ألوان العميل.
 * - الصفحة جاهزة للاستخدام بعد التسليم.
 * - السعر المعروض: 350 DH.
 * - مدة التنفيذ المعروضة: 24–48 ساعة.
 * ============================================================================
 */
export const siteConfig: SiteConfig = {
  business: {
    name: "STAKY Store",
    tagline: "باقة Landing Mini • 350 DH",
    logoUrl: "/staky-logo-wide.jpg",
    logoAlt: "STAKY — Make Ideas Move.",
    city: "المغرب",
  },

  demoStore: {
    name: "LUMI",
    nameAccent: "Store",
    subtitle: "متجر إلكتروني تجريبي",
    productOwnerLabel: "منتج من متجر LUMI Store",
  },

  product: {
    badge: "منتج تجريبي من LUMI Store • تطوير STAKY Store",
    name: "سماعات AURA Buds Pro",
    subtitle: "صوت نقي وعزل ضوضاء احترافي ليومك كامل",
    shortDescription:
      "تجربة صوت لاسلكية فائقة مع عزل ضوضاء ذكي وبطارية تدوم حتى 30 ساعة وتصميم مريح للعمل والرياضة والسفر — نموذج عرض منتج خاص بمتجر LUMI Store.",
    price: "350",
    currency: "DH",
    oldPrice: "",
    discountLabel: "",
    heroCtaLabel: "اطلب صفحة الآن",
    orderCtaLabel: "اطلب صفحة الآن عبر WhatsApp",
    heroImage: {
      src: "/images/hero-product.jpg",
      alt: "عرض المنتج التجريبي داخل نموذج STAKY Landing Mini",
    },
    galleryImages: [
      {
        src: "/images/hero-product.jpg",
        alt: "الواجهة الرئيسية للمنتج التجريبي",
        caption: "عرض المنتج الرئيسي بجودة عالية",
      },
      {
        src: "/images/detail-closeup.jpg",
        alt: "تفاصيل المنتج عن قرب",
        caption: "إبراز تفاصيل المنتج بوضوح",
      },
      {
        src: "/images/detail-kit.jpg",
        alt: "محتويات العرض",
        caption: "عرض متكامل وجاهز للبيع على الهاتف",
      },
    ],
    quickHighlights: [
      { value: "30 ساعة", label: "عمر البطارية" },
      { value: "ANC", label: "عزل ضوضاء ذكي" },
      { value: "IPX5", label: "مقاومة للماء" },
    ],
  },

  featuresSection: {
    eyebrow: "",
    title: "",
    subtitle: "",
    items: [],
  },

  detailsSection: {
    eyebrow: "عرض المنتج",
    title: "صفحة واحدة جاهزة للبيع والتسليم",
    description:
      "نموذج بسيط وواضح يعرض المنتج مع الصور الأساسية، السعر، مدة التنفيذ، وزر تواصل مباشر عبر WhatsApp.",
    benefits: [
      "صفحة واحدة متجاوبة بالكامل مع الهواتف.",
      "قسم Hero + عرض المنتج + زر WhatsApp.",
      "تصميم نظيف ومتناسق مع ألوان العميل.",
      "الصفحة جاهزة للاستخدام بعد التسليم.",
      "السعر المعروض: 350 DH.",
      "مدة التنفيذ المعروضة: 24–48 ساعة.",
    ],
    usageTitle: "",
    usageSteps: [],
    contentsTitle: "",
    boxContents: [],
  },

  orderSection: {
    eyebrow: "مواصفات الباقة",
    title: "كل ما تحصل عليه في Landing Mini",
    subtitle: "تواصل مباشرة مع STAKY Store عبر WhatsApp لتنفيذ صفحتك خلال 24–48 ساعة.",
    summaryTitle: "باقة Landing Mini",
    summaryBullets: [
      "صفحة واحدة متجاوبة بالكامل مع الهواتف.",
      "قسم Hero + عرض المنتج + زر WhatsApp.",
      "تصميم نظيف ومتناسق مع ألوان العميل.",
      "الصفحة جاهزة للاستخدام بعد التسليم.",
      "السعر المعروض: 350 DH.",
      "مدة التنفيذ المعروضة: 24–48 ساعة.",
    ],
    guaranteeNote: "مدة التنفيذ: 24–48 ساعة • جاهزة للاستخدام فور التسليم",
    whatsappNumber: "212658230526",
    whatsappMessageTemplate:
      "السلام عليكم STAKY Store، أريد طلب باقة Landing Mini بسعر {price} {currency} (مدة التنفيذ: 24–48 ساعة).",
    contacts: [
      {
        id: "phone",
        label: "WhatsApp والهاتف",
        value: "+212 6 58 23 05 26",
        href: "tel:+212658230526",
        icon: "phone",
      },
      {
        id: "time",
        label: "مدة التنفيذ",
        value: "24–48 ساعة",
        icon: "clock",
      },
    ],
  },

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

  visibility: {
    showHeaderBrand: true,
    showHeroBadge: true,
    showOldPrice: false,
    showHeroStats: true,
    showFeaturesSection: false,
    showDetailsSection: true,
    showUsageSteps: false,
    showBoxContents: false,
    showOrderSection: true,
    showContactCards: true,
    showFloatingOrderButton: true,
    showStakyFooter: true,
  },

  seo: {
    title: "STAKY Store | Landing Mini — 350 DH",
    description:
      "نموذج Landing Mini من STAKY Store: صفحة واحدة متجاوبة بالكامل مع الهواتف، قسم Hero + عرض المنتج + زر WhatsApp، بسعر 350 DH ومدة تنفيذ 24–48 ساعة.",
    siteUrl: "https://staky-landing-mini.vercel.app",
  },

  stakyFooter: {
    logoPath: "/staky-logo.jpg",
    creditText: "Designed & Developed by STAKY Store.",
    tagline: "Make Ideas Move.",
    websiteUrl: "https://staky-landing-mini.vercel.app",
  },
};
