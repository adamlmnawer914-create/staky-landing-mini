export type FeatureIconKey =
  | "volume"
  | "battery"
  | "sparkles"
  | "zap"
  | "shield"
  | "award"
  | "truck"
  | "heart"
  | "check"
  | "star"
  | "headphones"
  | "wind";

export interface ThemeConfig {
  /** Primary brand gradient colors (STAKY inspired defaults) */
  primary: string;
  secondary: string;
  accentPink: string;
  accentOrange: string;
  accentYellow: string;
  /** Surface and text palette */
  background: string;
  textPrimary: string;
  textSecondary: string;
}

export interface VisibilityConfig {
  showHeaderBrand: boolean;
  showHeroBadge: boolean;
  showOldPrice: boolean;
  showHeroStats: boolean;
  showFeaturesSection: boolean;
  showDetailsSection: boolean;
  showUsageSteps: boolean;
  showBoxContents: boolean;
  showOrderSection: boolean;
  showContactCards: boolean;
  showFloatingOrderButton: boolean;
  showStakyFooter: boolean;
}

export interface ProductFeature {
  id: string;
  title: string;
  description: string;
  icon: FeatureIconKey;
  /** Gradient pair for the 3D icon badge & card glow */
  gradientFrom: string;
  gradientTo: string;
  tag?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface UsageStep {
  number: string;
  title: string;
  description: string;
}

export interface BoxItem {
  label: string;
  quantity?: string;
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: "phone" | "mail" | "map" | "clock" | "truck" | "shield";
}

export interface DemoStoreConfig {
  /** Demo store brand name (main bold part, e.g. "LUMI") */
  name: string;
  /** Optional accented suffix rendered with gradient (e.g. "Store") */
  nameAccent?: string;
  /** Short subtitle shown beneath the demo store name */
  subtitle: string;
  /** Short label explaining that the showcased product belongs to this store */
  productOwnerLabel?: string;
}

export interface SiteConfig {
  /** Merchant / Client business information */
  business: {
    name: string;
    tagline: string;
    /** Optional path to client logo image (e.g. "/images/client-logo.png"). Leave empty to show stylish monogram mark. */
    logoUrl?: string;
    logoAlt?: string;
    city?: string;
  };

  /** Optional demo store showcased in the dual-brand header & hero */
  demoStore?: DemoStoreConfig;

  /** Single product or service showcase */
  product: {
    badge?: string;
    name: string;
    subtitle: string;
    shortDescription: string;
    price: string;
    currency: string;
    oldPrice?: string;
    discountLabel?: string;
    heroCtaLabel: string;
    orderCtaLabel: string;
    heroImage: ProductImage;
    galleryImages: ProductImage[];
    quickHighlights: Array<{ value: string; label: string }>;
  };

  /** Section 2: 3–4 Product Features */
  featuresSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ProductFeature[];
  };

  /** Section 3: Product Details, Benefits, Usage, Box Contents */
  detailsSection: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
    usageTitle: string;
    usageSteps: UsageStep[];
    contentsTitle: string;
    boxContents: BoxItem[];
  };

  /** Section 4: Order & Contact */
  orderSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    summaryTitle: string;
    summaryBullets: string[];
    guaranteeNote: string;
    whatsappNumber: string; // International format without '+' or spaces, e.g. "212600000000"
    whatsappMessageTemplate: string; // Supports {productName}, {price}, {currency}, {businessName}
    contacts: ContactItem[];
  };

  /** Visual theme customization */
  theme: ThemeConfig;

  /** Toggle visibility of any section or UI element */
  visibility: VisibilityConfig;

  /** Basic SEO metadata */
  seo: {
    title: string;
    description: string;
    siteUrl: string;
  };

  /** Fixed STAKY developer attribution (do not alter logo or tagline) */
  stakyFooter: {
    logoPath: string;
    creditText: string;
    tagline: string;
    websiteUrl: string;
  };
}
