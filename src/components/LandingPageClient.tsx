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
  const { business, demoStore, visibility, product } = config;
  const whatsappUrl = buildWhatsAppUrl(config);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  const stakySquareLogo = config.stakyFooter.logoPath || business.logoUrl;
  const [taglineText, taglinePrice] = business.tagline.includes("•")
    ? business.tagline.split("•").map((part) => part.trim())
    : [business.tagline, ""];

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingCta(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Fixed Top Navigation Bar — Dual-Brand Pill matching reference layout */}
      {visibility.showHeaderBrand && (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 sm:justify-between sm:gap-4">
            {/* Dual-Brand Pill Container: LUMI Store (right) | STAKY Store (left) */}
            <a
              href="#hero"
              className="flex w-full max-w-[460px] items-center justify-between gap-2.5 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1.5 shadow-[0_10px_30px_-14px_rgba(124,58,237,0.22)] backdrop-blur-md transition-shadow duration-200 hover:shadow-[0_14px_34px_-14px_rgba(124,58,237,0.28)] sm:w-auto sm:max-w-none sm:justify-start sm:gap-4 sm:px-4 sm:py-2"
              aria-label="LUMI Store — صفحة هبوط تجريبية من تصميم STAKY Store"
            >
              {/* Demo Store Brand (Right side in RTL) */}
              {demoStore && (
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  {/* LUMI Store Gradient Shopping Bag Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-400 shadow-[0_8px_18px_-8px_rgba(168,85,247,0.6)] sm:h-12 sm:w-12">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="h-5 w-5 text-white sm:h-6 sm:w-6"
                    >
                      <path
                        d="M7.5 8.5V7a4.5 4.5 0 0 1 9 0v1.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      <path
                        d="M5.2 9.4A1.8 1.8 0 0 1 7 7.8h10a1.8 1.8 0 0 1 1.8 1.6l.8 8.2a2.6 2.6 0 0 1-2.6 2.9H7a2.6 2.6 0 0 1-2.6-2.9l.8-8.2Z"
                        fill="currentColor"
                      />
                      <path
                        d="M9.4 13.6c.6.95 1.55 1.5 2.6 1.5s2-.55 2.6-1.5"
                        stroke="#c026d3"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="min-w-0 leading-tight">
                    <p
                      dir="ltr"
                      className="font-latin flex items-baseline gap-1 text-end text-sm font-black tracking-tight text-slate-950 sm:text-lg"
                    >
                      <span>{demoStore.name}</span>
                      {demoStore.nameAccent && (
                        <span className="bg-gradient-to-l from-orange-500 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
                          {demoStore.nameAccent}
                        </span>
                      )}
                    </p>
                    <p className="truncate text-[10px] font-semibold text-slate-500 sm:text-xs">
                      {demoStore.subtitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle Visual Divider */}
              {demoStore && (
                <span
                  aria-hidden="true"
                  className="h-8 w-px shrink-0 bg-slate-200 sm:h-10"
                />
              )}

              {/* Agency Brand (Left side in RTL) — Preserving STAKY Logo & Package Info */}
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                {stakySquareLogo ? (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-0.5 shadow-sm sm:h-12 sm:w-12">
                    <img
                      src={stakySquareLogo}
                      alt={business.logoAlt || business.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="staky-gradient-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-base font-black text-white shadow-md shadow-purple-500/20 sm:h-12 sm:w-12">
                    {business.name.slice(0, 1)}
                  </div>
                )}

                <div className="min-w-0 leading-tight">
                  <p
                    dir="ltr"
                    className="font-latin text-end text-[13px] font-black tracking-tight text-slate-900 sm:text-[15px]"
                  >
                    {business.name}
                  </p>
                  <p className="truncate text-[10px] font-semibold text-slate-500 sm:text-xs">
                    <span>{taglineText}</span>
                    {taglinePrice && (
                      <>
                        {" "}
                        <span className="text-slate-300">•</span>{" "}
                        <span
                          dir="ltr"
                          className="font-latin inline-block font-extrabold text-purple-600"
                        >
                          {taglinePrice}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </a>

            {/* Compact Quick Anchor Nav on Desktop */}
            <nav className="hidden items-center gap-6 rounded-full border border-slate-200/80 bg-white/90 px-6 py-2.5 text-sm font-bold text-slate-600 shadow-sm backdrop-blur-md lg:flex">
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

            {/* Header CTA (Tablet & Desktop — mobile uses hero & floating CTA so dual-brand pill stays crisp) */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="staky-gradient-bg hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-purple-500/20 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] sm:inline-flex"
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
