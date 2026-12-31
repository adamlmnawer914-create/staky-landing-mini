"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SiteConfig } from "@/types/config";
import { DetailsSection } from "./DetailsSection";
import { FeaturesSection } from "./FeaturesSection";
import { HeroSection } from "./HeroSection";
import { OrderContactSection } from "./OrderContactSection";

interface LandingPageClientProps {
  config: SiteConfig;
}

export function LandingPageClient({ config }: LandingPageClientProps) {
  const { business, visibility, product } = config;
  const whatsappUrl = buildWhatsAppUrl(config);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingCta(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Fixed Top Navigation Bar — Always visible on mobile & desktop at every scroll position */}
      {visibility.showHeaderBrand && (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-2 shadow-[0_10px_30px_-14px_rgba(124,58,237,0.22)] backdrop-blur-md sm:gap-4 sm:px-6 sm:py-3">
            {/* Agency Rectangular Logo (Top Right in RTL) */}
            <a href="#hero" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              {business.logoUrl ? (
                <img
                  src={business.logoUrl}
                  alt={business.logoAlt || business.name}
                  className="block h-9 w-auto max-w-[155px] shrink-0 rounded-lg object-contain sm:h-11 sm:max-w-[210px]"
                />
              ) : (
                <div className="staky-gradient-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base font-black text-white shadow-md shadow-purple-500/20 sm:h-10 sm:w-10">
                  {business.name.slice(0, 1)}
                </div>
              )}
              <div className="hidden leading-tight sm:block">
                <p
                  dir="ltr"
                  className="font-latin text-start text-sm font-extrabold tracking-tight text-slate-900"
                >
                  {business.name}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  {business.tagline}
                </p>
              </div>
            </a>

            {/* Compact Quick Anchor Nav on Desktop */}
            <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 md:flex">
              {visibility.showFeaturesSection && (
                <a
                  href="#features"
                  className="transition-colors hover:text-purple-600"
                >
                  المميزات
                </a>
              )}
              {visibility.showDetailsSection && (
                <a
                  href="#details"
                  className="transition-colors hover:text-purple-600"
                >
                  عرض المنتج
                </a>
              )}
              {visibility.showOrderSection && (
                <a
                  href="#order"
                  className="transition-colors hover:text-purple-600"
                >
                  السعر والتواصل
                </a>
              )}
            </nav>

            {/* Header CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="staky-gradient-bg shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold text-white shadow-md shadow-purple-500/20 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {product.heroCtaLabel}
            </a>
          </div>
        </header>
      )}

      <main className="relative min-h-screen overflow-x-clip bg-white">
        {/* Section 1: Product Hero */}
        <HeroSection config={config} />

        {/* Section 2: Product Features */}
        {visibility.showFeaturesSection && <FeaturesSection config={config} />}

        {/* Section 3: Product Details, Usage & Box Contents */}
        {visibility.showDetailsSection && <DetailsSection config={config} />}

        {/* Section 4: Order, Contact & Original STAKY Footer */}
        {visibility.showOrderSection && <OrderContactSection config={config} />}

        {/* Floating Quick WhatsApp Order Pill (appears smoothly after scrolling) */}
        <AnimatePresence>
          {visibility.showFloatingOrderButton && showFloatingCta && (
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-emerald-500 to-teal-500 px-5 py-3 text-sm font-extrabold text-white shadow-cta-whatsapp sm:bottom-6 sm:left-6"
              aria-label="تواصل عبر واتساب مع STAKY Store"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="hidden sm:inline">اطلب صفحة الآن</span>
              <span className="font-latin text-xs font-black opacity-95">
                {product.price} {product.currency}
              </span>
            </motion.a>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
